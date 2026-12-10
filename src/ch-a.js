
/* =====================================================================
   PART A · PLATFORM & ADMIN · Chapters 1–7
   Chapter fields: n, ph, part, week, task (roadmap task id), mins, exams, short, title, blurb, lede,
   watch [["a"|"d", from, to] | ["v", id, title, sub, mins, t] | ["p", list, title, sub]],
   an {h, p[], cols, map[][]}, fl [{h, p, cap, d}], gap {h, p, bad, good, lang, glang, after},
   ex {h, p, steps [[title, html, code, lang]]}, radar [[name, text]], iq [[q, a]], quiz [...], res [[type, label, url, sub]]
   ===================================================================== */

/* ---------- Chapter 1 (its main content is static HTML in the page) ---------- */
CH.push({n:1,static:true,ph:"orient",part:"A",week:0,task:"w0-6",mins:60,exams:"Admin · PD",short:"How Salesforce works",
 title:"How Salesforce really works: orgs, metadata and multitenancy",
 blurb:"The apartment-tower model, metadata vs data, sandboxes, and why governor limits exist.",
 watch:[["a","0:00","1:40:47"],["v","a5oxfjdoJOg","Salesforce CRM full tutorial for beginners","Drew Brockbank · how sales teams actually use it",44]],
 radar:[
  ["Custom Metadata Types","Configuration stored as metadata, so values like thresholds and mappings deploy with your code instead of being hard-coded. You'll use them in Chapters 10 and 17."],
  ["API versions and releases","Every Apex class and LWC has an API version. Three releases a year add features and occasionally change behaviour; read the release notes for your areas."],
  ["Scratch orgs","Disposable, source-driven orgs created from a Dev Hub in seconds. Chapter 8 shows where they fit next to sandboxes."],
  ["My Domain and org URLs","Never hard-code an instance URL like na123. Use <code>URL.getOrgDomainUrl()</code> so code works in every sandbox and in production."],
  ["trust.salesforce.com","Shows the health and maintenance windows of the instance (pod) your org lives on. Useful the first time production \"just stops\"."]
 ],
 iq:[["What is metadata, in one sentence?", "Data about data: the structure and behaviour of an org (objects, fields, layouts, flows, Apex, permissions). It can be retrieved and deployed between orgs; records cannot."], ["What's the difference between a 15- and an 18-character Id?", "They point to the same record. The 15-character form is case-sensitive; the 18-character form adds a 3-character checksum so it's case-insensitive and safe in Excel or external systems. The API returns 18; Apex accepts either."], ["What does a key prefix tell you?", "The object type. 001 Account, 003 Contact, 005 User, 006 Opportunity, 00Q Lead, 500 Case, 00D Organization. Custom objects get a prefix starting with \"a\", assigned per org."], ["Why does Salesforce have governor limits at all?", "Multitenancy. All orgs share the same runtime and database, so each transaction is metered to stop one org's runaway code from slowing everyone else down."], ["Name the sandbox types and when you'd use each.", "Developer (metadata only, daily refresh) for building; Developer Pro (more storage) for bigger builds; Partial Copy (metadata + a sample of data, every 5 days) for testing and UAT; Full (all data, every 29 days) for staging, performance and final testing."]],
 quiz:[
  {id:"l1q1",kind:"Platform Developer style",
   scen:"A developer creates a new record type called Residential in a Developer sandbox and hard-codes its 15-character Id in a trigger. The record type and the trigger both deploy to production without errors, but the trigger fails the first time it runs there. What is the cause, and what's the best fix?",
   opts:["Production uses 18-character Ids, so the 15-character Id no longer matches. Convert it to 18 characters.",
         "Production generated its own Id for the deployed record type. Look the record type up at runtime by DeveloperName.",
         "Record types can't be deployed with code. Recreate the record type in production with Data Loader, then redeploy.",
         "Triggers run in system mode and can't see record types. Add with sharing to the trigger handler."],
   ans:1,
   why:["<b>B is right.</b> Ids are data, and every org generates its own. The record type's metadata (its DeveloperName, picklist values, page layout assignment) deployed fine, but production gave it a new Id. Use <code>Schema.SObjectType.Property__c.getRecordTypeInfosByDeveloperName().get('Residential').getRecordTypeId()</code>, which costs no SOQL query and works in every org.",
        "<b>A</b> is a classic distractor: 15- and 18-character Ids refer to the same record and Apex accepts both. <b>C</b> is false: record types are metadata and deploy normally. <b>D</b> confuses sharing with metadata access."]},
  {id:"l1q2",kind:"Platform Administrator style",
   scen:"Before a big release, the team wants to load-test a complex new record-triggered flow against a complete copy of production, with every record included. Which environment should the admin use?",
   opts:["Developer sandbox","Developer Pro sandbox","Partial Copy sandbox","Full sandbox"],
   ans:3,
   why:["<b>D is right.</b> Only a Full sandbox copies all production data (and it can be refreshed every 29 days), so it's the place for performance and load testing, staging and final UAT.",
        "Developer and Developer Pro sandboxes copy metadata only, no records. A Partial Copy sandbox brings a sample of data chosen by a sandbox template, so it can't show how the flow behaves at real volume."]}
 ],
 res:[["trail","Trailhead: Salesforce Platform Basics",TH+"modules/starting_force_com","Architecture, multitenancy, metadata, APIs"],
      ["trail","Trailhead: Trailhead Playground Management",TH+"modules/trailhead_playground_management","How challenge orgs work"],
      ["do","Sign up for a free Developer Edition org","https://developer.salesforce.com/signup","Your lab for every chapter"]]
});

/* ---------- Chapter 2 · Data modeling ---------- */
CH.push({n:2,ph:"admin",part:"A",week:1,task:"w1-c",mins:75,exams:"Admin",short:"Data modeling",
 title:"Data modeling: objects, fields and relationships",
 blurb:"Objects, field types, Lookup vs Master-Detail vs junction, roll-ups and formulas.",
 lede:"Every screen, report, flow and line of Apex sits on top of the data model. Get it right and the rest is easy; get it wrong and you'll spend years writing code to work around it. This chapter turns the 3.5 hours of the Admin Masterclass on objects and relationships into a few pictures and one lab.",
 watch:[["a","1:40:47","5:31:55"]],
 an:{h:"A school office full of registers",
  p:["Picture a school office. There's a register of <b>students</b>, a register of <b>courses</b>, and a filing tray of <b>enrolment slips</b>. Each register is a table with columns (name, date of birth, phone) and one row per student.",
     "Some registers point at others. A student's file says which <i>house</i> they belong to, but the house doesn't own the student: if a house is closed, the students stay and just get a new house (a loose link). An exam paper, though, belongs to exactly one exam: shred the exam and every paper goes with it (a tight link). And the enrolment slip exists only to connect one student to one course, so many students can take many courses."],
  cols:["In the school office","In Salesforce","What it means for you"],
  map:[["A register","An <b>object</b> (Account, or your own <code>Course__c</code>)","Custom objects and fields end in <code>__c</code>."],
       ["A column","A <b>field</b>: text, number, date, picklist, formula…","Pick the type carefully: changing it later can lose data."],
       ["A row","A <b>record</b>, with its own 18-character Id","The Id is created by the org (Chapter 1)."],
       ["Student → house (loose)","<b>Lookup</b> relationship","Child can exist alone and keeps its own owner and sharing."],
       ["Exam paper → exam (tight)","<b>Master-Detail</b> relationship","Cascade delete, inherited sharing, roll-up summaries."],
       ["The enrolment slip","A <b>junction object</b> with two master-details","How Salesforce models many-to-many."],
       ["Totals at the bottom of a register","<b>Roll-up summary</b> and <b>formula</b> fields","Calculated by the platform; no code needed."]]},
 fl:[{h:"The four kinds of relationship",
  cap:"Lookup is a loose link and Master-Detail a tight one; a junction object uses two master-details to model many-to-many; hierarchical (User to User) and polymorphic (one field, many objects) are special cases. Arrows point from the child, which holds the relationship field, to the parent.",
  d:{w:760,h:400,
   g:[[8,8,368,184,"LOOKUP · LOOSE"],[384,8,368,184,"MASTER-DETAIL · TIGHT"],[8,200,368,192,"JUNCTION · MANY-TO-MANY"],[384,200,368,192,"SPECIAL CASES"]],
   n:{p1:[28,42,120,46,"Account","parent","2"],c1:[228,42,128,46,"Contact","child"],
      p2:[404,42,120,46,"Course__c","master","a"],c2:[604,42,128,46,"Session__c","detail"],
      s3:[22,236,98,46,"Student__c","master 1","2"],j3:[140,236,110,46,"Enrollment__c","junction","a"],k3:[270,236,96,46,"Course__c","master 2","2"],
      u1:[404,232,120,40,"User","employee"],u2:[404,312,120,40,"User","manager"],
      t4:[600,232,132,40,"Task / Event"],w4:[540,312,100,44,"Who","Lead or Contact","2"],x4:[652,312,92,44,"What","Account, Case…","2"]},
   e:[["c1","p1","AccountId"],["c2","p2","Course__c","a"],["j3","s3","","a"],["j3","k3","","a"],["u1","u2","ManagerId"],["t4","w4","WhoId"],["t4","x4","WhatId"]],
   t:[[192,116,"Child can exist without a parent"],[192,136,"Child keeps its own owner and sharing"],[192,156,"Delete parent: clear the field, or block it"],
      [568,116,"Detail can't exist without its master"],[568,136,"Sharing and owner come from the master"],[568,156,"Delete master → details deleted too"],[568,176,"Unlocks roll-up summary fields"],
      [192,312,"Each Enrollment links one Student to one Course"],[192,332,"Many students ↔ many courses"],[192,352,"Status and dates live on the junction"],
      [464,378,"Hierarchical: User only"],[642,378,"Polymorphic: one field, many objects"]]}},
  {h:"Which relationship should I pick?",
   cap:"Ask three questions in order. Many-to-many always means a junction object. Otherwise, if the child must survive without its parent, it's a Lookup; if you need roll-ups or cascade delete, it's Master-Detail.",
   d:{w:760,h:290,
    n:{st:[20,20,200,56,"Linking two objects","","q"],d1:[260,20,230,56,"Many on both sides?","e.g. students ↔ courses","2"],r1:[540,20,200,56,"Junction object","two master-detail fields","a"],
       d2:[260,120,230,56,"Can the child live alone?","an Opportunity with no Contact?","2"],r2:[540,120,200,56,"Lookup","optional, own sharing","g"],
       d3:[260,220,230,56,"Need roll-ups or cascade delete?","","2"],r3:[540,220,200,56,"Master-Detail","roll-ups, inherited sharing","a"],r4:[20,220,200,56,"Lookup, required","+ \"don't allow deletion\"","2"]},
    e:[["st","d1"],["d1","r1","yes"],["d1","d2","no"],["d2","r2","yes"],["d2","d3","no"],["d3","r3","yes"],["d3","r4","no"]]}}],
 gap:{h:"Writing triggers to add up children the platform can add up for you",
  p:"Developers who learned in an org full of Lookups often reach for Apex to count or total child records. It works on day one, then fails on the first big data load and has to be tested and maintained forever. When the child can't exist without the parent, a Master-Detail relationship gives you roll-up summary fields for free.",
  badLab:"Anti-pattern: a trigger that counts children",
  bad:`// Trigger on Enrollment__c: recount seats on every save.
trigger EnrollmentTrigger on Enrollment__c (after insert, after delete) {
  for (Enrollment__c e : Trigger.isDelete ? Trigger.old : Trigger.new) {
    // one query + one update PER record: fails at 101 records
    Integer n = [SELECT COUNT() FROM Enrollment__c
                 WHERE Course__c = :e.Course__c];
    update new Course__c(Id = e.Course__c, Seats_Taken__c = n);
  }
}
// ...and someone must test and maintain this forever.`,
  goodLab:"Best practice: let the platform roll it up",
  good:`Enrollment__c → Course__c is Master-Detail, so:

Object Manager → Course__c → Fields & Relationships → New
  Type ............ Roll-Up Summary
  Label ........... Seats Taken
  Summarized ...... Enrollments (Enrollment__c)
  Roll-up type .... COUNT
  Filter .......... Status__c not equal to Cancelled

Then a formula field on Course__c:
  Seats_Left__c  =  Capacity__c - Seats_Taken__c

Zero code. Zero tests. Recalculated by Salesforce.`,glang:"text",lang:"apex",
  after:"clicks before code. If the relationship has to stay a Lookup, use a record-triggered flow or one aggregate query for the whole batch (Chapter 11), never a query per record."},
 ex:{h:"Build the Course Enrollment app",
  p:"<b>Business case:</b> a training company runs courses with limited seats. Students enrol in many courses, courses have many students, and nobody may be booked into a full course. You'll reuse this app in almost every chapter, so build it in your Developer Edition org.",
  steps:[
   ["Create two objects.","Setup → Object Manager → Create → Custom Object. <code>Course__c</code> with fields <code>Capacity__c</code> (Number) and <code>Start_Date__c</code> (Date). <code>Student__c</code> with <code>Email__c</code> (Email) and <code>Student_Number__c</code> (Text, tick <i>Unique</i> and <i>External ID</i>; Chapter 5 uses it)."],
   ["Create the junction.","New object <code>Enrollment__c</code>, record name as Auto Number <code>E-{0000}</code>. Add a Master-Detail field to Student (create this one first, so Student is the primary master) and a second Master-Detail field to Course. Add <code>Status__c</code> (Picklist: Enrolled, Waitlisted, Cancelled, Completed)."],
   ["Add the roll-up and the formula.","On Course: Roll-Up Summary <code>Seats_Taken__c</code> = COUNT of Enrollments where Status is not Cancelled. Formula (Number) <code>Seats_Left__c</code> = <code>Capacity__c - Seats_Taken__c</code>."],
   ["Block over-booking with a validation rule.","On Enrollment__c → Validation Rules → New. A validation rule blocks the save when its formula is TRUE:",`/* Rule name: Course_Is_Full
   Error message: This course is full. Add the student as Waitlisted. */
AND(
  ISNEW(),
  NOT(ISPICKVAL(Status__c, "Waitlisted")),
  Course__r.Seats_Left__c <= 0
)`,"text"],
   ["See the model as a picture.","Setup → Schema Builder → select the three objects. You should see two master-detail lines into Enrollment."],
   ["Query it in both directions.","Developer Console → Query Editor. Child to parent uses dot notation through the relationship field; parent to child uses a subquery on the <i>child relationship name</i> (plural, ending in <code>__r</code>; check the field's details page for the exact name):",`SELECT Name, Status__c, Student__r.Name, Course__r.Name
FROM Enrollment__c
WHERE Course__r.Start_Date__c = NEXT_N_DAYS:30

SELECT Name, Seats_Left__c,
       (SELECT Student__r.Name FROM Enrollments__r WHERE Status__c = 'Enrolled')
FROM Course__c`,"sql"],
   ["Prove the rules.","Create a course with Capacity 2. Enrol two students, then a third: the validation rule stops you. Save the third as Waitlisted and it works. Delete the course and watch its enrollments disappear (cascade delete)."]]},
 radar:[
  ["External IDs and upsert","Store another system's key on the record so loads can be re-run without duplicates. The heart of Chapter 5 and every integration."],
  ["Record types and Dynamic Forms","Different page layouts, picklist values and processes for the same object (Residential vs Commercial). Dynamic Forms put field visibility rules on the Lightning page."],
  ["Data skew","More than about 10,000 child records under one parent (or owned by one user) causes record-locking and sharing slowdowns. Design around it early."],
  ["Roll-ups on Lookups","Native roll-up summaries need Master-Detail. On a Lookup, use a record-triggered flow or a bulk-safe Apex aggregate."],
  ["Field history tracking","Up to 20 tracked fields per object out of the box; Field Audit Trail (Shield) keeps history longer."],
  ["Global value sets and dependent picklists","Share one list of values across objects, and filter one picklist by another, without code."]],
 iq:[["Lookup vs Master-Detail: name four differences.","Master-Detail is required on the child, cascades deletes, gives the detail its sharing and owner from the master (the detail has no owner field), and enables roll-up summary fields. A Lookup is optional by default, keeps the child's own owner and sharing, and on delete clears the field or blocks deletion."],
     ["Can you convert a Lookup to a Master-Detail?","Yes, if every existing child record already has a value in the lookup field. Going the other way (Master-Detail to Lookup) requires removing roll-up summary fields on the master first."],
     ["What is a junction object, and which master is primary?","An object with two master-detail fields that models many-to-many. The first master-detail you create is the primary: the junction takes its look and feel, and users need access to both masters to see a junction record."],
     ["How many relationship fields can an object have?","Up to 2 master-detail fields, and 40 relationship fields in total (lookups plus master-details)."],
     ["Formula field vs roll-up summary field?","A formula calculates from the record itself and its parents, and is computed when read. A roll-up summary aggregates child records (COUNT, SUM, MIN, MAX) and only exists on the master side of a master-detail (plus a few standard pairs like Account → Opportunity)."]],
 quiz:[
  {id:"c2q1",kind:"Platform Administrator style",scen:"Invoice Line Items must be deleted automatically when their Invoice is deleted, and each Invoice must show the total of its lines without code. How should the admin relate the two objects?",
   opts:["A lookup from Invoice Line Item to Invoice, plus a formula field on Invoice","A master-detail from Invoice Line Item to Invoice, plus a roll-up summary field on Invoice","A lookup from Invoice to Invoice Line Item, plus a validation rule","A hierarchical relationship on Invoice"],ans:1,
   why:["<b>B is right.</b> Master-detail gives cascade delete (delete the invoice and its lines go too) and unlocks roll-up summary fields, so the Invoice can SUM its lines with zero code.","<b>A</b>: formulas can't add up child records, and a lookup doesn't cascade-delete. <b>C</b> points the wrong way: the child holds the relationship field. <b>D</b>: hierarchical relationships exist only on User."]},
  {id:"c2q2",kind:"Platform Administrator style",scen:"A recruiting firm tracks Candidates and Job Positions. One candidate applies to many positions and one position gets many candidates. Each application has its own status and interview date. What should the admin build?",
   opts:["A multi-select picklist of positions on Candidate","A lookup from Candidate to Job Position","A Job Application junction object with master-detail fields to Candidate and to Job Position","Two lookup fields on Job Position, each pointing to a Candidate"],ans:2,
   why:["<b>C is right.</b> Many-to-many needs a junction object. Each Job Application row links one candidate to one position and holds the details that belong to that pairing (status, interview date).","<b>A</b> can't store per-application details and reports badly. <b>B</b> allows one position per candidate. <b>D</b> caps the number of candidates and can't be maintained."]}],
 res:[["trail","Trailhead: Data Modeling",TH+"modules/data_modeling"],["trail","Trailhead: Formulas & Validations",TH+"modules/point_click_business_logic"],
      ["super","Superbadge: Object Relationships",TH+"superbadges/superbadge-object-relationships-sbu","Recommended by the Admin exam guide"],["read","The 6 types of relationships in Salesforce",BEN+"relationships-in-salesforce/","Salesforce Ben"]]
});

/* ---------- Chapter 3 · Security ---------- */
CH.push({n:3,ph:"admin",part:"A",week:2,task:"w2-c",mins:80,exams:"Admin · PD",short:"Security model",
 title:"Users and the 4-layer security model",
 blurb:"Profiles, permission sets, roles, OWD, sharing rules, and Apex that respects them.",
 lede:"\"Why can't she see this record?\" is the most common question an admin gets, and \"why can he see that?\" is the most dangerous. This chapter gives you a fixed order of checks that answers both, then shows the Apex habits that keep your code from quietly bypassing all of it.",
 watch:[["a","8:14:51","end"],["v","WM4abSN1ps4","Org-wide defaults & role hierarchy, explained","Salesforce Makes Sense"],["v","0_D3HqAjp-s","OWD, roles, sharing rules, manual & Apex sharing","Salesforce Makes Sense · Chapter 47"]],
 an:{h:"An office building with four checkpoints",
  p:["To read a document in a big office you pass four checks. The <b>front door</b>: is your badge valid, and is it within office hours? The <b>floor</b>: does your badge open the Finance floor at all? The <b>room</b>: of all the folders on that floor, which ones are yours or have been shared with you? And the <b>drawer</b>: even in a folder you can open, some pages (salaries) are blacked out for you.",
     "Every check must say yes. And there's a key rule about folders: the office starts everyone with the most locked-down setting, then <i>opens</i> access with extra rules. Nothing on the room level ever takes access away; it only adds."],
  cols:["Office checkpoint","Salesforce layer","Set with"],
  map:[["Front door: badge, office hours","1 · <b>Org</b> access","Login hours and IP ranges (profile), MFA, password policies"],
       ["Which floors you may enter","2 · <b>Object</b> access (create, read, edit, delete)","Profile (exactly one per user) plus permission sets and groups"],
       ["Blacked-out pages","3 · <b>Field</b>-level security","Profile plus permission sets"],
       ["Which folders on the floor","4 · <b>Record</b> access","OWD → role hierarchy → sharing rules → teams and manual sharing"],
       ["Your job title on the org chart","<b>Role</b>","Managers see what their team owns (if hierarchy access is on)"]]},
 fl:[{h:"Can Priya see the Annual Revenue on this Account?",
  cap:"All four layers must allow access. A hidden field on a record you can open is always field-level security; \"insufficient privileges\" on a record you can find is always record access.",
  d:{w:760,h:420,
   n:{u:[20,20,180,52,"Priya opens a record","","q"],l1:[240,20,250,52,"1 · Org","login hours, IP range, MFA","2"],f1:[540,20,200,52,"Can't log in","","r"],
      l2:[240,110,250,52,"2 · Object","Read on Account?","2"],f2:[540,110,200,52,"No tab, no records","","r"],
      l3:[240,200,250,52,"3 · Field","Read on Annual Revenue?","2"],f3:[540,200,200,52,"Field is hidden","record still opens","b"],
      l4:[240,290,250,52,"4 · Record","OWD → roles → sharing","2"],f4:[540,290,200,52,"Insufficient privileges","","r"],
      ok:[240,372,250,40,"Sees the record and the field","","g"]},
   e:[["u","l1"],["l1","f1","no"],["l1","l2","yes"],["l2","f2","no"],["l2","l3","yes"],["l3","f3","no"],["l3","l4","yes"],["l4","f4","no"],["l4","ok","yes","g"]]}},
  {h:"Record access only ever widens",
   cap:"Start from the most restrictive organization-wide default, then open access upwards with the role hierarchy, sharing rules, teams and manual or Apex sharing. Restriction rules are the one tool that narrows access, on supported objects.",
   d:{w:760,h:300,
    n:{res:[200,10,380,40,"= the records Priya can see","","g"],man:[200,64,380,46,"Teams · manual sharing · Apex sharing","one-off and programmatic grants","2"],
       rul:[200,122,380,46,"Sharing rules","owner- or criteria-based, to groups or roles","2"],rol:[200,180,380,46,"Role hierarchy","managers see what their team owns","2"],
       owd:[200,238,380,46,"Organization-wide default","baseline per object: Private, Read Only, Read/Write","a"],
       rr:[604,122,148,104,"Restriction rules","the one tool|that narrows access","r"]},
    e:[["man","res","","g"],["owd","man","access only widens","a","l","l",[[100,261],[100,87]]]]}}],
 gap:{h:"Switching security off in Apex instead of fixing the access model",
  p:"Apex runs in <b>system mode</b> by default: it ignores object and field permissions. The sharing keyword on the class decides record access. Developers under deadline pressure often \"fix\" a visibility complaint with <code>without sharing</code>, and in the process expose every row and every field to everyone who can call the method.",
  badLab:"Anti-pattern: \"they couldn't see it, so I removed sharing\"",
  bad:`public without sharing class SalaryController {
  @AuraEnabled(cacheable=true)
  public static List<Employee__c> getTeam() {
    // without sharing + system mode:
    // every row in the org, and Salary__c even when
    // field-level security hides it from this user
    return [SELECT Name, Salary__c FROM Employee__c];
  }
}`,
  goodLab:"Best practice: respect sharing and field access",
  good:`public with sharing class SalaryController {
  @AuraEnabled(cacheable=true)
  public static List<Employee__c> getTeam() {
    // with sharing   → only rows this user may see
    // WITH USER_MODE → also enforces object and field
    //                  access; throws if a field isn't readable
    return [SELECT Name, Salary__c FROM Employee__c
            WITH USER_MODE];
  }
  // Prefer to drop unreadable fields instead of failing?
  //   Security.stripInaccessible(AccessType.READABLE, rows)
  //   returns copies with those fields removed.
}`,lang:"apex",
  after:"fix access in the model (OWD, roles, sharing, permission sets), never by switching it off in code. Default every class to <code>with sharing</code> and query <code>WITH USER_MODE</code>. Use <code>without sharing</code> only in a small, reviewed class with a comment explaining why."},
 ex:{h:"Lock down the Enrollment app, then prove it with a test",
  p:"<b>Business case:</b> instructors may see courses and only the students on their programme; registrars see everything; nobody but HR sees a student's Date of Birth.",
  steps:[
   ["Set the baselines (OWD).","Setup → Sharing Settings. Course: Public Read Only. Student: Private. Enrollment shows <i>Controlled by Parent</i> automatically because it's a detail."],
   ["Build a small role hierarchy.","Setup → Roles: Director → Head of Instructors → Instructor. Leave \"Grant Access Using Hierarchies\" on for Student so heads see what instructors own."],
   ["Give access with permission sets, not profiles.","Create permission set <code>Instructor</code>: Course Read; Student Read; Enrollment Read, Create, Edit; field access: <code>Date_of_Birth__c</code> no access. Create <code>Registrar</code> with more. Bundle them in a Permission Set Group if one person needs several."],
   ["Open access sideways with a sharing rule.","Sharing Settings → Student Sharing Rules → New, criteria-based: <code>Programme__c</code> equals <i>Data</i> → share Read Only with the role \"Instructor\" (or a public group of data instructors)."],
   ["Check it as the user.","Users → Login (needs \"Administrators can log in as any user\" in Login Access Policies). On a student record, the <b>Sharing Hierarchy</b> button explains who has access and why."],
   ["Prove it in Apex.","A test that creates a low-access user and asserts what they can see. Note the <code>System.runAs</code> around the student insert: mixing setup records (users) and normal records in one test transaction otherwise throws a MIXED_DML_OPERATION error.",`@isTest
private class StudentAccessTest {
  @isTest
  static void instructorCannotSeeUnsharedStudents() {
    Profile p = [SELECT Id FROM Profile WHERE Name = 'Minimum Access - Salesforce'];
    User instr = new User(Alias = 'instr', LastName = 'Instructor',
      Email = 'instr@example.com', ProfileId = p.Id,
      Username = 'instr' + Datetime.now().getTime() + '@example.com',
      EmailEncodingKey = 'UTF-8', LanguageLocaleKey = 'en_US',
      LocaleSidKey = 'en_US', TimeZoneSidKey = 'Asia/Kolkata');
    insert instr;
    insert new PermissionSetAssignment(AssigneeId = instr.Id,
      PermissionSetId = [SELECT Id FROM PermissionSet WHERE Name = 'Instructor'].Id);

    // Insert students as the admin, in a separate runAs block (avoids mixed DML)
    System.runAs(new User(Id = UserInfo.getUserId())) {
      insert new Student__c(Name = 'Asha Rao', Programme__c = 'Sales');
    }

    System.runAs(instr) {
      List<Student__c> visible = [SELECT Id FROM Student__c WITH USER_MODE];
      Assert.areEqual(0, visible.size(), 'Private OWD and no matching rule: none visible');
    }
  }
}`],
   ["Ask the database directly.","In SOQL, <code>UserRecordAccess</code> tells you a user's access to a record, which is handy when debugging a complaint:",`SELECT RecordId, HasReadAccess, HasEditAccess, MaxAccessLevel
FROM UserRecordAccess
WHERE UserId = '005...' AND RecordId = 'a02...'`,"sql"]]},
 radar:[
  ["Permission set groups and muting","Bundle permission sets by job, then mute single permissions inside a group instead of building near-duplicate sets."],
  ["Restriction rules","Narrow which records users see on supported objects (custom objects, tasks, events, contracts and more), even when sharing would allow them."],
  ["View All vs View All Data","Object-level \"View All\" ignores sharing for one object; the system permission \"View All Data\" does it for every object. Treat both as admin-only."],
  ["Implicit sharing","Access to child Contacts, Opportunities and Cases can give read access to their parent Account, and account owners get access to children. Explains many \"why can they see it?\" mysteries."],
  ["Guest users","Experience Cloud sites' unauthenticated users: Private OWD and secure guest settings are enforced. Chapter 23."],
  ["Health Check and Security Center","Setup → Health Check scores your org's security settings against Salesforce's baseline."]],
 iq:[["Role vs profile vs permission set, in one line each.","Profile: the one required baseline of what a user can do (objects, fields, login rules). Permission set: extra abilities added on top, many per user. Role: where you sit in the hierarchy, which decides whose records you can see."],
     ["If OWD is Public Read Only, can a sharing rule hide records from some users?","No. Sharing rules, roles and manual sharing only widen access. To narrow it, make the OWD more restrictive and open up selectively, or use restriction rules where supported."],
     ["Freeze vs deactivate a user?","Freeze locks the user out immediately while you reassign their records and automations; it keeps the licence. Deactivate frees the licence. Users can never be deleted because records and audit history point at them."],
     ["What does with sharing enforce, and what doesn't it?","It enforces record-level access (sharing). It does not enforce object or field permissions; for those use WITH USER_MODE, AccessLevel.USER_MODE on DML, or Security.stripInaccessible."],
     ["How do you find out why a user can see a record?","The Sharing Hierarchy button on the record, Login As to reproduce it, or query UserRecordAccess for that user and record."]],
 quiz:[
  {id:"c3q1",kind:"Platform Administrator style",scen:"A sales rep can open an Account record but can't see its Annual Revenue field. A colleague with the same role opens the same Account and sees the field. What should the admin check first?",
   opts:["The organization-wide default for Account","The role hierarchy","Field-level security in the rep's profile and permission sets","Account sharing rules"],ans:2,
   why:["<b>C is right.</b> Both can open the record, so object and record access are fine. A hidden field on a visible record is field-level security, which comes from the profile plus any permission sets. The colleague probably has a permission set granting Read on Annual Revenue.","OWD, roles and sharing rules (A, B, D) decide which <i>records</i> you see, never which <i>fields</i>."]},
  {id:"c3q2",kind:"Platform Developer style",scen:"An LWC calls an Apex method in a class declared with sharing. Users whose field-level security hides Salary__c can still see salaries in the component. What's the best fix?",
   opts:["Remove Salary__c from the page layout","Change the class to without sharing","Query WITH USER_MODE, or strip the field with Security.stripInaccessible","Set cacheable=false on the method"],ans:2,
   why:["<b>C is right.</b> with sharing controls only which records come back. Apex still runs in system mode for object and field permissions, so it reads Salary__c regardless of FLS. WITH USER_MODE makes the query respect the user's object and field access; stripInaccessible removes fields they can't read.","<b>A</b>: page layouts don't affect what Apex returns. <b>B</b> makes it worse (every record). <b>D</b> only changes caching."]}],
 res:[["trail","Trailhead: User Management",TH+"modules/lex_implementation_user_setup_mgmt"],["trail","Trailhead: Data Security",TH+"modules/data_security","Do every unit"],
      ["super","Superbadge: Access Governance",TH+"superbadges/superbadge_governing_access_sbu"],["doc","Security Tips for Apex and Visualforce",DOC+"apexcode.meta/apexcode/pages_security_tips_intro.htm"]]
});

/* ---------- Chapter 4 · Automation ---------- */
CH.push({n:4,ph:"admin",part:"A",week:3,task:"w3-c",mins:80,exams:"Admin · PD",short:"Flow & automation",
 title:"Automation: validation rules, Flow and approvals",
 blurb:"Which automation tool when, before- vs after-save flows, scheduled paths, fault paths.",
 lede:"Salesforce is \"clicks first, code when needed\". Flow now does almost everything Workflow Rules and Process Builder did (both reached end of support on Dec 31, 2025) and much more. Knowing exactly where Flow ends and Apex begins is a favourite interview question.",
 watch:[["v","og6WyT2Ry-Y","Introduction to Flow Builder · Day 1","Apex Hours",23],["v","rTHJf8HvYyI","Ultimate Salesforce Flow crash course","Salesforce Ben",62],["v","KVs_omNlaxg","Salesforce Flow crash course","Salesforce Apex Hours · a second explanation"],["v","ejE_-zitB7s","Apex vs Flow: clicks vs code","Salesforce Ben"]],
 an:{h:"A kitchen with rules on the wall",
  p:["A restaurant kitchen runs on rules. A sign at the pass says <b>\"no plate leaves without garnish\"</b>: the plate is stopped and sent back (a validation rule). A sous-chef tidies each plate <i>before</i> it goes out (a before-save flow: quick fixes to the same plate). After the plate leaves, a runner tells the bar to prepare drinks and the till to print a bill (an after-save flow: work on <i>other</i> things).",
     "Some jobs are timed: \"two days before a big booking, order extra fish\" (a scheduled path). Some need the manager's nod (an approval). And a few jobs are so complex that you hire a specialist chef (Apex)."],
  cols:["In the kitchen","In Salesforce","Use it for"],
  map:[["\"No plate leaves without garnish\"","<b>Validation rule</b>","Blocking bad data with a message"],
       ["Sous-chef tidies the plate before it leaves","<b>Before-save flow</b> (Fast Field Updates)","Setting fields on the record being saved; no extra DML"],
       ["Runner tells the bar and the till","<b>After-save flow</b> (Actions and Related Records)","Creating or updating other records, emails, calling Apex"],
       ["\"Two days before the booking…\"","<b>Scheduled path</b> or <b>schedule-triggered flow</b>","Time-based work relative to a date, or nightly batches"],
       ["The waiter's order pad","<b>Screen flow</b>","Guided, multi-step forms for users"],
       ["The manager's nod","<b>Approval process</b> / Flow approvals","Formal sign-off with an audit trail"]]},
 fl:[{h:"Which automation tool should I use?",
  cap:"Walk down the questions on the left. Most requirements stop at the first yes. Apex (Chapter 10) is for logic Flow can't express cleanly or for very high volumes.",
  d:{w:760,h:470,
   n:{q1:[20,16,300,48,"Block a bad save with a message?","","2"],a1:[440,16,300,48,"Validation rule","formula TRUE = error","a"],
      q2:[20,96,300,48,"A person fills in steps on screen?","","2"],a2:[440,96,300,48,"Screen flow","","a"],
      q3:[20,176,300,48,"Needs a manager's approval?","","2"],a3:[440,176,300,48,"Approval process","or Flow approvals","a"],
      q4:[20,256,300,48,"Runs when a record is saved?","","2"],q5:[440,256,300,48,"Only this record's own fields?","","2"],
      a5:[440,336,145,52,"Before-save flow","fast field updates","a"],a6:[595,336,145,52,"After-save flow","related records, email","a"],
      q6:[20,336,300,48,"On a schedule or after a delay?","","2"],a7:[20,416,300,44,"Schedule-triggered flow / scheduled path","","a"],
      ap:[440,416,300,44,"Too complex or huge volume?","→ Apex trigger (Chapter 10)","b"]},
   e:[["q1","a1","yes"],["q1","q2","no"],["q2","a2","yes"],["q2","q3","no"],["q3","a3","yes"],["q3","q4","no"],["q4","q5","yes"],["q4","q6","no"],["q5","a5","yes"],["q5","a6","no"],["q6","a7","yes"]]}},
  {h:"Anatomy of a record-triggered flow",
   cap:"One trigger, one set of entry conditions, then either a before-save branch (fast, same record only) or an after-save branch with immediate, asynchronous and scheduled paths. Give every database element a fault path.",
   d:{w:760,h:300,
    n:{t:[10,120,140,60,"Record saved","insert or update","2"],c:[176,120,160,60,"Entry conditions","only when Status|changes to Enrolled","2"],
       bs:[370,20,170,60,"Before save","update this record|0 extra DML","a"],as:[370,180,170,60,"After save","related records,|emails, Apex","a"],
       p1:[580,130,170,44,"Run immediately","","2"],p2:[580,186,170,44,"Run asynchronously","callouts, heavy work","2"],p3:[580,242,170,50,"Scheduled path","3 days before start","2"],
       f:[370,258,170,36,"Fault path → log it","","r"]},
    e:[["t","c"],["c","bs","","","r","l"],["c","as","","","r","l"],["as","p1","","","r","l"],["as","p2","","","r","l"],["as","p3","","","r","l"],["as","f","","r"]]}}],
 gap:{h:"Database work inside a Flow loop",
  p:"Flow hides SOQL and DML behind friendly elements, so it's easy to forget that a <i>Get Records</i> or <i>Update Records</i> inside a <i>Loop</i> runs once per item. Flows share the same governor limits as Apex (Chapter 11), so this fails exactly like a query inside a <code>for</code> loop.",
  badLab:"Anti-pattern: query and update per item",
  bad:`Flow: Recalculate course fees  (record-triggered, after save)

  Get Records: Enrollments for this Course
  Loop over Enrollments
    ├─ Get Records: Discount for this Student   ✗ query per item
    ├─ Assignment: set Fee__c
    └─ Update Records: this Enrollment          ✗ DML per item

120 enrollments = 120 queries + 120 updates
→ "Too many SOQL queries: 101" and nothing saves`,
  goodLab:"Best practice: collect, then one update",
  good:`Flow: Recalculate course fees

  Get Records: Enrollments for this Course
  Get Records: all active Discounts (once)
  Loop over Enrollments
    ├─ Collection Filter / Decision: find the discount
    ├─ Assignment: set Fee__c on the loop item
    └─ Assignment: add the item to {!enrollmentsToUpdate}
  After Last ──▶ Update Records: {!enrollmentsToUpdate}

120 enrollments = 2 queries + 1 update
+ a fault path on the Update that creates an Error_Log__c`,lang:"text",
  after:"inside a loop, use only Assignments, Decisions and collection elements. Do one Get before the loop and one Create or Update after it, and give every database element a fault path."},
 ex:{h:"Automate the Enrollment app",
  p:"<b>Business case:</b> new enrollments get today's date and a default status, students are emailed when they're enrolled, they're reminded three days before the course starts, and staff can enrol someone from the Course page in three clicks.",
  steps:[
   ["A validation rule for bad dates.","On Course__c: block a start date in the past when the course is created or the date is changed.",`AND(
  OR(ISNEW(), ISCHANGED(Start_Date__c)),
  Start_Date__c < TODAY()
)`,"text"],
   ["A before-save flow for defaults.","New Flow → Record-Triggered → Enrollment, <i>A record is created</i>, optimize for <b>Fast Field Updates</b>. Assignment: <code>{!$Record.Enrolled_On__c}</code> = <code>{!$Flow.CurrentDate}</code>; if Status is blank, set it to Enrolled. Also copy the course start date onto the enrollment (<code>{!$Record.Course_Start__c}</code> = <code>{!$Record.Course__r.Start_Date__c}</code>) so the scheduled path can use it. No Update element needed: before-save changes are saved with the record."],
   ["An after-save flow for the email.","Record-Triggered → Enrollment, created or updated, optimize for <b>Actions and Related Records</b>. Entry condition: Status Equals Enrolled, with <i>Only when a record is updated to meet the condition requirements</i> (so it fires once, not on every edit). Action: Send Email to <code>{!$Record.Student__r.Email__c}</code>. Add a fault path that creates a Task for the admin."],
   ["A scheduled path for the reminder.","In the same after-save flow, add a Scheduled Path: <i>3 days before</i> <code>Course_Start__c</code>. Put a second Send Email on that path. If the date changes, Salesforce recalculates when the path runs."],
   ["A screen flow to enrol.","New Flow → Screen Flow with a record-Id input variable <code>recordId</code> (the Course). Screen: a Lookup component for Student. Create Records: Enrollment with Course = <code>{!recordId}</code>. Final screen: confirmation. Add it to the Course record page as a quick action or with the Flow component."],
   ["An approval for exceptions.","Approval Process on Enrollment: entry criteria Status = Waitlisted and Course full; approver = Head of Instructors; on approval set Status = Enrolled. (New orgs can also build approvals in Flow.)"],
   ["Debug before you activate.","In Flow Builder click <b>Debug</b>, choose an existing record, and tick <i>roll back changes</i>. You'll see each element's inputs and outputs. Then Activate."]]},
 radar:[
  ["Trigger order for flows","When several record-triggered flows share an object and timing, set each flow's Trigger Order (1–2,000) so they run predictably."],
  ["Custom Error element","Record-triggered flows can show a validation-style error message and stop the save, without a separate validation rule."],
  ["Invocable Apex","When Flow can't do something, write a small <code>@InvocableMethod</code> and call it as an action. The same pattern powers Agentforce actions (Chapter 21)."],
  ["Flow tests","Flow Builder can save test cases for record-triggered flows, so you can re-run expected outcomes after every change."],
  ["Migrate to Flow tool","Converts old Workflow Rules and Process Builder processes into flows. Expect to use it in older orgs."],
  ["Flow Orchestration","Multi-step, multi-user processes with stages and steps (onboarding, approvals across teams)."]],
 iq:[["Before-save vs after-save: when do you use each, and which is faster?","Before-save for changing fields on the triggering record: it updates the record in memory before it's written, with no extra DML, so it's much faster. After-save for anything involving other records, emails, callouts (async path) or Apex actions."],
     ["Can a before-save flow create a related record?","No. It can only update the triggering record ($Record). Creating or updating other records needs an after-save flow."],
     ["What is a fault path?","A connector from a database or action element that runs if that element fails, so you can log the error, notify someone or show a friendly message instead of a raw failure."],
     ["What happened to Workflow Rules and Process Builder?","They reached end of support on December 31, 2025. Existing ones may still run, but new automation belongs in Flow and old ones should be migrated with the Migrate to Flow tool."],
     ["Do flows and Apex triggers share governor limits?","Yes. Everything that runs while a record saves (flows, triggers, validation) shares one transaction and one set of limits."]],
 quiz:[
  {id:"c4q1",kind:"Platform Administrator style",scen:"When an Enrollment is created, its Enrolled_On__c field must be set to today's date. The team wants the fastest possible option with no code. What should the admin build?",
   opts:["An after-save record-triggered flow that updates the record","A before-save record-triggered flow that sets the field","A schedule-triggered flow that runs nightly","An approval process with a field update"],ans:1,
   why:["<b>B is right.</b> A before-save flow changes the record in memory before it's written, with no extra DML, which is the fastest automation available.","<b>A</b> works but needs a second update, which runs the save process again. <b>C</b> leaves the field blank until the night. <b>D</b> is for sign-off, not defaults."]},
  {id:"c4q2",kind:"Platform Administrator style",scen:"Students must get a reminder email three days before their course starts, and start dates change often. Which approach is best?",
   opts:["A validation rule on Enrollment","A record-triggered flow with a scheduled path three days before the start date field","A screen flow an instructor runs each morning","A before-save flow that sends the email"],ans:1,
   why:["<b>B is right.</b> A scheduled path runs relative to a date field and is recalculated when that date changes, with no manual work.","<b>A</b> can only block saves. <b>C</b> relies on a person remembering. <b>D</b>: before-save flows can only update fields on the record; they can't send emails."]}],
 res:[["trail","Trail: Build Flows with Flow Builder",TH+"trails/build-flows-with-flow-builder"],["trail","Trailhead: Record-Triggered Flows",TH+"modules/record-triggered-flows"],
      ["trail","Trailhead: Business Process Automation",TH+"modules/business_process_automation","Approval processes"],["super","Superbadge: Flow Administration",TH+"superbadges/superbadge_flow_administration_sbu"],
      ["read","10 mistakes architects make when scaling Flow",BEN+"10-mistakes-salesforce-architects-make-when-scaling-flow/","Salesforce Ben"],["read","Record-triggered automation decision guide","https://architect.salesforce.com/decision-guides/trigger-automation","Salesforce Architects"]]
});

/* ---------- Chapter 5 · Data management & reports ---------- */
CH.push({n:5,ph:"admin",part:"A",week:4,task:"w4-c",mins:70,exams:"Admin",short:"Data & reports",
 title:"Data management, reports and dashboards",
 blurb:"Import Wizard vs Data Loader, upsert with External IDs, exports, report types, dashboards.",
 lede:"Data and Analytics is the biggest section of the Admin exam (17%). Two skills matter most: loading data so that running the load twice never creates duplicates, and turning data into reports people trust.",
 watch:[["a","5:31:55","8:14:51"],["v","rhbESvOcTkI","Data Loader: upsert with an External ID","Tech Trivia"],["v","PWs--9h_7MM","How to create Salesforce reports & dashboards","Salesforce Hulk"]],
 an:{h:"Moving house with labelled boxes",
  p:["Moving a few boxes, you carry them by hand (Import Wizard). Moving a whole house, you hire a truck (Data Loader). Moving a warehouse every night, you build a conveyor belt (Bulk API, middleware).",
     "The clever part is the <b>label on each box</b>. If every box says \"Kitchen – plates – box 7\", you can run the move twice and nothing gets duplicated: box 7 just goes back on its shelf. In Salesforce that label is an <b>External ID</b>, and putting boxes on the right shelf, or adding a new shelf if there isn't one, is called <b>upsert</b>."],
  cols:["Moving house","In Salesforce","Notes"],
  map:[["Carrying boxes by hand","<b>Data Import Wizard</b>","In the browser, up to 50,000 records, common standard objects plus custom objects"],
       ["The moving truck","<b>Data Loader</b>","Desktop app or command line, any object, up to 5 million records; insert, update, upsert, delete, hard delete, export"],
       ["The label on each box","<b>External ID</b> field","Another system's key, indexed; mark it Unique too"],
       ["\"Put it on its shelf or add a shelf\"","<b>Upsert</b>","Match found → update; no match → insert; 2+ matches → error"],
       ["The inventory list","<b>Report</b>, built on a report type","Tabular, summary, matrix or joined"],
       ["The wall chart","<b>Dashboard</b>","Components show data as the running user or as each viewer (dynamic)"]]},
 fl:[{h:"Which data tool?",
  cap:"Choose by volume, by object and by whether it must run automatically. Use the Data Export Service for scheduled backups.",
  d:{w:760,h:290,
   n:{q:[20,115,200,60,"Moving data","in or out?","q"],
      a1:[300,16,440,52,"Data Import Wizard","≤ 50,000 records · in the browser · no delete or export","a"],
      a2:[300,84,440,52,"Data Loader","up to 5 million · any object · upsert, delete, export","a"],
      a3:[300,152,440,52,"Bulk API 2.0 / MuleSoft / ETL tool","millions, scheduled, system to system","a"],
      a4:[300,220,440,52,"Data Export Service","weekly or monthly backup as CSV files","2"]},
   e:[["q","a1"],["q","a2"],["q","a3"],["q","a4","","d"]]}},
  {h:"What upsert does with each row",
   cap:"Upsert looks for the row's External ID value in Salesforce. One match updates, no match inserts, and more than one match fails that row, which is why External IDs should also be marked Unique.",
   d:{w:760,h:250,
    n:{row:[16,95,150,60,"CSV row","Student_Number__c|= S-1042","2"],d:[196,95,204,60,"Look up the External ID","Student_Number__c","2"],
       u:[500,16,240,56,"Update that record","no duplicate created","g"],m:[500,98,240,56,"More than one match","row fails: fix uniqueness","r"],i:[500,180,240,56,"Insert a new record","","a"]},
    e:[["row","d"],["d","u","1 match","g"],["d","m","2+ matches","r"],["d","i","no match","a"]]}}],
 gap:{h:"Loading data in Apex with \"find, then insert or update\" per row",
  p:"Integration code written in a hurry often looks each incoming row up by name or email, then inserts or updates it individually. It burns a query and a DML per row, and because names and emails change, duplicates creep in anyway.",
  badLab:"Anti-pattern: query and DML per row, matching on email",
  bad:`for (StudentDTO s : incoming) {
  List<Student__c> found = [SELECT Id FROM Student__c
                            WHERE Email__c = :s.email]; // ✗ query per row
  if (found.isEmpty()) {
    insert new Student__c(Name = s.name, Email__c = s.email); // ✗ DML per row
  } else {
    found[0].Name = s.name;
    update found[0];
  }
}
// Emails change → the same student gets inserted twice.`,
  goodLab:"Best practice: one upsert on a shared External ID",
  good:`// Student_Number__c: Unique + External ID, shared with the source system
List<Student__c> rows = new List<Student__c>();
for (StudentDTO s : incoming) {
  rows.add(new Student__c(
    Student_Number__c = s.studentNumber,   // the label on the box
    Name              = s.name,
    Email__c          = s.email));
}
// One DML. Match → update, no match → insert.
// allOrNone = false: one bad row doesn't sink the rest.
Database.UpsertResult[] res =
    Database.upsert(rows, Student__c.Student_Number__c, false);
for (Database.UpsertResult r : res) {
  if (!r.isSuccess()) System.debug(r.getErrors()[0].getMessage());
}`,lang:"apex",
  after:"every record that comes from another system should carry that system's key in a Unique External ID field. Then every load can be re-run safely."},
 ex:{h:"Load 200 students by upsert, then report on them",
  p:"<b>Business case:</b> the registrar exports students from the old system every week. Loading the file twice must never duplicate anyone, and the director wants a dashboard of seats by course.",
  steps:[
   ["Prepare the field.","On Student__c, confirm <code>Student_Number__c</code> is Text, <b>External ID</b> and <b>Unique</b> (you made it in Chapter 2)."],
   ["Prepare the CSV.","Column headers can match API names so mapping is automatic:",`Student_Number__c,Name,Email__c
S-1001,Asha Rao,asha.rao@example.com
S-1002,Vikram Shah,vikram.shah@example.com
S-1003,Meera Iyer,meera.iyer@example.com`,"text"],
   ["Upsert with Data Loader.","Data Loader → Upsert → Student → choose <code>Student_Number__c</code> as the field to match on → map columns → choose an output folder → Finish. Open <code>success.csv</code> (a Created column says true or false) and <code>error.csv</code>."],
   ["Run it again.","Change one email in the CSV and upsert the same file. Every row should now say updated, not created. Prove nothing duplicated:",`SELECT Student_Number__c, COUNT(Id) n
FROM Student__c
GROUP BY Student_Number__c
HAVING COUNT(Id) > 1`,"sql"],
   ["Load children without Salesforce Ids.","When upserting Enrollments, Data Loader lets you match the parent Student by its External ID in the related-objects step, so your CSV can say S-1001 instead of a Salesforce Id."],
   ["Build the report.","Setup → Report Types → New: primary object Course, related Enrollments (\"with or without\" if you want empty courses). Then Reports → New → your type → Summary format, group by Course, add a bucket field on Status, filter Start Date = next 90 days."],
   ["Build the dashboard.","Dashboards → New: a bar chart of enrollments by course and a gauge on total seats left. Set <i>View dashboard as</i> to the viewer if each instructor should see only their own data (a dynamic dashboard)."]]},
 radar:[
  ["Duplicate and matching rules","Stop duplicates at entry (UI and API) with matching rules (what counts as the same) and duplicate rules (block or warn)."],
  ["Lock errors during loads","UNABLE_TO_LOCK_ROW usually means many child rows under one parent are loading in parallel. Sort the file by parent or use serial mode."],
  ["Bulk API 2.0","What Data Loader can use behind the scenes for big loads: asynchronous jobs, automatic batching, results to download."],
  ["Report formats and limits","Tabular, summary, matrix, joined; row-level formulas and summary formulas; reports show up to 2,000 rows in the browser (export for more)."],
  ["Data Mask","Scrambles personal data in sandboxes after a refresh, so testers don't see real customers."],
  ["Archiving","Big Objects and external archives keep years of history without filling up data storage."]],
 iq:[["Import Wizard or Data Loader for 80,000 Contacts?","Data Loader. The Import Wizard is limited to 50,000 records per import; Data Loader handles up to 5 million and any object."],
     ["What is upsert, and why does it need an External ID?","Insert-or-update in one operation. Salesforce needs a key to decide whether a row already exists; an External ID holds the other system's key, so the load is repeatable and duplicate-free."],
     ["What happens if an External ID value matches two records?","That row fails with a duplicate-match error. Mark External IDs as Unique to prevent it."],
     ["Soft delete vs hard delete?","Soft delete moves records to the Recycle Bin for 15 days. Hard delete (Data Loader, needs the Bulk API Hard Delete permission) skips the bin permanently."],
     ["What is a dynamic dashboard?","A dashboard whose data is shown as the logged-in viewer, so each person sees only what they have access to."]],
 quiz:[
  {id:"c5q1",kind:"Platform Administrator style",scen:"An admin must import 80,000 Contacts from a CSV file. Which tool should they use?",
   opts:["Data Import Wizard","Data Loader","Schema Builder","Report Builder"],ans:1,
   why:["<b>B is right.</b> Data Loader handles up to 5 million records for any object.","<b>A</b>: the Data Import Wizard tops out at 50,000 records. <b>C</b> designs objects and fields. <b>D</b> reads data; it doesn't load it."]},
  {id:"c5q2",kind:"Platform Administrator style",scen:"An ERP sends a nightly file of 20,000 customers. Some are new, some already exist in Salesforce, and the file contains no Salesforce Ids. Re-running the load must never create duplicates. What should the admin set up?",
   opts:["Insert the file with a duplicate rule that blocks matches","A unique External ID field holding the ERP customer number, then upsert on it","Delete all customers each night and insert the file","Update using Account Name as the match key"],ans:1,
   why:["<b>B is right.</b> The ERP's own customer number is stable and unique. Stored in a Unique External ID field, it lets upsert update existing customers and insert new ones every night with no duplicates.","<b>A</b> blocks new duplicates but never updates existing customers. <b>C</b> destroys history, related records and Ids. <b>D</b>: names aren't unique and change over time."]}],
 res:[["trail","Trailhead: Data Management",TH+"modules/lex_implementation_data_management"],["trail","Trailhead: Reports & Dashboards",TH+"modules/lex_implementation_reports_dashboards"],
      ["trail","Trailhead: Data Quality",TH+"modules/data_quality"],["super","Superbadge: Report Administration for Agentforce Readiness",TH+"superbadges/superbadge_reports_admin_for_agentforce_readiness_sbu"],
      ["watch","What is Data Loader and how to use it",YT+"fnPXaq5A-2c","Salesforce Hulk"]]
});

/* ---------- Chapter 6 · Sales Cloud ---------- */
CH.push({n:6,ph:"admin",part:"A",week:5,task:"w5-c6",mins:60,exams:"Admin",short:"Sales Cloud",
 title:"Sales Cloud: from lead to order",
 blurb:"Leads and conversion, opportunities, price books, quotes, orders and contracts.",
 lede:"Sales Cloud is the shop floor: finding buyers and closing deals. As a developer you'll be asked to automate it constantly, and the most expensive mistakes come from rebuilding standard behaviour (like lead conversion) in code.",
 watch:[["a","1:02:15","1:27:26"],["v","4pM7B45D88E","How opportunities, price books & quotes work together","Salesforce Hulk · full demo"]],
 an:{h:"A car showroom",
  p:["Someone walks into a car showroom and leaves their number: that's a <b>lead</b>, a stranger who might buy. When a salesperson confirms they're serious, the lead is <b>converted</b>: a customer file for the household (<b>Account</b>), a contact card for the person (<b>Contact</b>), and a deal on the whiteboard (<b>Opportunity</b>).",
     "The showroom has a catalogue of cars (<b>Products</b>) and price lists for different customers (<b>Price Books</b>): retail, fleet, staff. The deal gets cars added from a price list, a written <b>quote</b>, and when it's won, an <b>order</b> and a <b>contract</b>."],
  cols:["In the showroom","In Sales Cloud","Object API name"],
  map:[["A visitor's phone number","Lead","<code>Lead</code>"],["The household file","Account","<code>Account</code>"],["The person","Contact","<code>Contact</code>"],
       ["The deal on the whiteboard","Opportunity, with a stage and close date","<code>Opportunity</code>"],["A car model in the catalogue","Product","<code>Product2</code>"],
       ["A price list (retail, fleet)","Price Book, and one Price Book Entry per product in it","<code>Pricebook2</code>, <code>PricebookEntry</code>"],
       ["Cars added to the deal","Opportunity Product (line item)","<code>OpportunityLineItem</code>"],["The written offer","Quote and Quote Line Items","<code>Quote</code>, <code>QuoteLineItem</code>"]]},
 fl:[{h:"Lead to order, object by object",
  cap:"Converting a lead creates (or matches) an Account and a Contact and, optionally, an Opportunity. Products reach the opportunity through a price book entry; a synced quote mirrors its line items; a won deal becomes an order and can be tied to a contract.",
  d:{w:760,h:345,
   n:{cmp:[16,20,140,52,"Campaign","marketing effort","2"],lead:[16,180,140,52,"Lead","not yet qualified","2"],
      acc:[220,20,150,52,"Account","the company","2"],con:[220,100,150,52,"Contact","the person","2"],opp:[220,180,150,52,"Opportunity","the deal + stage","a"],
      pb:[420,20,150,52,"Price book","Pricebook2","2"],prod:[610,20,140,52,"Product","Product2","2"],pbe:[420,100,150,52,"Price book entry","product × price","2"],
      oli:[420,180,150,52,"Opportunity Product","OpportunityLineItem","2"],q:[610,180,140,52,"Quote","+ quote lines","2"],
      won:[220,280,150,52,"Closed Won","","g"],ord:[420,280,150,52,"Order","+ order products","a"],ctr:[610,280,140,52,"Contract","terms and dates","2"]},
   e:[["cmp","lead","generates"],["lead","acc","","a","r","l"],["lead","con","","a","r","l"],["lead","opp","convert","a","r","l"],["pb","pbe"],["prod","pbe"],["pbe","oli","priced by"],["opp","oli"],["oli","q","","d"],["opp","won"],["won","ord"],["ord","ctr","","d"]]}}],
 gap:{h:"Rebuilding lead conversion by hand",
  p:"\"Convert\" looks like three inserts and a delete, so developers sometimes write exactly that. They lose the lead's campaign history, custom field mapping, the converted-lead reporting, and the links between the lead and its new records.",
  badLab:"Anti-pattern: insert three records, delete the lead",
  bad:`Lead l = [SELECT Company, FirstName, LastName, Email
          FROM Lead WHERE Id = :leadId];
Account a = new Account(Name = l.Company);
insert a;
Contact c = new Contact(AccountId = a.Id, FirstName = l.FirstName,
                        LastName = l.LastName, Email = l.Email);
insert c;
insert new Opportunity(Name = l.Company + ' deal', AccountId = a.Id,
  StageName = 'Prospecting', CloseDate = Date.today().addDays(30));
delete l;  // ✗ history, campaign links and field mapping are gone`,
  goodLab:"Best practice: use the platform's convert",
  good:`// Keeps field mapping, campaign history, IsConverted = true,
// and links from the lead to its new records.
LeadStatus converted = [SELECT MasterLabel FROM LeadStatus
                        WHERE IsConverted = true LIMIT 1];
Database.LeadConvert lc = new Database.LeadConvert();
lc.setLeadId(leadId);
lc.setConvertedStatus(converted.MasterLabel);
// lc.setAccountId(existingAccountId);   // attach to an existing account
// lc.setDoNotCreateOpportunity(true);   // contact only
Database.LeadConvertResult r = Database.convertLead(lc);
System.debug(r.getAccountId() + ' / ' + r.getContactId()
             + ' / ' + r.getOpportunityId());`,lang:"apex",
  after:"if the platform has a verb for it (convert, merge, close, clone with products), call that verb. Rebuilding standard behaviour by hand loses data you didn't know existed."},
 ex:{h:"Sell 20 seats of the Admin Bootcamp to Acme",
  p:"<b>Business case:</b> Acme's training manager fills in a web form. The rep qualifies her, quotes 20 seats at the corporate price, and closes the deal.",
  steps:[
   ["Capture the lead.","Setup → Web-to-Lead generates an HTML form; submissions become Leads. A lead assignment rule sends Lead Source = Web to the \"Corporate\" queue."],
   ["Set up products and prices.","Product <i>Admin Bootcamp seat</i>, code <code>ADM-SEAT</code>, Active. Add a price in the <b>Standard Price Book</b> (required first), then create a custom price book <i>Corporate 2027</i> with a lower price."],
   ["Qualify and convert.","On the lead, click Convert: choose create or match the Account, create the Contact, keep \"create opportunity\". Map custom lead fields beforehand in Object Manager → Lead → Fields → Map Lead Fields."],
   ["Add products.","On the opportunity: Choose Price Book → Corporate 2027 → Add Products → 20 seats. The opportunity Amount is now calculated from its line items."],
   ["Quote it.","Enable Quotes, create a Quote from the opportunity, generate a PDF, and <b>Start Sync</b> so quote lines and opportunity products stay identical (only one quote can sync at a time)."],
   ["Close and order.","Move the Path to Closed Won. Create an Order (enable Orders in Setup) with the same products, and a Contract if the deal has terms."],
   ["Do step 4 in Apex.","The common developer task: add line items in code. The PricebookEntry must belong to the opportunity's price book.",`Opportunity opp = [SELECT Id, Pricebook2Id FROM Opportunity WHERE Id = :oppId];
if (opp.Pricebook2Id == null) {                // no price book chosen yet
  opp.Pricebook2Id = [SELECT Id FROM Pricebook2 WHERE Name = 'Corporate 2027'].Id;
  update opp;
}
PricebookEntry pbe = [SELECT Id, UnitPrice FROM PricebookEntry
                      WHERE Pricebook2Id = :opp.Pricebook2Id
                      AND Product2.ProductCode = 'ADM-SEAT'
                      AND IsActive = true];
insert new OpportunityLineItem(OpportunityId = opp.Id, PricebookEntryId = pbe.Id,
                               Quantity = 20, UnitPrice = pbe.UnitPrice);
// Opportunity.Amount is recalculated by Salesforce: 20 × unit price`]]},
 radar:[
  ["Opportunity Contact Roles","Which contacts influence a deal (decision maker, evaluator). Required by some sales processes and by campaign influence."],
  ["Forecasting and territories","Collaborative Forecasts roll up opportunity amounts by period; Enterprise Territory Management assigns accounts to territories instead of to a single owner."],
  ["Path and Kanban","Guidance and key fields per stage, and a drag-and-drop board view of deals."],
  ["Opportunity teams and splits","Several reps on one deal, with revenue credit split between them."],
  ["Agentforce for sales","AI agents that qualify leads (SDR agent) or coach reps sit on top of these same objects. Chapter 21."],
  ["When standard quotes aren't enough","Bundles, approval-driven discounting, subscriptions and renewals are Revenue Cloud or CPQ territory. Chapter 20."]],
 iq:[["What happens when you convert a lead?","Salesforce creates or matches an Account and a Contact, optionally creates an Opportunity, copies mapped field values, keeps campaign history, and marks the lead converted (read-only, hidden from most lists)."],
     ["Can you convert a lead into an existing account?","Yes: choose the existing account during conversion, or call setAccountId on Database.LeadConvert."],
     ["Why does an Opportunity Product need a PricebookEntry?","Products aren't priced directly. A price book entry is the product's price in a specific price book; the opportunity uses one price book, and every line item must come from it."],
     ["Standard vs custom price book?","Every product needs a standard price first. Custom price books hold alternative prices for segments (corporate, partner, region)."],
     ["How many quotes can sync with an opportunity?","One at a time. Syncing keeps quote line items and opportunity products identical."]],
 quiz:[
  {id:"c6q1",kind:"Platform Administrator style",scen:"Which records can be created when a sales rep converts a qualified lead?",
   opts:["An Account, a Contact and, optionally, an Opportunity","A Case, a Contact and an Account","Only an Opportunity","A Campaign Member and a Contract"],ans:0,
   why:["<b>A is right.</b> Conversion creates or matches an Account and a Contact, and optionally creates an Opportunity. The lead itself is kept and marked as converted.","Cases, campaign members and contracts are never created by conversion."]},
  {id:"c6q2",kind:"Platform Developer style",scen:"Inserting an OpportunityLineItem in Apex fails with a FIELD_INTEGRITY_EXCEPTION about the price book entry. What's the most likely cause?",
   opts:["Opportunity Products can only be added through the UI","The PricebookEntry used isn't in the opportunity's price book, or the opportunity has no price book yet","The opportunity must be Closed Won first","UnitPrice must always be left blank"],ans:1,
   why:["<b>B is right.</b> Every line item must use an active price book entry from the opportunity's own price book. Set <code>Pricebook2Id</code> on the opportunity first, then query the entry from that price book.","<b>A</b> and <b>C</b> are false. <b>D</b>: you may set UnitPrice; you just can't set both UnitPrice and TotalPrice."]}],
 res:[["trail","Trailhead: Sales Cloud Basics",TH+"modules/sales-cloud-platform-quick-look"],["trail","Trailhead: Leads & Opportunities",TH+"modules/leads_opportunities_lightning_experience"],
      ["doc","Object Reference: Opportunity, Product2, PricebookEntry",DOC+"object_reference.meta/object_reference/sforce_api_objects_opportunity.htm"]]
});

/* ---------- Chapter 7 · Service Cloud ---------- */
CH.push({n:7,ph:"admin",part:"A",week:6,task:"w5-c7",mins:60,exams:"Admin",short:"Service Cloud",
 title:"Service Cloud: from case to resolution",
 blurb:"Channels, assignment, Omni-Channel, entitlements and milestones, knowledge, field service.",
 lede:"Service Cloud is the help desk: fixing customers' problems after the sale. Most of its power is configuration (queues, routing, timers), and developers who don't know that end up coding round-robins and SLA timers that already exist.",
 watch:[["v","lf8xz5VIEUI","What is Service Cloud? Beginner overview","CRM Tutorials Library · console, cases, knowledge, Omni-Channel"],["p","PLaGX-30v1lh1Vor_2zqmunB76TF96fTVH","Service Cloud training playlist","Salesforce Apex Hours · case management, escalation, queues"],["v","-EUTUuCSa2k","Service Cloud overview session","Sanjay Gupta"]],
 an:{h:"A hospital emergency department",
  p:["Patients arrive by ambulance, walk-in or phone (the <b>channels</b>). Each gets a ticket (a <b>Case</b>). Triage sends them to the right waiting room (<b>queues</b> and <b>assignment rules</b>), and a coordinator hands each one to the next free doctor with the right speciality (<b>Omni-Channel</b> routing by capacity and skill).",
     "Some patients have a guarantee, like \"seen within 30 minutes\" (<b>entitlements</b> with <b>milestones</b>); a clock runs and a senior doctor is paged if it's missed. Doctors look things up in the medical handbook (<b>Knowledge</b>), and if a home visit is needed, a nurse is dispatched (<b>Field Service</b>)."],
  cols:["In the emergency department","In Service Cloud","Configured, not coded"],
  map:[["Ambulance, walk-in, phone","Email-to-Case, Web-to-Case, Messaging, Voice","Each creates a Case with an Origin"],
       ["The waiting rooms","Queues","Groups of cases waiting for an owner"],["Triage rules","Case assignment rules","Decide the first owner or queue"],
       ["The coordinator","Omni-Channel","Pushes work to available agents by capacity and skill"],["\"Seen within 30 minutes\"","Entitlement process with milestones","Countdown timers, warnings and violation actions"],
       ["The medical handbook","Knowledge articles","Attach answers to cases; feed them to AI agents"],["Home visit","Field Service: work orders and service appointments","Scheduling mobile technicians"]]},
 fl:[{h:"A case's journey",
  cap:"Every channel produces a Case. Routing decides who works it, the entitlement starts the clock, the agent resolves it in the Service Console with knowledge, and an on-site job becomes a work order in Field Service.",
  d:{w:760,h:360,
   n:{em:[16,16,130,44,"Email-to-Case","","2"],wb:[166,16,130,44,"Web form","","2"],ms:[316,16,130,44,"Messaging","","2"],vc:[466,16,130,44,"Voice","","2"],ag:[616,16,128,44,"AI service agent","","b"],
      cs:[300,100,170,52,"Case created","Origin = channel","a"],
      rt:[50,190,250,56,"Routing","assignment rule → queue|Omni-Channel → right agent","2"],en:[470,190,250,56,"Entitlement","milestone timers|escalate if late","2"],
      co:[270,290,230,56,"Service Console","agent works the case|+ Knowledge articles","2"],cl:[560,290,180,56,"Closed","survey, reporting","g"],fs:[30,290,200,56,"Field Service","work order + appointment","2"]},
   e:[["em","cs","","","b","t"],["wb","cs","","","b","t"],["ms","cs","","","b","t"],["vc","cs","","","b","t"],["ag","cs","","","b","t"],
      ["cs","rt","","","b","t"],["cs","en","","","b","t"],["rt","co","","","b","t"],["en","co","","","b","t"],["co","cl","resolve","g"],["co","fs","visit","d"]]}}],
 gap:{h:"Cases created by code skip assignment rules",
  p:"When a case is created in the UI, the \"assign using active assignment rule\" box is ticked by default. Cases inserted by Apex or an integration skip assignment rules unless you ask for them. The usual \"fix\" is a trigger with hard-coded queue Ids and a round-robin counter, which breaks across transactions and orgs.",
  badLab:"Anti-pattern: insert and hope",
  bad:`// Partner API creates support cases
Case c = new Case(Subject = req.subject,
                  Origin = 'Partner API',
                  SuppliedEmail = req.email);
insert c;
// ✗ Assignment rules didn't run: every case is owned
//   by the integration user and nobody sees it.
// ✗ The "fix": a trigger with hard-coded queue Ids and a
//   static round-robin counter that resets every transaction.`,
  goodLab:"Best practice: ask the platform to assign",
  good:`Case c = new Case(Subject = req.subject,
                  Origin = 'Partner API',
                  SuppliedEmail = req.email);
// Same as ticking "Assign using active assignment rule"
Database.DMLOptions opts = new Database.DMLOptions();
opts.assignmentRuleHeader.useDefaultRule = true;
opts.emailHeader.triggerAutoResponseEmail = true;  // auto-response rule too
c.setOptions(opts);
insert c;
// Distributing work by skill and capacity is then
// Omni-Channel's job: configured, not coded.`,lang:"apex",
  after:"before you code routing, timers or round-robins, check the built-ins: assignment rules, queues, Omni-Channel, entitlements and escalation rules."},
 ex:{h:"Build a course support desk",
  p:"<b>Business case:</b> students email support. Refund requests go to billing, everything else to course support; premium partners get a first response within 4 business hours; agents answer common questions from knowledge articles.",
  steps:[
   ["Turn email into cases.","Setup → Email-to-Case: enable it, add a routing address (your support inbox forwards to the Salesforce address it generates), Case Origin = Email."],
   ["Create queues and an assignment rule.","Queues <i>Course Support</i> and <i>Billing</i> (object: Case). Case Assignment Rule: Subject contains \"refund\" → Billing; otherwise → Course Support."],
   ["Route to people with Omni-Channel.","Enable Omni-Channel, create a Service Channel for Case, a Routing Configuration (Most Available, 1 unit per case), attach it to both queues, and add presence statuses. Agents set themselves Available in the Omni widget and cases are pushed to them."],
   ["Start the clock with entitlements.","Enable Entitlements. Entitlement Process <i>Premium Support</i> with milestone <i>First Response</i> = 240 minutes on business hours; violation action: email the support manager. Create an Entitlement on each premium partner's Account."],
   ["Add answers with Knowledge.","Enable Lightning Knowledge, publish \"How to reset your course portal password\", and add the Knowledge component to the case page so agents can attach it."],
   ["Find late cases in SOQL.","Milestones are records too, so you can report or query them:",`SELECT CaseNumber, Subject,
       (SELECT MilestoneType.Name, TargetDate, IsViolated FROM CaseMilestones)
FROM Case
WHERE IsClosed = false AND Entitlement.Name = 'Premium Support'`,"sql"],
   ["Create cases from code correctly.","Any Apex or integration that inserts cases uses the DMLOptions pattern from the gap check, so it follows the same rules as the UI."]]},
 radar:[
  ["Skills-based routing and Omni Supervisor","Route by language or product expertise; supervisors watch queues and agent workload live."],
  ["Messaging and Service Cloud Voice","Messaging for In-App and Web has replaced legacy Chat; Voice brings phone calls and transcripts into the console."],
  ["Agentforce Service Agent","The AI agent that answers customers on your channels, grounded in Knowledge (replaces Einstein Bots). Chapter 21."],
  ["Escalation rules vs milestones","Escalation rules reassign or notify when a case ages; milestones measure specific steps of an SLA with timers."],
  ["Macros and quick text","One-click multi-step actions and reusable snippets for agents."],
  ["Field Service","Work orders, service appointments, resources and scheduling optimization for technicians in the field."]],
 iq:[["Queue vs assignment rule vs Omni-Channel?","A queue is a holding area that can own records. An assignment rule decides a case's first owner or queue. Omni-Channel distributes work from queues to available agents by capacity and skill."],
     ["Entitlement vs escalation rule?","An entitlement defines what support a customer gets and runs milestone timers for SLA steps. An escalation rule reassigns or notifies when a case hasn't been handled within a time limit."],
     ["Why might cases created by Apex not be assigned?","Assignment rules only run from Apex if you set Database.DMLOptions.assignmentRuleHeader.useDefaultRule = true (or a specific rule Id) on the record before inserting."],
     ["What is a milestone?","A required step in an entitlement process (first response, resolution) with a target time, warning and violation actions, tracked per case as a CaseMilestone record."],
     ["Where does Knowledge show up beyond the console?","On Experience Cloud help sites, in search, and as grounding for AI agents and prompt templates (Chapters 21–22)."]],
 quiz:[
  {id:"c7q1",kind:"Platform Administrator style",scen:"Premium customers must get a first response within 4 business hours. Agents need a visible countdown on each case, and managers must be alerted if it's missed. What should the admin configure?",
   opts:["An entitlement process with a First Response milestone and violation actions","A validation rule on Case","A case assignment rule","An auto-response rule"],ans:0,
   why:["<b>A is right.</b> Entitlement processes run milestone timers on business hours, show a countdown on the case, and fire warning and violation actions such as notifying a manager.","<b>B</b> blocks saves. <b>C</b> sets the first owner. <b>D</b> sends the customer an acknowledgement email; none of them measure time."]},
  {id:"c7q2",kind:"Platform Developer style",scen:"Cases inserted by an Apex REST endpoint stay owned by the integration user instead of being routed, although the active assignment rule works for cases created in the UI. What's the fix?",
   opts:["Add with sharing to the Apex class","Set Database.DMLOptions with assignmentRuleHeader.useDefaultRule = true on each case before inserting","Insert the cases in a future method","Give the integration user the Modify All Data permission"],ans:1,
   why:["<b>B is right.</b> From Apex, assignment rules run only when requested through DMLOptions, the code equivalent of the UI checkbox.","<b>A</b> affects record visibility. <b>C</b> changes timing, not rules. <b>D</b> changes what the user can see, not who owns new cases."]}],
 res:[["trail","Trailhead: Service Cloud Basics",TH+"modules/service-cloud-platform-quick-look"],["trail","Trailhead: Agentforce Basics",TH+"modules/einstein-copilot-basics","Covers the 8% of the Admin exam on Agentforce"],
      ["build","Week 6 build: Email-to-Case with a queue and an escalation rule","#week-6"]]
});
