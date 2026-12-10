
/* =====================================================================
   PART B · DEVELOPER CORE · Chapters 8–14
   ===================================================================== */

/* ---------- Chapter 8 · Developer toolkit ---------- */
CH.push({n:8,ph:"dev",part:"B",week:9,task:"w7-c8",mins:70,exams:"PD",short:"Developer toolkit",
 title:"Your developer toolkit: VS Code, Salesforce CLI, Git and debug logs",
 blurb:"Source-driven development, the sf commands you'll use daily, deployment and where to look when it breaks.",
 lede:"Many developers spend two years in the Developer Console and change sets, then freeze in interviews when asked about Git, the CLI or a CI pipeline. Testing, Debugging and Deployment is 20% of the Platform Developer exam. This chapter sets up a real developer workflow on your laptop.",
 watch:[["v","F7c0RGqiqfw","How to set up VS Code with Salesforce, step by step","TechCeaser"],["v","RGOj5yH7evk","Git and GitHub for beginners: crash course","freeCodeCamp · branches, commits, pull requests"],["v","mAlbLbTgTLU","Salesforce DevOps Center step by step","Salesforce Apex Hours · the click-based alternative"],["v","dNBsYLfI1nk","Debugging Apex with Replay Debugger","Salesforce Developers · Quick Takes"]],
 an:{h:"A writer's desk with a time machine",
  p:["A writer drafts on their own laptop (your <b>VS Code project</b>), not on the printed book in the shop window (<b>production</b>). Every evening they save a numbered version they can go back to (<b>Git commits</b>), and a colleague reads the changes before they go to the printer (<b>pull request</b> and review).",
     "To try a chapter out they print a proof copy (<b>deploy to a sandbox</b>), and a proofreading machine checks the whole book automatically before printing (<b>CI pipeline</b> running your tests). Only then does it go to the shop (<b>production</b>)."],
  cols:["At the writer's desk","Salesforce tooling","Command or place"],
  map:[["The laptop draft","Your local project in VS Code (source format)","<code>sf project generate</code>"],["Saved, numbered versions","Git commits on a branch","<code>git commit</code>"],
       ["Colleague reviews the changes","Pull request on GitHub, GitLab or Bitbucket","Code review"],["A proof copy","Deploy to a Developer sandbox or scratch org","<code>sf project deploy start</code>"],
       ["The proofreading machine","CI pipeline: validate the deployment and run tests","<code>sf project deploy validate</code>"],["The flight recorder","Debug logs and the Apex Replay Debugger","Setup → Debug Logs, VS Code"]]},
 fl:[{h:"Source-driven development, from laptop to production",
  cap:"You build in VS Code and sync with a personal sandbox or scratch org, commit to Git, and let a pull request trigger a pipeline that validates and tests the change before it moves through UAT to production.",
  d:{w:760,h:300,
   n:{vs:[16,110,170,64,"VS Code project","source + Git","a"],dev:[270,20,180,56,"Developer sandbox","or scratch org","2"],git:[270,200,180,56,"Git repository","a branch per change","2"],
      ci:[520,200,220,56,"CI pipeline","validate + run tests","2"],uat:[520,110,220,56,"UAT / Full sandbox","testers sign off","2"],prod:[520,20,220,56,"Production","quick deploy","g"]},
   e:[["vs","dev","sync","2"],["vs","git","commit"],["git","ci","PR"],["ci","uat","deploy"],["uat","prod","release","g"]]}}],
 gap:{h:"Editing in production with no version history",
  p:"In many orgs the \"process\" is the Developer Console pointed at production plus the occasional change set. Nobody knows who changed what, a missed dependency fails a Friday deploy, and the hot-fix is pasted straight into production \"just this once\". Interviewers probe this on purpose.",
  badLab:"Anti-pattern: a week in a no-Git org",
  bad:`Monday   edit a trigger in the Developer Console... in production  ✗
Tuesday  "who changed the discount logic?"  nobody knows          ✗
Thursday build a change set by clicking 40 components
Friday   deploy fails: a field was missing from the change set    ✗
         paste the fix straight into production "just this once"  ✗`,lang:"text",
  goodLab:"Best practice: Git + CLI, validate before you release",
  good:`# once: connect your org and give it an alias
sf org login web --alias lab --set-default

# every change
git switch -c feature/seat-check                  # a branch per change
sf project retrieve start --metadata ApexClass:CourseStats
#   ...edit in VS Code...
sf project deploy start --source-dir force-app --target-org lab
sf apex run test --class-names CourseStatsTest --result-format human
git add -A && git commit -m "Check seats before enrolling"
git push -u origin feature/seat-check             # open a pull request

# release: validate against production now, deploy in seconds later
sf project deploy validate --source-dir force-app --target-org prod --test-level RunLocalTests
sf project deploy quick --job-id <id-from-validate> --target-org prod`,glang:"bash",
  after:"production is the shop window, never the workbench. Every change lives in Git, reaches a sandbox first, and is validated with tests before it touches production."},
 ex:{h:"Set up your machine and ship your first class",
  p:"<b>Goal:</b> by the end you can retrieve metadata, write a class, deploy it, run its tests, read its debug log, and step through it with breakpoints, all from VS Code.",
  steps:[
   ["Install the tools.","<a href='https://code.visualstudio.com/' target='_blank' rel='noopener'>VS Code</a>, the <a href='https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode' target='_blank' rel='noopener'>Salesforce Extension Pack</a>, the <a href='https://developer.salesforce.com/tools/salesforcecli' target='_blank' rel='noopener'>Salesforce CLI</a>, <a href='https://git-scm.com/downloads' target='_blank' rel='noopener'>Git</a>, and a Java JDK (the Apex language server needs one). Check: <code>sf --version</code> and <code>git --version</code>."],
   ["Create a project and connect your org.","",`sf project generate --name enrollment-app
cd enrollment-app
code .                                   # opens the project in VS Code
sf org login web --alias lab --set-default
sf org open                              # opens your org in the browser`,"bash"],
   ["Pull down what you built in Chapters 2–4.","Generate a manifest (package.xml) listing your org's metadata, then retrieve it into <code>force-app/</code>:",`sf project generate manifest --from-org lab --name allMetadata
sf project retrieve start --manifest allMetadata.xml`,"bash"],
   ["Write, deploy and run.","Command Palette (Cmd/Ctrl+Shift+P) → <i>SFDX: Create Apex Class</i> → <code>CourseStats</code> (you'll fill it in Chapter 9). Save, then right-click → <i>SFDX: Deploy This Source to Org</i>. Run Apex from a file with <code>sf apex run --file scripts/apex/hello.apex</code>."],
   ["Turn on debug logs.","Setup → Debug Logs → New trace flag for your user, debug level with Apex Code = FINEST. Or stream logs live in a terminal:",`sf apex tail log --color`,"bash"],
   ["Step through code with the Replay Debugger.","Command Palette → <i>SFDX: Turn On Apex Debug Log for Replay Debugger</i> → run your code → <i>SFDX: Get Apex Debug Logs</i> → set breakpoints in the class → right-click the log → <i>SFDX: Launch Apex Replay Debugger with Current File</i>. You can inspect variables at each line, after the fact."],
   ["Put it under version control.","The project already has a <code>.gitignore</code>.",`git init
git add -A
git commit -m "Enrollment app: first retrieve"
# create an empty repo on GitHub, then:
git remote add origin https://github.com/<you>/enrollment-app.git
git push -u origin main`,"bash"],
   ["Know where to look when something breaks.","<table class='map'><thead><tr><th>Symptom</th><th>Look here</th></tr></thead><tbody><tr><td>Apex error or wrong value</td><td>Debug log, Replay Debugger</td></tr><tr><td>Only one user sees the error</td><td>Trace flag on that user, then reproduce</td></tr><tr><td>Flow failed</td><td>Flow error email; Debug in Flow Builder</td></tr><tr><td>LWC shows nothing</td><td>Browser DevTools console; enable debug mode for your user</td></tr><tr><td>Async job failed</td><td>Setup → Apex Jobs, or the AsyncApexJob object</td></tr><tr><td>\"Who changed this setting?\"</td><td>Setup Audit Trail</td></tr></tbody></table>"]]},
 radar:[
  ["Scratch orgs and Dev Hub","Short-lived orgs built from a definition file, perfect for feature branches and CI. Enable Dev Hub in a production or Developer Edition org."],
  ["Unlocked packages","Group metadata into versioned, installable packages: the modern way to structure big orgs."],
  ["DevOps Center","Salesforce's free, click-based pipeline on top of Git, for teams that don't live in the terminal."],
  ["Salesforce Code Analyzer","Static analysis for Apex, LWC and Flow (PMD, ESLint and more) from the CLI or VS Code. Many CI pipelines fail a build on its findings."],
  ["JWT auth for CI","Pipelines log in without a browser using the OAuth JWT bearer flow and a certificate (Chapter 16)."],
  ["AI assistants in VS Code","Salesforce ships an AI coding assistant for Apex and LWC in VS Code; treat its output like a junior's pull request and review it."]],
 iq:[["Change sets vs the Salesforce CLI with Git?","Change sets are clicked together per deployment, have no history and only move between connected orgs. CLI plus Git gives version history, code review, repeatable scripted deployments and CI."],
     ["Sandbox vs scratch org?","A sandbox is a copy of production's metadata (and data for Partial and Full), refreshed on a schedule. A scratch org is empty, built from source in minutes, and expires within 30 days; ideal for feature work and automated tests."],
     ["What does it take to deploy Apex to production?","All tests that run must pass, at least 75% of your Apex code must be covered overall, and every trigger needs some coverage. Validation runs the same checks without committing the deployment."],
     ["How do you debug a production issue you can't reproduce?","Set a trace flag on the affected user, have them reproduce it, then read the debug log, or download it and replay it in VS Code with breakpoints, without changing any code."],
     ["What's a package.xml?","A manifest listing metadata types and members to retrieve or deploy."]],
 quiz:[
  {id:"c8q1",kind:"Platform Developer style",scen:"Which statement about deploying Apex to production is true?",
   opts:["Tests are optional if the code was already tested in a sandbox","At least 75% of Apex code must be covered by tests, the tests that run must pass, and every trigger needs some coverage","Only triggers need test coverage","Coverage is never checked in production deployments"],ans:1,
   why:["<b>B is right.</b> Production deployments of Apex require passing tests, 75% overall coverage, and at least some coverage for every trigger.","Sandbox testing doesn't count (<b>A</b>), classes need coverage too (<b>C</b>), and coverage is always enforced in production (<b>D</b>)."]},
  {id:"c8q2",kind:"Platform Developer style",scen:"A user reports an error that happens only for her, only in production. You can't change code there. What's the best first step?",
   opts:["Set a trace flag for her user, ask her to reproduce the error, and read the debug log","Add System.debug statements to the class in production","Refresh a Full sandbox and hope it reproduces","Deactivate the trigger until it's fixed"],ans:0,
   why:["<b>A is right.</b> A trace flag on her user captures exactly what ran for her: queries, DML, limits and the exception, with no code changes. You can then replay the log in VS Code.","<b>B</b> isn't possible (no editing Apex in production) and is bad practice. <b>C</b> may not reproduce user-specific causes such as permissions. <b>D</b> breaks the business logic for everyone."]}],
 res:[["trail","Trailhead: App Development with Salesforce DX",TH+"modules/sfdx_app_dev"],["trail","Trailhead: Git and GitHub Basics",TH+"modules/git-and-git-hub-basics"],
      ["trail","Trailhead: Find and Fix Bugs with Apex Replay Debugger",TH+"modules/find-and-fix-bugs-with-apex-replay-debugger"],["trail","Trailhead: DevOps Center Quick Look",TH+"modules/devops-center-quick-look"],
      ["doc","Salesforce CLI","https://developer.salesforce.com/tools/salesforcecli"]]
});

/* ---------- Chapter 9 · Apex & SOQL ---------- */
CH.push({n:9,ph:"dev",part:"B",week:10,task:"w7-c9",mins:90,exams:"PD",short:"Apex & SOQL",
 title:"Apex and SOQL fundamentals",
 blurb:"Types, collections, SOQL and SOSL, DML vs Database methods, classes, and the Map pattern.",
 lede:"Apex is Java-like, but it lives inside a database and a multitenant runtime, so a few habits matter more than in other languages: query once, think in collections, and let a Map do the matching. This chapter pairs with the first two hours of the Developer Masterclass.",
 watch:[["d","0:00","2:01:19"],["v","kw6SFQWQ11Q","SOQL crash course in one hour","SFDCFacts Academy",58]],
 an:{h:"A librarian with three kinds of boxes",
  p:["A librarian answers questions all day. To answer \"which books are overdue?\" she doesn't walk the shelves once per book; she runs one search of the catalogue (<b>SOQL</b>) and gets a pile back. For \"anything mentioning Agatha Christie, in any section\", she does a full-text search across the whole library (<b>SOSL</b>).",
     "She keeps three kinds of boxes. A <b>List</b> is a numbered stack (duplicates allowed, order kept). A <b>Set</b> is a bag of unique tickets (no duplicates). A <b>Map</b> is a card index: look up a call number, get the book instantly. Writing changes back to the catalogue is <b>DML</b>."],
  cols:["In the library","In Apex","Example"],
  map:[["A numbered stack","<code>List&lt;T&gt;</code>","<code>List&lt;Contact&gt; cs = [SELECT …];</code>"],["A bag of unique tickets","<code>Set&lt;T&gt;</code>","Collecting parent Ids before a query"],
       ["The card index","<code>Map&lt;K, V&gt;</code>","<code>new Map&lt;Id, Account&gt;([SELECT …])</code>"],["Searching the catalogue for one kind of item","SOQL","<code>SELECT Name FROM Account WHERE …</code>"],
       ["Full-text search across sections","SOSL","<code>FIND 'acme*' RETURNING Account, Contact</code>"],["Writing back to the catalogue","DML / <code>Database</code> methods","<code>insert</code>, <code>Database.update(rows, false)</code>"]]},
 fl:[{h:"The pattern behind every bulk-safe piece of Apex",
  cap:"Collect the keys you need into a Set, run one query into a Map, loop in memory using the Map for instant lookups, collect changes in a List, then do one DML. The cost stays the same whether 1 or 200 records arrive.",
  d:{w:760,h:170,
   n:{a:[4,50,112,64,"200 records","Trigger.new","2"],b:[132,50,112,64,"Set<Id>","collect keys","2"],c:[260,50,112,64,"One SOQL","WHERE Id IN :ids","a"],
      dd:[388,50,112,64,"Map","Id → record","2"],e:[516,50,112,64,"Loop","fill a List","2"],f:[644,50,112,64,"One DML","update list","a"]},
   e:[["a","b"],["b","c"],["c","dd"],["dd","e"],["e","f"]],
   t:[[60,142,"any size"],[316,142,"1 of 100 queries"],[572,142,"no queries in here"],[700,142,"1 of 150 DML"]]}},
  {h:"SOQL relationship queries in both directions",
   cap:"From child to parent, walk up the lookup with dot notation. From parent to children, add a subquery on the child relationship name (plural for standard objects, ending in __r for custom ones).",
   d:{w:760,h:260,
    n:{acc:[290,20,180,52,"Account","parent","a"],con:[100,150,180,52,"Contact","child","2"],opp:[460,150,180,52,"Opportunity","child","2"]},
    e:[["con","acc","child → parent: Account.Name","","t","l"],["acc","opp","parent → child: subquery","d","r","t"]],
    t:[[190,232,"SELECT Name, Account.Name FROM Contact","dg-ts"],[560,232,"SELECT Name, (SELECT Name FROM Opportunities) FROM Account","dg-ts"]]}}],
 gap:{h:"Matching records with a loop inside a loop",
  p:"Code that compares every item in one list against every item in another works with test data and then hits the CPU time limit in production. Two years of copying from existing code makes this the most common performance bug in Apex.",
  badLab:"Anti-pattern: nested loops",
  bad:`// Give each Contact its Account's billing city
List<Account> accts = [SELECT Id, BillingCity FROM Account];  // ✗ every account
for (Contact c : contacts) {               // 200 contacts
  for (Account a : accts) {                // × 50,000 accounts
    if (a.Id == c.AccountId) {             // = 10 million comparisons
      c.MailingCity = a.BillingCity;       //   → Apex CPU time limit
    }
  }
}`,
  goodLab:"Best practice: Set → query → Map",
  good:`// 1) collect only the keys you need
Set<Id> accountIds = new Set<Id>();
for (Contact c : contacts) {
  if (c.AccountId != null) accountIds.add(c.AccountId);
}
// 2) one query, straight into a Map
Map<Id, Account> byId = new Map<Id, Account>(
  [SELECT Id, BillingCity FROM Account WHERE Id IN :accountIds]);
// 3) one pass with instant lookups
for (Contact c : contacts) {
  Account a = byId.get(c.AccountId);
  if (a != null) c.MailingCity = a.BillingCity;
}`,lang:"apex",
  after:"the moment you write a loop inside a loop to match records, build a Map keyed by the field you're matching on."},
 ex:{h:"Write a CourseStats class",
  p:"<b>Business case:</b> the Course page and a nightly job both need \"seats taken per course\" for many courses at once. Build a reusable, bulk-safe service and try every core feature on the way.",
  steps:[
   ["Warm up with types and collections.","Run this in Execute Anonymous and read each debug line:",`List<String> names = new List<String>{'Asha', 'Vikram', 'Asha'};
Set<String> unique = new Set<String>(names);          // {Asha, Vikram}
Map<String, Integer> lengths = new Map<String, Integer>();
for (String n : unique) lengths.put(n, n.length());
System.debug(names.size() + ' ' + unique.size() + ' ' + lengths);   // 3 2 {Asha=4, Vikram=6}

Decimal fee = 1999.99;          // money → Decimal, never Double
Date starts = Date.today().addDays(14);
String nickname;                // never assigned → null
System.debug(nickname?.toUpperCase());   // safe navigation: prints null, no exception`],
   ["Query with relationships and aggregates.","",`// child → parent and a filter on the parent
List<Enrollment__c> rows = [SELECT Name, Student__r.Name, Course__r.Name
                            FROM Enrollment__c
                            WHERE Course__r.Start_Date__c = NEXT_N_DAYS:30];
// group and count in the database, not in a loop
for (AggregateResult ar : [SELECT Status__c status, COUNT(Id) n
                           FROM Enrollment__c GROUP BY Status__c]) {
  System.debug(ar.get('status') + ': ' + ar.get('n'));
}`],
   ["Compare all-or-nothing DML with partial success.","",`List<Student__c> batch = new List<Student__c>{
  new Student__c(Name = 'Valid student'),
  new Student__c()                     // missing the required Name → fails
};
Database.SaveResult[] results = Database.insert(batch, false);   // partial success
for (Integer i = 0; i < results.size(); i++) {
  if (!results[i].isSuccess()) {
    System.debug('Row ' + i + ': ' + results[i].getErrors()[0].getMessage());
  }
}
// "insert batch;" would throw a DmlException and save NOTHING`],
   ["Write the service class.","In VS Code create <code>CourseStats.cls</code>:",`public with sharing class CourseStats {

  /** Seats taken per course, counted with ONE aggregate query. */
  public static Map<Id, Integer> enrolledCounts(Set<Id> courseIds) {
    Map<Id, Integer> counts = new Map<Id, Integer>();
    if (courseIds == null || courseIds.isEmpty()) return counts;
    for (Id cid : courseIds) counts.put(cid, 0);           // courses with no rows → 0
    for (AggregateResult ar : [
        SELECT Course__c courseId, COUNT(Id) total
        FROM Enrollment__c
        WHERE Course__c IN :courseIds AND Status__c != 'Cancelled'
        WITH USER_MODE
        GROUP BY Course__c]) {
      counts.put((Id) ar.get('courseId'), (Integer) ar.get('total'));
    }
    return counts;
  }

  /** Find students by any field with SOSL (one search, several objects possible). */
  public static List<Student__c> search(String term) {
    List<List<SObject>> found = [FIND :term IN ALL FIELDS
                                 RETURNING Student__c(Id, Name, Email__c)];
    return (List<Student__c>) found[0];
  }
}`],
   ["Handle errors deliberately.","",`try {
  insert new Enrollment__c();          // missing both master-detail fields
} catch (DmlException e) {
  System.debug(e.getDmlType(0) + ': ' + e.getDmlMessage(0));
}`],
   ["Run it.","Deploy, then in Execute Anonymous:",`Set<Id> ids = new Map<Id, Course__c>([SELECT Id FROM Course__c]).keySet();
System.debug(CourseStats.enrolledCounts(ids));
System.debug(CourseStats.search('Asha'));`]]},
 radar:[
  ["SOQL injection","Never concatenate user input into dynamic SOQL. Use bind variables, or <code>Database.queryWithBinds(query, bindMap, AccessLevel.USER_MODE)</code>."],
  ["The Assert class","<code>Assert.areEqual</code>, <code>Assert.isTrue</code> and friends read better than the older <code>System.assertEquals</code>, and you'll use them in Chapter 12."],
  ["Service, selector and domain layers","Larger codebases split Apex into layers (queries in selectors, rules in domain classes, orchestration in services); fflib is the well-known framework."],
  ["Custom exceptions","<code>public class SeatException extends Exception {}</code> lets you throw and catch errors that mean something in your domain."],
  ["Interfaces and virtual classes","How frameworks plug in behaviour (Queueable, Batchable and Schedulable are interfaces you implement)."],
  ["Apex Recipes","Salesforce's official sample repo shows idiomatic modern Apex for almost every topic in this part."]],
 iq:[["List vs Set vs Map?","List: ordered, index-based, allows duplicates. Set: unordered, unique values, great for collecting Ids. Map: key → value lookups in constant time; can be built straight from a SOQL query keyed by Id."],
     ["SOQL vs SOSL?","SOQL retrieves records from one object (plus related objects) with precise filters. SOSL does a text search across many objects and fields at once and returns a list of lists."],
     ["insert vs Database.insert(records, false)?","insert is all-or-nothing and throws a DmlException on any failure. Database.insert with allOrNone = false saves the valid rows and returns a SaveResult per row describing failures."],
     ["What does static mean in Apex?","A static member belongs to the class, not an instance. Static variables last for the whole transaction, which is why they're used for recursion guards and caching."],
     ["How do you prevent SOQL injection?","Use static SOQL with bind variables; for dynamic SOQL use Database.queryWithBinds or escape input with String.escapeSingleQuotes, and never concatenate raw user input."]],
 quiz:[
  {id:"c9q1",kind:"Platform Developer style",scen:"What does this code print? Set<String> s = new Set<String>{'a', 'A', 'a'}; System.debug(s.size());",
   opts:["1","2","3","It doesn't compile"],ans:1,
   why:["<b>B is right.</b> A Set removes duplicates, and String comparison in a Set is case-sensitive: 'a' and 'A' are different values, while the second 'a' is a duplicate. So the set holds 2 values.","Remember the contrast: a Set&lt;Id&gt; treats 15- and 18-character versions of the same Id as equal, but Strings are case-sensitive."]},
  {id:"c9q2",kind:"Platform Developer style",scen:"A developer inserts 50 records with Database.insert(records, false). Three of them fail a validation rule. What happens?",
   opts:["All 50 are rolled back and a DmlException is thrown","The 47 valid records are saved and the SaveResult array describes the 3 failures","Only the first record is saved","The 3 failing records are saved without the invalid fields"],ans:1,
   why:["<b>B is right.</b> With allOrNone set to false, Salesforce saves the rows that succeed and returns a SaveResult for every row so you can log or retry the failures.","<b>A</b> describes plain <code>insert records;</code>. <b>C</b> and <b>D</b> never happen."]}],
 res:[["trail","Trailhead: Apex Basics & Database",TH+"modules/apex_database"],["trail","Trail: Developer Beginner",TH+"trails/force_com_dev_beginner"],
      ["read","Apex Recipes (official sample code)","https://github.com/trailheadapps/apex-recipes"],["doc","SOQL and SOSL Reference",DOC+"soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm"],
      ["watch","Salesforce Developer Course for Beginners (100+ lessons)",YT+"_oUFegBjxaU","Salesforce Makes Sense · when a concept won't click"]]
});

/* ---------- Chapter 10 · Triggers & order of execution ---------- */
CH.push({n:10,ph:"dev",part:"B",week:11,task:"w8-c10",mins:90,exams:"PD",short:"Triggers",
 title:"Triggers and the order of execution",
 blurb:"Before vs after, context variables, one trigger per object, recursion, and the save order.",
 lede:"\"Walk me through what happens when a user clicks Save\" is asked in almost every Salesforce developer interview. Once you can draw the save order from memory, triggers stop being mysterious: you'll know exactly when your code runs, what it can change, and what runs after it.",
 watch:[["d","2:01:19","4:29:23"],["v","ZJjuaBa_UaY","Order of Execution, explained","Salesforce Makes Sense"],["v","sa5RiJC3ySg","Apex Triggers, explained","Salesforce Makes Sense"],["v","ebbj8RG5_bk","The complete guide to Apex triggers (deeper dive)","Coding With The Force",130]],
 an:{h:"An airport check-in line",
  p:["Saving a record is like checking in for a flight. Stations run in a fixed order: ID check (system validation), a desk where staff can still fix your booking (<b>before</b> triggers and before-save flows), the security scanner that can turn you away (validation rules), then you're <i>in the system</i> with a seat number (saved, with an Id, but not yet flown).",
     "After that, other teams act on your booking: baggage, catering, loyalty points (<b>after</b> triggers and after-save flows). Only when the plane takes off is everything final (<b>commit</b>); if anything fails before that, the whole check-in is undone (rollback)."],
  cols:["At the airport","In the save order","What you can do there"],
  map:[["Booking desk","Before triggers (and before-save flows)","Change fields on Trigger.new; no DML needed"],["Security scanner","Validation rules","Block the save with an error"],
       ["Seat assigned","Saved to the database (not committed)","The record now has an Id"],["Baggage, catering, loyalty","After triggers, after-save flows","Work on other records; Trigger.new is read-only"],
       ["Take-off","Commit","Changes become permanent; emails and async jobs are released"],["Missed connection","Exception before commit","Everything in the transaction rolls back"]]},
 fl:[{h:"What happens when a user clicks Save",
  cap:"Read down the left column, then down the right. Simplified from the official order of execution; workflow rules are legacy (end of support Dec 31, 2025) but still listed because older orgs run them. Roll-up summaries make the parent record run its own save order.",
  d:{w:760,h:510,
   n:{s1:[20,16,330,48,"1 · Load the record, apply new values","","2"],s2:[20,78,330,48,"2 · System validation","required fields, formats, lengths","2"],
      s3:[20,140,330,48,"3 · Before-save flows","fast field updates","2"],s4:[20,202,330,48,"4 · Before triggers","change Trigger.new here","a"],
      s5:[20,264,330,48,"5 · Validation rules","+ system validation again","b"],s6:[20,326,330,48,"6 · Duplicate rules","","2"],
      s7:[20,388,330,48,"7 · Save to the database","has an Id, not committed yet","2"],s8:[20,450,330,48,"8 · After triggers","related records; Trigger.new read-only","a"],
      r1:[410,16,330,48,"9 · Assignment + auto-response rules","","2"],r2:[410,78,330,48,"10 · Workflow rules (legacy)","field updates re-run update triggers once","2"],
      r3:[410,140,330,48,"11 · Escalation rules","","2"],r4:[410,202,330,48,"12 · After-save flows","actions and related records","2"],
      r5:[410,264,330,48,"13 · Entitlement rules","","2"],r6:[410,326,330,48,"14 · Roll-up summaries","parent recalculates: runs its own save","2"],
      r7:[410,388,330,48,"15 · Criteria-based sharing","","2"],r8:[410,450,330,48,"16 · Commit, then post-commit","emails, async jobs, events","g"]},
   e:[["s1","s2"],["s2","s3"],["s3","s4"],["s4","s5"],["s5","s6"],["s6","s7"],["s7","s8"],["s8","r1","","","r","l",[[380,474],[380,40]]],["r1","r2"],["r2","r3"],["r3","r4"],["r4","r5"],["r5","r6"],["r6","r7"],["r7","r8"]]}},
  {h:"One trigger, one handler, small methods",
   cap:"The trigger only delegates. The handler switches on the operation type and calls small, testable methods. A static Set of processed Ids stops the same record being handled twice when other automation re-saves it.",
   d:{w:760,h:260,
    n:{t:[16,96,170,64,"EnrollmentTrigger","one line: delegate","2"],h:[236,96,200,64,"EnrollmentTriggerHandler","switch on operationType","a"],
       m1:[496,16,250,48,"setDefaults()","BEFORE_INSERT","2"],m2:[496,76,250,48,"blockDuplicates()","BEFORE_INSERT","2"],m3:[496,136,250,48,"issueCertificates()","AFTER_UPDATE","2"],
       g:[236,196,200,48,"Recursion guard","static Set<Id> processed","b"]},
    e:[["t","h"],["h","m1","","","r","l"],["h","m2","","","r","l"],["h","m3","","","r","l"],["h","g","checks","d"]]}}],
 gap:{h:"Logic in the trigger body and a static Boolean \"guard\"",
  p:"Two classic habits: putting the logic straight in the trigger, and stopping recursion with <code>static Boolean alreadyRan</code>. Because large saves arrive in chunks of 200 within one transaction, the Boolean silently skips every record after the first chunk. And checking a field's <i>value</i> instead of whether it <i>changed</i> fires the logic on every edit.",
  badLab:"Anti-pattern",
  bad:`trigger EnrollmentTrigger on Enrollment__c (after update) {
  if (EnrollmentHelper.alreadyRan) return;   // ✗ static Boolean:
  EnrollmentHelper.alreadyRan = true;        //   records 201+ are skipped
  for (Enrollment__c e : Trigger.new) {
    if (e.Status__c == 'Completed') {        // ✗ fires on EVERY edit
      insert new Certificate__c(Enrollment__c = e.Id);   // ✗ DML in a loop
    }
  }
}`,
  goodLab:"Best practice",
  good:`trigger EnrollmentTrigger on Enrollment__c (before insert, after update) {
  EnrollmentTriggerHandler.run();            // one trigger, no logic
}

public with sharing class EnrollmentTriggerHandler {
  @TestVisible static Set<Id> certified = new Set<Id>();  // per-record guard

  public static void run() {
    switch on Trigger.operationType {
      when BEFORE_INSERT { setDefaults((List<Enrollment__c>) Trigger.new); }
      when AFTER_UPDATE  { issueCertificates((List<Enrollment__c>) Trigger.new,
                               (Map<Id, Enrollment__c>) Trigger.oldMap); }
    }
  }
  static void setDefaults(List<Enrollment__c> rows) {
    for (Enrollment__c e : rows) if (e.Status__c == null) e.Status__c = 'Enrolled';
  }
  static void issueCertificates(List<Enrollment__c> rows, Map<Id, Enrollment__c> old) {
    List<Certificate__c> certs = new List<Certificate__c>();
    for (Enrollment__c e : rows) {
      Boolean justCompleted = e.Status__c == 'Completed'
                           && old.get(e.Id).Status__c != 'Completed';   // changed?
      if (justCompleted && certified.add(e.Id)) {   // add() is false if already seen
        certs.add(new Certificate__c(Enrollment__c = e.Id));
      }
    }
    insert certs;                                    // one DML
  }
}`,lang:"apex",
  after:"one trigger per object, no logic in it; compare <code>Trigger.oldMap</code> to detect real changes; guard recursion per record with a static Set&lt;Id&gt;, never with a single Boolean."},
 ex:{h:"Block duplicate enrollments and issue certificates",
  p:"<b>Business case:</b> a student must never be enrolled twice in the same course, even when 200 enrollments arrive in one Data Loader batch, and completing a course creates a certificate exactly once.",
  steps:[
   ["Know what each context gives you.","Memorise this table; exam questions test it directly:<div class='tablewrap'><table class='map ttable'><thead><tr><th>Event</th><th>Trigger.new</th><th>Trigger.old</th><th>newMap</th><th>oldMap</th></tr></thead><tbody><tr><td>before insert</td><td class='yes'>editable</td><td class='no'>–</td><td class='no'>–</td><td class='no'>–</td></tr><tr><td>after insert</td><td>read-only</td><td class='no'>–</td><td class='yes'>yes</td><td class='no'>–</td></tr><tr><td>before update</td><td class='yes'>editable</td><td class='yes'>yes</td><td class='yes'>yes</td><td class='yes'>yes</td></tr><tr><td>after update</td><td>read-only</td><td class='yes'>yes</td><td class='yes'>yes</td><td class='yes'>yes</td></tr><tr><td>before / after delete</td><td class='no'>–</td><td class='yes'>yes</td><td class='no'>–</td><td class='yes'>yes</td></tr><tr><td>after undelete</td><td>read-only</td><td class='no'>–</td><td class='yes'>yes</td><td class='no'>–</td></tr></tbody></table></div>"],
   ["Write the trigger.","",`trigger EnrollmentTrigger on Enrollment__c (before insert, after update) {
  EnrollmentTriggerHandler.run();
}`],
   ["Add the duplicate check to the handler.","Called from the BEFORE_INSERT branch. One query for the whole batch; the same Set also catches duplicates <i>inside</i> the batch:",`static void blockDuplicates(List<Enrollment__c> rows) {
  Set<Id> studentIds = new Set<Id>();
  for (Enrollment__c e : rows) studentIds.add(e.Student__c);

  Set<String> taken = new Set<String>();          // "studentId|courseId" pairs
  for (Enrollment__c e : [SELECT Student__c, Course__c FROM Enrollment__c
                          WHERE Student__c IN :studentIds
                          AND Status__c != 'Cancelled']) {
    taken.add(e.Student__c + '|' + e.Course__c);
  }
  for (Enrollment__c e : rows) {
    if (!taken.add(e.Student__c + '|' + e.Course__c)) {   // false = already there
      e.addError('This student is already enrolled in this course.');
    }
  }
}`],
   ["Wire it into the switch.","",`when BEFORE_INSERT {
  List<Enrollment__c> rows = (List<Enrollment__c>) Trigger.new;
  setDefaults(rows);
  blockDuplicates(rows);
}`],
   ["Try it in bulk.","Load a CSV of 200 enrollments with two duplicate pairs through Data Loader. Expect 198 successes and 2 rows in <code>error.csv</code> with your message: <code>addError</code> fails only those rows when the caller allows partial success."],
   ["Complete an enrollment twice.","Set Status to Completed, save, edit another field, save again. Exactly one certificate exists, because the handler checks the <i>change</i> via oldMap and the per-record guard."]]},
 radar:[
  ["Trigger frameworks","Teams standardise on a framework (fflib, Kevin O'Hara's, TDTM in nonprofits) so every trigger looks the same. Learn one and you can read the others."],
  ["Bypass switches","A Custom Metadata or Custom Permission check at the top of the handler lets admins turn a trigger off during data migrations without a deployment."],
  ["Field-level addError","<code>e.Status__c.addError('…')</code> shows the message next to the field instead of at the top of the page."],
  ["Other trigger types","Change-event triggers (Change Data Capture) and platform-event triggers run asynchronously after commit (Chapter 18)."],
  ["Multiple triggers per object","Their order isn't guaranteed, which is the main reason for the one-trigger rule. Record-triggered flows have a Trigger Order field; triggers don't."],
  ["Flow vs trigger","Same-record field updates → before-save flow. Complex logic, heavy volumes, or reusable services → Apex. The Architects decision guide covers the grey areas."]],
 iq:[["Walk me through the order of execution.","System validation, before-save flows, before triggers, validation rules and duplicate rules, save (not committed), after triggers, assignment and auto-response rules, workflow (legacy), escalation rules, after-save flows, entitlement rules, roll-up summaries (parent runs its own save), criteria-based sharing, commit, then post-commit work like emails and async jobs."],
     ["Before or after trigger, when?","Before: validate or change fields on the records being saved (no DML needed). After: work that needs the record Id or touches other records."],
     ["Why one trigger per object?","Multiple triggers on the same object and event run in no guaranteed order, making behaviour unpredictable. One trigger delegating to a handler keeps order explicit and testable."],
     ["How do you prevent recursion, and why not a static Boolean?","Track processed record Ids in a static Set and skip Ids already handled. A single Boolean also skips legitimate records, for example the second chunk of 200 in a large save."],
     ["Can you make a callout from a trigger?","Not synchronously. Enqueue a Queueable that implements Database.AllowsCallouts (or a future method with callout=true) from the trigger (Chapter 13)."]],
 quiz:[
  {id:"c10q1",kind:"Platform Developer style",scen:"A developer needs to set a field on the Enrollment records being inserted, without an extra DML statement. Where should the logic go?",
   opts:["In an after insert trigger","In a before insert trigger","In an after-save flow with an Update Records element","In a Queueable started from the trigger"],ans:1,
   why:["<b>B is right.</b> In before triggers, Trigger.new is editable and changes are saved with the record, so no DML is needed.","<b>A</b>: in after triggers Trigger.new is read-only; you'd need another update. <b>C</b> also costs an extra save. <b>D</b> runs later in a separate transaction."]},
  {id:"c10q2",kind:"Platform Developer style",scen:"In an after update trigger a developer writes Trigger.new[0].Status__c = 'Closed';. What happens at runtime?",
   opts:["The change is saved automatically","A System.FinalException is thrown because the record is read-only","The change is saved when the transaction commits","It runs, but the change is silently ignored"],ans:1,
   why:["<b>B is right.</b> In after triggers the records in Trigger.new are read-only; assigning a field throws System.FinalException: Record is read-only.","To change the same records after save, query them and update copies (watching for recursion), or move the logic to a before trigger."]}],
 res:[["trail","Trailhead: Apex Triggers",TH+"modules/apex_triggers"],["doc","Triggers and Order of Execution",DOC+"apexcode.meta/apexcode/apex_triggers_order_of_execution.htm","Print it"],
      ["read","Apex trigger best practices","https://www.apexhours.com/apex-trigger-best-practices/","Apex Hours"],["read","Flow Builder vs. Apex",BEN+"salesforce-flow-builder-vs-apex/","Salesforce Ben"],
      ["watch","Order of Execution with interview questions",YT+"r0Jk5E1ET_0","Force Fellow · final revision"]]
});

/* ---------- Chapter 11 · Bulkification & governor limits ---------- */
CH.push({n:11,ph:"dev",part:"B",week:12,task:"w8-c11",mins:60,exams:"PD",short:"Bulkification",
 title:"Bulkification and governor limits",
 blurb:"Why 200 records break naive code, the numbers to memorise, and how to prove your code is bulk-safe.",
 lede:"Every Apex interview has a bulkification question, and most production incidents in Salesforce orgs are a governor limit. The fix is always the same handful of habits; this chapter makes them automatic and shows you how to prove them in a test.",
 watch:[["v","w32LJ3K-mKI","Apex governor limits","Salesforce Makes Sense · Chapter 91"],["v","NjQdXoNriV0","Trigger context variables explained: bulk patterns","Jeet Singh · Developer Masterclass from 3:15:02 (rewatch)",63,11702]],
 an:{h:"A water meter on every shower",
  p:["Remember the apartment tower from Chapter 1: everyone shares one water tank, so each shower has a meter that cuts off at a fixed amount. A <b>transaction</b> is one shower. Every query, every database write, every millisecond of CPU uses up part of the allowance.",
     "If you fetch water one cup at a time (a query per record), you hit the limit fast. If you fill one big bucket (one query for all records) and carry it, you stay well under. <b>Bulkification</b> is simply carrying buckets instead of cups."],
  cols:["Resource","Synchronous","Asynchronous"],
  map:[["SOQL queries","100","200"],["Rows retrieved by SOQL","50,000","50,000"],["DML statements","150","150"],["Rows processed by DML","10,000","10,000"],
       ["CPU time","10,000 ms","60,000 ms"],["Heap size","6 MB","12 MB"],["Callouts (HTTP)","100, 120 s total","100, 120 s total"],["SOSL queries","20","20"]]},
 fl:[{h:"Cups vs buckets",
  cap:"Data Loader, integrations and imports send records in chunks of up to 200. A query or DML per record uses 200 of your 100 allowed queries; collecting keys first uses one.",
  d:{w:760,h:250,
   g:[[8,8,744,112,"NAIVE: A QUERY PER RECORD"],[8,128,744,114,"BULKIFIED: ONE QUERY FOR ALL"]],
   n:{b1:[24,42,130,56,"200 records","one transaction","2"],b2:[184,42,150,56,"for each record…","","2"],b3:[364,42,160,56,"SOQL + DML inside","× 200","r"],b4:[554,42,182,56,"Query #101","LimitException → rollback","r"],
      g1:[24,164,110,56,"200 records","","2"],g2:[154,164,130,56,"Set<Id>","collect keys","2"],g3:[304,164,130,56,"1 SOQL","→ Map","a"],g4:[454,164,130,56,"Loop","work in memory","2"],g5:[604,164,132,56,"1 DML","list of changes","g"]},
   e:[["b1","b2"],["b2","b3","","r"],["b3","b4","","r"],["g1","g2"],["g2","g3"],["g3","g4"],["g4","g5","","g"]]}},
  {h:"Everything in one save shares one meter",
   cap:"Flows, triggers, validation and the parent's roll-up save all run in the same transaction and draw from the same limits. Async jobs start a new transaction with their own, larger allowance.",
   d:{w:760,h:220,
    g:[[8,8,520,204,"ONE TRANSACTION · ONE SET OF LIMITS"]],
    n:{n1:[28,40,150,46,"Before-save flows","","2"],n2:[198,40,150,46,"Apex triggers","","2"],n3:[368,40,140,46,"After-save flows","","2"],
       n4:[28,108,150,46,"Validation rules","","2"],n5:[198,108,150,46,"Parent roll-up save","","2"],n6:[368,108,140,46,"Workflow (legacy)","","2"],
       q:[570,40,180,60,"Queueable / Batch","each run or chunk","a"],q2:[570,130,180,62,"Fresh async limits","200 SOQL · 60 s CPU","g"]},
    e:[["n3","q","enqueue","d"],["q","q2"]],
    t:[[268,186,"100 SOQL · 150 DML · 10 s CPU · 6 MB heap","dg-tl"]]}}],
 gap:{h:"A trigger that works for one record and fails for 200",
  p:"The code below passes every manual test, because a user saves one contact at a time. The first Data Loader import sends 200 and it fails with <i>Too many SOQL queries: 101</i>, rolling back the whole batch.",
  badLab:"Anti-pattern: a query and an update per contact",
  bad:`trigger ContactTrigger on Contact (after insert) {
  for (Contact c : Trigger.new) {
    Account a = [SELECT Id, (SELECT Id FROM Contacts)
                 FROM Account WHERE Id = :c.AccountId];  // ✗ 1 query per contact
    a.Contact_Count__c = a.Contacts.size();
    update a;                                             // ✗ 1 DML per contact
  }
}
// 1 contact: fine.  200 contacts: LimitException, nothing saves.`,
  goodLab:"Best practice: aggregate once, update once",
  good:`trigger ContactTrigger on Contact (after insert) {
  // (in real code this lives in a handler class: Chapter 10)
  Set<Id> accountIds = new Set<Id>();
  for (Contact c : Trigger.new) {
    if (c.AccountId != null) accountIds.add(c.AccountId);
  }
  if (accountIds.isEmpty()) return;

  List<Account> toUpdate = new List<Account>();
  for (AggregateResult ar : [SELECT AccountId acc, COUNT(Id) n FROM Contact
                             WHERE AccountId IN :accountIds GROUP BY AccountId]) {
    toUpdate.add(new Account(Id = (Id) ar.get('acc'),
                             Contact_Count__c = (Integer) ar.get('n')));
  }
  update toUpdate;   // 1 query + 1 DML for 1 or 200 contacts
}`,lang:"apex",
  after:"no SOQL, DML, or callouts inside loops, ever. Collect, query once, work in memory, write once."},
 ex:{h:"Prove your code is bulk-safe",
  p:"<b>Goal:</b> stop hoping your code scales and measure it. You'll write a test that inserts 200 records and asserts how many queries the trigger used.",
  steps:[
   ["Write a bulk test.","Limits reset at <code>Test.startTest()</code>, so <code>Limits.getQueries()</code> inside the block measures only your trigger:",`@isTest
private class ContactTriggerBulkTest {
  @isTest
  static void countsTwoHundredContactsInOneGo() {
    Account a = new Account(Name = 'Acme');
    insert a;
    List<Contact> cs = new List<Contact>();
    for (Integer i = 0; i < 200; i++) {
      cs.add(new Contact(LastName = 'C' + i, AccountId = a.Id));
    }
    Test.startTest();                          // fresh limits from here
    insert cs;
    Integer used = Limits.getQueries();        // queries used by the save
    Test.stopTest();

    Assert.isTrue(used <= 2, 'Expected a constant number of queries, got ' + used);
    Account after = [SELECT Contact_Count__c FROM Account WHERE Id = :a.Id];
    Assert.areEqual(200, after.Contact_Count__c.intValue());
  }
}`],
   ["Log limit usage while developing.","",`System.debug(LoggingLevel.INFO,
  'SOQL ' + Limits.getQueries() + '/' + Limits.getLimitQueries()
  + ' · DML rows ' + Limits.getDmlRows() + '/' + Limits.getLimitDmlRows()
  + ' · CPU ' + Limits.getCpuTime() + '/' + Limits.getLimitCpuTime() + ' ms');`],
   ["Read the limits summary in a debug log.","Every log ends with a <code>LIMIT_USAGE_FOR_NS</code> block listing usage per namespace. Look there first when a transaction is slow."],
   ["Keep queries selective.","On large objects, filter on indexed fields (Id, Name, OwnerId, CreatedDate, SystemModstamp, lookups, External IDs). Avoid leading wildcards (<code>LIKE '%son'</code>) and negative filters (<code>!=</code>) as your only filter. The Query Plan tool in the Developer Console shows whether an index is used."],
   ["Keep heap small for big reads.","A SOQL <i>for</i> loop hands you records 200 at a time instead of loading all of them:",`for (List<Enrollment__c> chunk : [SELECT Id, Status__c FROM Enrollment__c
                                  WHERE CreatedDate < LAST_N_DAYS:365]) {
  // process this chunk of up to 200 rows, then the next
}`],
   ["When it's simply too much work, go async.","Tens of thousands of rows, or slow callouts, belong in Batch or Queueable Apex with their larger limits (Chapter 13)."]]},
 radar:[
  ["Validation rules and bulk inserts","A validation rule that reads a roll-up (like Seats Left) sees the value from before the batch is saved, so a 200-row insert can over-book. Enforce capacity in a before trigger that counts the batch itself."],
  ["Selectivity and skinny tables","For objects with millions of rows, query performance depends on selective filters; Salesforce Support can add custom indexes and skinny tables."],
  ["CPU killers","Nested loops, describe calls inside loops, and building huge strings. Cache describe results in static variables."],
  ["Async call limits","At most 50 Queueable jobs enqueued and 50 future calls per transaction; plan fan-out with Batch instead."],
  ["Platform Cache","Store frequently read, rarely changed data (exchange rates, settings) in memory across transactions."],
  ["Managed package limits","Code from certified managed packages has its own allowance for some limits, which is why the debug log reports limits per namespace."]],
 iq:[["What does bulkification mean?","Writing code that handles many records per call with a constant number of queries and DML statements: collect keys, query once, process in memory, write once."],
     ["Why do people talk about 200 records?","Triggers receive records in chunks of up to 200 from Data Loader, APIs and imports. A query per record exceeds the 100-query limit in a single chunk."],
     ["Name five governor limits.","100 SOQL queries (200 async), 150 DML statements, 50,000 rows retrieved, 10,000 DML rows, 10 s CPU (60 s async), 6 MB heap (12 MB async), 100 callouts."],
     ["Which limits get bigger in async Apex?","SOQL queries (100 → 200), CPU time (10 s → 60 s) and heap (6 MB → 12 MB). DML statements and rows stay the same."],
     ["How do you find what consumed a limit?","Debug log limit summaries and the Execution Overview in the Developer Console, Limits methods in code, and a bulk test that asserts usage."]],
 quiz:[
  {id:"c11q1",kind:"Platform Developer style",scen:"A trigger runs a SOQL query inside a for loop over Trigger.new. Data Loader inserts 200 contacts in one batch. What happens?",
   opts:["The first 100 records save and the rest fail","System.LimitException: Too many SOQL queries: 101, and the whole batch of 200 is rolled back","Salesforce splits the batch automatically so it succeeds","Only a warning is written to the debug log"],ans:1,
   why:["<b>B is right.</b> The 101st query throws a LimitException, which can't be caught, and everything in that transaction rolls back, so none of the 200 records are saved.","Limits are hard stops, not warnings (<b>D</b>), and Salesforce doesn't retry with smaller chunks for you (<b>C</b>)."]},
  {id:"c11q2",kind:"Platform Developer style",scen:"Which governor limit is higher in asynchronous Apex than in synchronous Apex?",
   opts:["Total DML statements (150)","Total SOQL queries (100 in sync, 200 in async)","Callouts per transaction (100)","SOSL queries (20)"],ans:1,
   why:["<b>B is right.</b> Async Apex gets 200 SOQL queries, 60 seconds of CPU and 12 MB of heap.","DML statements, callouts and SOSL stay the same in both contexts."]}],
 res:[["doc","Apex governor limits (official table)",DOC+"salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm"],["doc","Apex Transactions and Governor Limits",DOC+"apexcode.meta/apexcode/apex_limits_intro.htm"],
      ["trail","Trail: Build Apex Coding Skills",TH+"trails/build-apex-coding-skills","Extra practice"]]
});

/* ---------- Chapter 12 · Testing & debugging ---------- */
CH.push({n:12,ph:"dev",part:"B",week:13,task:"w9-c12",mins:80,exams:"PD",short:"Testing & debugging",
 title:"Testing and debugging Apex",
 blurb:"Test anatomy, data factories, bulk/negative/permission tests, mocks, and reading debug logs.",
 lede:"Coverage gets code into production; assertions keep it working. Orgs with 90% coverage and no real assertions break every release. This chapter teaches tests that would actually catch a bug, plus the debugging tools to find one fast.",
 watch:[["v","zmO8TBMhb5M","The complete guide to Apex tests","Coding With The Force",105],["v","iWXvnylWuR8","Apex Replay Debugger: debug fast in VS Code","Coding With The Force",26]],
 an:{h:"Crash-test dummies",
  p:["Car makers don't test brakes by driving customers around. They build a test track, strap in a dummy, crash the car on purpose, then <b>inspect the dummy</b>. A test that only drives the car around the track (runs your code) without inspecting anything (no assertions) proves the car moves, not that it's safe.",
     "Good test programmes crash lots of cars at once (bulk), crash them in ways that <i>should</i> fail (negative tests), use dummies of different sizes (different users and permissions), and use a fake wall instead of a real building (mocks for outside systems)."],
  cols:["On the test track","In Apex","Why"],
  map:[["Building the track","<code>@testSetup</code> and a TestDataFactory","Tests create their own data; real org data is invisible by default"],["Starting the stopwatch","<code>Test.startTest()</code>","Fresh governor limits for the code under test"],
       ["Waiting for the dust to settle","<code>Test.stopTest()</code>","Queued async jobs run now"],["Inspecting the dummy","<code>Assert.areEqual(…)</code>","Without assertions a test proves nothing"],
       ["Dummies of different sizes","<code>System.runAs(user)</code>","Tests sharing and permissions as that user"],["A fake wall","<code>Test.setMock(HttpCalloutMock.class, …)</code>","Tests can't make real callouts"]]},
 fl:[{h:"Anatomy of a good test method",
  cap:"Shared data comes from @testSetup. Each test arranges its context (users, mocks), wraps the action in startTest and stopTest, then asserts outcomes. Cover bulk, negative and permission paths, not just the happy path.",
  d:{w:760,h:236,
   n:{s1:[4,60,112,64,"@testSetup","data for all tests","2"],s2:[132,60,112,64,"Arrange","runAs, setMock","2"],s3:[260,60,112,64,"startTest()","fresh limits","a"],
      s4:[388,60,112,64,"Act","call your code","2"],s5:[516,60,112,64,"stopTest()","async jobs finish","a"],s6:[644,60,112,64,"Assert","outcomes, errors","g"],
      mk:[132,168,112,48,"HttpCalloutMock","fake API","b"]},
   e:[["s1","s2"],["s2","s3"],["s3","s4"],["s4","s5"],["s5","s6","","g"],["mk","s2","setMock","d"]],
   t:[[682,150,"bulk · negative · as a user","dg-ts"]]}},
  {h:"Where to look when something breaks",
   cap:"Match the symptom to the tool. Debug logs answer most Apex questions; the rest have a specific home.",
   d:{w:760,h:340,
    n:{p1:[16,12,300,40,"Apex error or wrong value","","2"],t1:[420,12,324,40,"Debug log + Replay Debugger","","a"],
       p2:[16,66,300,40,"Error only for one user","","2"],t2:[420,66,324,40,"Trace flag on that user, reproduce","","a"],
       p3:[16,120,300,40,"Flow failed","","2"],t3:[420,120,324,40,"Flow error email + Debug in Flow Builder","","a"],
       p4:[16,174,300,40,"LWC shows nothing","","2"],t4:[420,174,324,40,"Browser DevTools + debug mode","","a"],
       p5:[16,228,300,40,"Async job failed","","2"],t5:[420,228,324,40,"Setup → Apex Jobs (AsyncApexJob)","","a"],
       p6:[16,282,300,40,"Who changed this setting?","","2"],t6:[420,282,324,40,"Setup Audit Trail","","a"]},
    e:[["p1","t1"],["p2","t2"],["p3","t3"],["p4","t4"],["p5","t5"],["p6","t6"]]}}],
 gap:{h:"Tests written for coverage, not for correctness",
  p:"The fastest way to 75% is a test that inserts one record and asserts nothing. It passes forever, including after someone breaks the logic. Reviewers and interviewers spot it instantly.",
  badLab:"Anti-pattern: coverage-only",
  bad:`@isTest
private class EnrollmentTriggerTest {
  @isTest static void coverage() {
    Course__c c = new Course__c(Name = 'Admin 101', Capacity__c = 10);
    insert c;
    Student__c s = new Student__c(Name = 'Asha');
    insert s;
    insert new Enrollment__c(Course__c = c.Id, Student__c = s.Id);
    // ✗ no assertions: 100% coverage, proves nothing
    // ✗ one record: bulk paths never run
    // ✗ runs as admin: permissions never tested
  }
}`,
  goodLab:"Best practice: assert real outcomes",
  good:`@isTest
private class EnrollmentTriggerTest {
  @testSetup
  static void makeData() {
    TestDataFactory.createCourseWithStudents('Admin 101', 200);
  }

  @isTest
  static void bulkInsertSetsDefaultStatus() {
    List<Enrollment__c> rows = TestDataFactory.newEnrollments('Admin 101'); // 200
    Test.startTest();
    insert rows;
    Test.stopTest();
    Assert.areEqual(200,
      [SELECT COUNT() FROM Enrollment__c WHERE Status__c = 'Enrolled'],
      'Every enrollment should default to Enrolled');
  }

  @isTest
  static void duplicateEnrollmentIsBlocked() {
    insert TestDataFactory.newEnrollments('Admin 101');
    Enrollment__c dup = TestDataFactory.newEnrollments('Admin 101')[0];
    Test.startTest();
    Database.SaveResult r = Database.insert(dup, false);
    Test.stopTest();
    Assert.isFalse(r.isSuccess(), 'A second enrollment for the same pair must fail');
    Assert.isTrue(r.getErrors()[0].getMessage().contains('already enrolled'));
  }
}`,lang:"apex",
  after:"every test method asserts something a user would care about. Cover one bulk case (200 records), one negative case, and one run-as-a-real-user case for each important behaviour."},
 ex:{h:"Test the Enrollment trigger properly",
  p:"<b>Goal:</b> a reusable data factory, tests for the Chapter 10 handler, a permission test, and a callout mock you'll reuse in Chapter 17.",
  steps:[
   ["Build a data factory.","Shared builders keep tests short and consistent:",`@isTest
public class TestDataFactory {
  public static void createCourseWithStudents(String courseName, Integer students) {
    insert new Course__c(Name = courseName, Capacity__c = students,
                         Start_Date__c = Date.today().addDays(30));
    List<Student__c> rows = new List<Student__c>();
    for (Integer i = 0; i < students; i++) {
      rows.add(new Student__c(Name = 'Student ' + i, Student_Number__c = 'T-' + i));
    }
    insert rows;
  }
  public static List<Enrollment__c> newEnrollments(String courseName) {
    Id courseId = [SELECT Id FROM Course__c WHERE Name = :courseName].Id;
    List<Enrollment__c> rows = new List<Enrollment__c>();
    for (Student__c s : [SELECT Id FROM Student__c]) {
      rows.add(new Enrollment__c(Course__c = courseId, Student__c = s.Id));
    }
    return rows;   // not inserted: the test decides
  }
}`],
   ["Write the behaviour tests.","Use the <i>Best practice</i> class from the gap check above. Run it in VS Code with the ▶ above the class, or from the CLI:",`sf apex run test --class-names EnrollmentTriggerTest --code-coverage --result-format human`,"bash"],
   ["Test as a real user.","Create a user with a minimal profile and your Instructor permission set (pattern from Chapter 3), then assert what they can and can't do:",`System.runAs(instructor) {
  Database.DeleteResult r = Database.delete(someEnrollment, false);
  Assert.isFalse(r.isSuccess(), 'Instructors must not delete enrollments');
}`],
   ["Mock an outside API.","Tests can't make real callouts. A mock returns a canned response:",`@isTest
public class RatesMock implements HttpCalloutMock {
  public HttpResponse respond(HttpRequest req) {
    HttpResponse res = new HttpResponse();
    res.setStatusCode(200);
    res.setHeader('Content-Type', 'application/json');
    res.setBody('{"rates": {"INR": 83.2}}');
    return res;
  }
}
// inside a test method, before calling your code:
// Test.setMock(HttpCalloutMock.class, new RatesMock());`],
   ["Read a debug log like a pro.","Search the log for these events: <code>USER_DEBUG</code> (your System.debug lines), <code>SOQL_EXECUTE_BEGIN</code> (each query and its row count), <code>DML_BEGIN</code>, <code>EXCEPTION_THROWN</code> and <code>FATAL_ERROR</code> (what broke), and <code>LIMIT_USAGE_FOR_NS</code> (limits at the end)."],
   ["Step through with the Replay Debugger.","Set breakpoints, replay a log (Chapter 8, step 6), and inspect variables line by line. Checkpoints in the Developer Console capture the full state of objects at a chosen line."]]},
 radar:[
  ["Test.getStandardPricebookId()","Tests can't see the real standard price book; this method gives you its Id so you can create prices for test products."],
  ["Stub API","<code>System.StubProvider</code> lets you replace a class with a fake in unit tests (ApexMocks builds on it) for truly isolated tests."],
  ["@TestVisible","Exposes a private member to tests only, like the recursion guard in Chapter 10."],
  ["Test.isRunningTest()","Branching production code on it hides untested paths. Use mocks or dependency injection instead."],
  ["Testing events","<code>Test.getEventBus().deliver()</code> delivers published platform events immediately so you can assert subscriber behaviour."],
  ["LWC Jest tests","Front-end tests run locally with Jest (sfdx-lwc-jest) and mock wire adapters and Apex."]],
 iq:[["What do Test.startTest() and Test.stopTest() do?","Code between them gets a fresh set of governor limits, and asynchronous work enqueued inside (future, Queueable, Batch, scheduled jobs) runs when stopTest() is called, so you can assert its results."],
     ["Why avoid SeeAllData=true?","Tests then depend on whatever data exists in the org, so they pass in one org and fail in another. Create the data you need, ideally with a factory."],
     ["How do you test a callout?","Implement HttpCalloutMock (or use StaticResourceCalloutMock), register it with Test.setMock, then call your code and assert on the result."],
     ["How do you test as a specific user?","Create a user with the profile and permission sets you need and wrap the action in System.runAs(user). Note that runAs enforces record sharing, not object or field permissions, unless your code uses user mode."],
     ["What makes a test good?","It asserts real outcomes, covers bulk (200 records), negative paths and permissions, creates its own data, and is independent of other tests."]],
 quiz:[
  {id:"c12q1",kind:"Platform Developer style",scen:"What is the purpose of Test.startTest() and Test.stopTest()?",
   opts:["They mark which lines count toward code coverage","Code between them gets fresh governor limits, and queued asynchronous work runs when stopTest() is called","They roll back data created in @testSetup","They're required for a test class to compile"],ans:1,
   why:["<b>B is right.</b> They isolate the code under test with its own limits and force async jobs to complete at stopTest() so you can assert on their results.","Coverage counts every executed line (<b>A</b>), test data is rolled back automatically after each test (<b>C</b>), and they're optional (<b>D</b>)."]},
  {id:"c12q2",kind:"Platform Developer style",scen:"A test needs a price book entry for a new product. What should the developer do?",
   opts:["Use @isTest(SeeAllData=true) to read the real standard price book","Call Test.getStandardPricebookId() and create a standard price for the product, then use it","Insert a new Pricebook2 with IsStandard = true","Skip it: price books can't be used in tests"],ans:1,
   why:["<b>B is right.</b> Test.getStandardPricebookId() returns the standard price book's Id without SeeAllData, so you can insert a standard PricebookEntry (and custom ones after it).","<b>A</b> makes the test depend on org data. <b>C</b>: IsStandard isn't writable. <b>D</b> is false."]}],
 res:[["trail","Trailhead: Apex Testing",TH+"modules/apex_testing"],["trail","Trailhead: Unit Testing on the Lightning Platform",TH+"modules/unit-testing-on-the-lightning-platform"],
      ["trail","Trailhead: Find and Fix Bugs with Apex Replay Debugger",TH+"modules/find-and-fix-bugs-with-apex-replay-debugger"],["doc","Debugging, Testing, and Deploying Apex",DOC+"apexcode.meta/apexcode/apex_debug_test_deploy.htm"]]
});

/* ---------- Chapter 13 · Async Apex ---------- */
CH.push({n:13,ph:"dev",part:"B",week:14,task:"w10-c13",mins:85,exams:"PD",short:"Async Apex",
 title:"Asynchronous Apex: future, Queueable, Batch and Schedulable",
 blurb:"Which async tool when, callouts from triggers, Batch with Database.Stateful, scheduling and testing.",
 lede:"Async Apex is how you escape synchronous limits, make callouts after a save, and process millions of records. The exam and interviews both ask you to pick the right tool for a scenario, so this chapter is built around that decision.",
 watch:[["d","4:29:23","end"],["v","GHwTiB5GrgM","Asynchronous Apex masterclass","MyTutorialRack · Batch, Queueable and Future side by side"]],
 an:{h:"A restaurant that gives you a buzzer",
  p:["Synchronous code is a waiter standing at your table until the kitchen finishes. Async code gives you a buzzer and lets you sit down: the work happens later, in its own time, with its own bigger kitchen (higher limits).",
     "A <b>future method</b> is the simplest buzzer: one small order, no special requests. <b>Queueable</b> is a buzzer that can carry a detailed order (objects), tells you its ticket number (job Id), and can order the next course when it's done (chaining). <b>Batch</b> is a catering order delivered in trays of 200. <b>Schedulable</b> is a delivery booked for 2 a.m."],
  cols:["Restaurant","Apex","Signature"],
  map:[["Simple buzzer","<code>@future</code>","<code>static void</code>, primitive parameters only"],["Buzzer with a detailed order and ticket number","Queueable","<code>implements Queueable</code>, returns a job Id, can chain"],
       ["Catering in trays","Batch Apex","<code>start</code>, <code>execute</code>, <code>finish</code>; up to 50 million rows"],["Booked delivery","Schedulable","<code>implements Schedulable</code> + a cron expression"],
       ["\"Tell the kitchen when it's ready\"","Platform events","Publish now, subscribers react (Chapter 18)"]]},
 fl:[{h:"Which async tool?",
  cap:"Start from the shape of the work. Queueable is the modern default for one-off background work; Batch is for large volumes; Schedulable sets the time (and often starts a Batch).",
  d:{w:760,h:346,
   n:{q:[20,145,200,56,"Work to do later?","","q"],
      a1:[300,10,440,52,"Batch Apex","50,000 to 50 million records, in chunks","a"],a2:[300,78,440,52,"Schedulable","at a set time (cron), often starts a Batch","a"],
      a3:[300,146,440,52,"Queueable","objects as input, job Id, chaining, callouts","g"],a4:[300,214,440,52,"@future","fire-and-forget with primitives only (legacy)","2"],
      a5:[300,282,440,52,"Platform event","decouple: publish now, subscribers react","2"]},
   e:[["q","a1"],["q","a2"],["q","a3","","g"],["q","a4","","d"],["q","a5","","d"]]}},
  {h:"How a Batch job runs",
   cap:"start() returns the records (a QueryLocator can return up to 50 million). execute() runs once per chunk (200 by default, up to 2,000), each in its own transaction with fresh limits. finish() runs once at the end. Instance variables reset between chunks unless the class implements Database.Stateful.",
   d:{w:760,h:270,
    n:{st:[16,96,150,64,"start()","QueryLocator: up to|50 million rows","a"],e1:[220,16,200,48,"execute · chunk 1","200 records, fresh limits","2"],e2:[220,80,200,48,"execute · chunk 2","","2"],
       e3:[220,144,200,48,"execute · chunk …","","2"],e4:[220,208,200,48,"execute · chunk N","","2"],fin:[480,96,160,64,"finish()","email, chain next job","g"],
       sf:[480,200,260,56,"Database.Stateful","keeps totals across chunks","b"]},
    e:[["st","e1","","","r","l"],["st","e2","","","r","l"],["st","e3","","","r","l"],["st","e4","","","r","l"],["e1","fin","","","r","l"],["e2","fin","","","r","l"],["e3","fin","","","r","l"],["e4","fin","","","r","l"],["e4","sf","","d"]]}}],
 gap:{h:"Calling an external API from a trigger",
  p:"A synchronous callout can't run in a trigger: the record is mid-save and the user would wait on someone else's server. The usual first attempt also makes one callout per record and hard-codes the endpoint.",
  badLab:"Anti-pattern: callout inside the trigger",
  bad:`trigger EnrollmentTrigger on Enrollment__c (after insert) {
  for (Enrollment__c e : Trigger.new) {
    HttpRequest req = new HttpRequest();
    req.setEndpoint('https://lms.example.com/api/enrol');   // hard-coded
    req.setMethod('POST');
    new Http().send(req);
    // ✗ CalloutException: callouts aren't allowed here
    // ✗ even elsewhere: one callout per record, max 100
  }
}`,
  goodLab:"Best practice: hand it to a Queueable",
  good:`trigger EnrollmentTrigger on Enrollment__c (after insert) {
  // the save finishes now; the sync happens in the background
  System.enqueueJob(new LmsSyncJob(Trigger.newMap.keySet()));
}

public with sharing class LmsSyncJob implements Queueable, Database.AllowsCallouts {
  private final Set<Id> enrollmentIds;
  public LmsSyncJob(Set<Id> ids) { this.enrollmentIds = ids; }

  public void execute(QueueableContext ctx) {
    List<Enrollment__c> rows = [SELECT Id, Student__r.Email__c, Course__r.Name
                                FROM Enrollment__c WHERE Id IN :enrollmentIds];
    HttpRequest req = new HttpRequest();
    req.setEndpoint('callout:LMS/api/enrol');   // Named Credential (Chapter 17)
    req.setMethod('POST');
    req.setHeader('Content-Type', 'application/json');
    req.setBody(JSON.serialize(rows));           // one call for the batch
    HttpResponse res = new Http().send(req);
    if (res.getStatusCode() >= 300) {
      // log it; optionally re-enqueue with a retry counter
    }
  }
}`,lang:"apex",
  after:"triggers decide what needs to happen; async jobs do the slow parts. Pass Ids (not whole records) to the job and re-query inside it, so it works with fresh data."},
 ex:{h:"A nightly job that marks full courses",
  p:"<b>Business case:</b> every night at 2 a.m., recalculate an <code>Is_Full__c</code> checkbox on every upcoming course and report how many changed.",
  steps:[
   ["Write the Batch class.","",`public with sharing class SeatRecalcBatch
    implements Database.Batchable<SObject>, Database.Stateful {

  private Integer coursesChanged = 0;            // survives across chunks (Stateful)

  public Database.QueryLocator start(Database.BatchableContext bc) {
    return Database.getQueryLocator([
      SELECT Id, Capacity__c, Seats_Taken__c, Is_Full__c
      FROM Course__c WHERE Start_Date__c >= TODAY]);
  }

  public void execute(Database.BatchableContext bc, List<Course__c> scope) {
    List<Course__c> changed = new List<Course__c>();
    for (Course__c c : scope) {
      Boolean full = c.Seats_Taken__c >= c.Capacity__c;
      if (c.Is_Full__c != full) { c.Is_Full__c = full; changed.add(c); }
    }
    update changed;                              // one DML per chunk
    coursesChanged += changed.size();
  }

  public void finish(Database.BatchableContext bc) {
    System.debug('Courses updated tonight: ' + coursesChanged);
    // email the registrar, or chain another batch: Database.executeBatch(...)
  }
}`],
   ["Schedule it.","",`public with sharing class SeatRecalcSchedule implements Schedulable {
  public void execute(SchedulableContext sc) {
    Database.executeBatch(new SeatRecalcBatch(), 200);   // scope size 200
  }
}
// Run once in Execute Anonymous.
// Cron: seconds minutes hours day-of-month month day-of-week (year)
System.schedule('Nightly seat recalc', '0 0 2 * * ?', new SeatRecalcSchedule());`],
   ["Test the batch.","<code>Test.stopTest()</code> makes the batch run synchronously so you can assert:",`@isTest
private class SeatRecalcBatchTest {
  @isTest
  static void marksFullCourses() {
    Course__c c = new Course__c(Name = 'Tiny', Capacity__c = 1,
                                Start_Date__c = Date.today().addDays(7));
    insert c;
    Student__c s = new Student__c(Name = 'Asha');
    insert s;
    insert new Enrollment__c(Course__c = c.Id, Student__c = s.Id, Status__c = 'Enrolled');

    Test.startTest();
    Database.executeBatch(new SeatRecalcBatch());
    Test.stopTest();                              // the batch runs here

    Assert.isTrue([SELECT Is_Full__c FROM Course__c WHERE Id = :c.Id].Is_Full__c);
  }
}`],
   ["Watch it run.","Setup → Apex Jobs shows status, chunks processed and errors. Or query the jobs:",`SELECT ApexClass.Name, JobType, Status, JobItemsProcessed, TotalJobItems, NumberOfErrors
FROM AsyncApexJob
WHERE CreatedDate = TODAY
ORDER BY CreatedDate DESC`,"sql"],
   ["Compare with a future method.","The same callout as the gap check, written the legacy way. Notice the limitations: static, void, primitives only, no job Id, no chaining:",`public class LmsFuture {
  @future(callout=true)
  public static void sync(Set<Id> enrollmentIds) {   // Ids only: no sObjects allowed
    // query, build the request, send...
  }
}`]]},
 radar:[
  ["Transaction Finalizers","Attach a finalizer to a Queueable to run code after it finishes or fails, ideal for logging and retries."],
  ["Delayed and de-duplicated Queueables","<code>System.enqueueJob(job, delayMinutes)</code> and AsyncOptions (for example a duplicate signature) control when and whether a job is queued."],
  ["Apex flex queue","Up to 100 batch jobs can wait in the flex queue; 5 process at once. Too many simultaneous batches is a classic production incident."],
  ["Scheduled flows","For simple nightly record updates, a schedule-triggered flow may replace Schedulable + Batch."],
  ["Daily async limit","Orgs have a 24-hour cap on async executions (the greater of 250,000 or a per-licence amount). High-volume integrations should batch work."],
  ["Mixed DML fix","Setup objects (User, PermissionSetAssignment) and normal records can't be changed in one transaction; move one half into a Queueable."]],
 iq:[["Future vs Queueable?","Queueable accepts non-primitive parameters (sObjects, custom classes), returns a job Id you can monitor, supports chaining and finalizers, and can make callouts with Database.AllowsCallouts. Future is simpler but limited to primitives, gives no Id and can't chain."],
     ["When do you use Batch Apex?","When processing more records than one transaction can handle (tens of thousands up to 50 million), in chunks that each get fresh limits."],
     ["What does Database.Stateful do?","Keeps instance variable values between execute() chunks, for counters, totals or error lists you report in finish()."],
     ["How do you chain jobs?","Enqueue the next Queueable inside execute(), or call Database.executeBatch for the next batch inside finish()."],
     ["How do you test async code?","Enqueue or execute it between Test.startTest() and Test.stopTest(); the job runs at stopTest(), then assert the results."]],
 quiz:[
  {id:"c13q1",kind:"Platform Developer style",scen:"A developer must pass a list of Account records to a background process and start a second job automatically when the first finishes. Which should they use?",
   opts:["A @future method","Queueable Apex","Schedulable Apex","A before trigger"],ans:1,
   why:["<b>B is right.</b> Queueable accepts sObject parameters and can enqueue the next job from execute() (chaining).","Future methods take primitives only and can't chain (<b>A</b>). Schedulable runs at a time, not on completion (<b>C</b>). A before trigger is synchronous (<b>D</b>)."]},
  {id:"c13q2",kind:"Platform Developer style",scen:"A Batch class adds to an instance variable in execute(), but finish() always sees 0. Why?",
   opts:["Instance variables reset between chunks unless the class implements Database.Stateful","finish() runs before execute()","Batch classes can't have instance variables","The scope size must be 2,000"],ans:0,
   why:["<b>A is right.</b> Each chunk runs in its own transaction with a fresh copy of the class. Database.Stateful tells Salesforce to carry instance variable values from chunk to chunk.","finish() always runs last (<b>B</b>), instance variables are allowed (<b>C</b>), and scope size has nothing to do with it (<b>D</b>)."]}],
 res:[["trail","Trailhead: Asynchronous Apex",TH+"modules/asynchronous_apex"],["trail","Trailhead: Platform Events Basics",TH+"modules/platform_events_basics"],
      ["doc","Apex governor limits: async column",DOC+"salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm"]]
});

/* ---------- Chapter 14 · LWC & Visualforce ---------- */
CH.push({n:14,ph:"dev",part:"B",week:15,task:"w11-c14",mins:95,exams:"PD",short:"LWC & Visualforce",
 title:"Lightning Web Components and Visualforce",
 blurb:"Component anatomy, decorators, wire vs imperative Apex, events, LMS, and Visualforce MVC with PDFs.",
 lede:"User Interface is 25% of the Platform Developer exam. Lightning Web Components (LWC) are modern web components with a thin Salesforce layer; Visualforce is the older server-rendered framework you'll still maintain, and still the easiest way to make a PDF.",
 watch:[["v","cMhWf7EwSSg","Beginner's guide to Lightning Web Components","Coding With The Force"],["p","PLEKSN4V4WEnIHRFCGDxjnjIlVJsZuek12","LWC Masterclass (free, ~90 lessons)","Salesforce Makes Sense · skip the JavaScript chapters you know"],["v","IHezETiVWPo","Lightning Web Component crash course","Salesforce Apex Hours"],["v","xTa78mZ1WE0","Visualforce: standard controllers","Chris Marquez"]],
 an:{h:"Lego bricks on a baseplate",
  p:["An LWC is a Lego brick for the screen: its own shape (HTML), its own behaviour (JavaScript), snapped onto a page (the Lightning record page is the baseplate). Big bricks hold smaller ones: a parent passes data <b>down</b> to its children through public properties, and children shout <b>up</b> with events when something happens.",
     "Bricks in different corners of the baseplate can't touch, so they use a walkie-talkie channel (<b>Lightning Message Service</b>). Data comes from the warehouse either by subscription, refilled automatically and cached (<b>@wire</b>), or by placing an order when a button is pressed (<b>imperative Apex</b>)."],
  cols:["Lego","LWC","Syntax"],
  map:[["A brick's public studs","Public property","<code>@api recordId;</code>"],["Data down from the big brick","Parent sets a child's property","<code>&lt;c-seat-badge seats-left={seats}&gt;</code>"],
       ["A child shouting up","Custom event","<code>this.dispatchEvent(new CustomEvent('enrolled'))</code>"],["Walkie-talkie across the board","Lightning Message Service","<code>publish(messageContext, CHANNEL, payload)</code>"],
       ["A subscription that refills itself","Wire service (cached, read-only)","<code>@wire(getSeats, { courseId: '$recordId' })</code>"],["Ordering on demand","Imperative Apex call","<code>await enrol({ courseId, studentId })</code>"]]},
 fl:[{h:"How components talk",
  cap:"Data flows down through @api properties; events flow up to the parent; unrelated components use a Lightning Message Service channel. Reads use @wire (cached); writes use imperative calls.",
  d:{w:760,h:320,
   n:{par:[250,20,250,60,"courseDetail · parent","holds the data","a"],ap:[560,20,190,60,"Apex controller","@AuraEnabled methods","2"],
      c1:[20,150,230,60,"seatBadge · child","@api seatsLeft","2"],c2:[280,150,230,60,"enrolButton · child","dispatches 'enrolled'","2"],
      lms:[280,262,230,48,"Message channel","Lightning Message Service","b"],oth:[580,262,170,48,"studentList","elsewhere on the page","2"]},
   e:[["par","c1","data down · @api","","l","t"],["c2","par","event up","a"],["par","ap","@wire","2"],["c2","lms","publish","d"],["lms","oth","","d"]]}},
  {h:"Visualforce: model, view, controller",
   cap:"A Visualforce page (view) binds to a controller with {!expressions}; the controller reads and writes objects (model). The same page can be rendered as a PDF.",
   d:{w:760,h:186,
    n:{br:[10,30,120,60,"Browser","user clicks","2"],pg:[210,30,150,60,"Visualforce page","View · apex: tags","2"],ct:[440,30,150,60,"Controller","standard, custom,|or extension","a"],
       db:[660,30,90,60,"Objects","Model","2"],pdf:[210,126,150,44,"renderAs=\"pdf\"","","b"]},
    e:[["br","pg","request"],["pg","ct","{!binding}","2"],["ct","db","SOQL / DML"],["pg","pdf","","d"]]}}],
 gap:{h:"Fetching the same data in every child and mutating @api properties",
  p:"Developers coming from Aura or plain JavaScript often have each component fetch its own data imperatively in connectedCallback, then change values the parent owns. The result: extra server calls, no caching, and components that disagree with each other.",
  badLab:"Anti-pattern: child fetches and mutates",
  bad:`// seatBadge.js (child)
import { LightningElement, api } from 'lwc';
import getSeats from '@salesforce/apex/CourseController.getSeats';

export default class SeatBadge extends LightningElement {
  @api courseId;
  @api seatsLeft;
  connectedCallback() {
    // ✗ every child calls the server itself: no cache, N calls
    getSeats({ courseId: this.courseId })
      .then(n => { this.seatsLeft = n; });   // ✗ overwrites a parent-owned value
  }
  handleClick() {
    this.seatsLeft = this.seatsLeft - 1;     // ✗ mutating an @api property
  }
}`,
  goodLab:"Best practice: parent wires once, children display",
  good:`// courseDetail.js (parent): one source of truth, cached by the platform
import { LightningElement, api, wire } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getSeats from '@salesforce/apex/CourseController.getSeats';

export default class CourseDetail extends LightningElement {
  @api recordId;               // set automatically on a record page
  seats;                       // class fields are reactive
  wiredSeats;

  @wire(getSeats, { courseId: '$recordId' })   // '$' re-runs when it changes
  handleSeats(result) {
    this.wiredSeats = result;
    if (result.data !== undefined) this.seats = result.data;
  }
  handleEnrolled() {           // a child fired 'enrolled': refresh the cache
    return refreshApex(this.wiredSeats);
  }
}
// seatBadge.js (child) only displays: @api seatsLeft; and never assigns it`,lang:"js",
  after:"one owner per piece of data. Read with @wire (or Lightning Data Service) where you can, call Apex imperatively only for writes or on-demand actions, and treat @api properties as read-only in the child."},
 ex:{h:"A Seats card with an Enrol button, and a PDF certificate",
  p:"<b>Business case:</b> on the Course page, staff see seats left and enrol a student in one click; completed students can download a certificate as a PDF.",
  steps:[
   ["Write the Apex controller.","",`public with sharing class CourseController {
  @AuraEnabled(cacheable=true)                  // required for @wire; read-only
  public static Integer getSeats(Id courseId) {
    Course__c c = [SELECT Seats_Left__c FROM Course__c
                   WHERE Id = :courseId WITH USER_MODE];
    return c.Seats_Left__c == null ? 0 : c.Seats_Left__c.intValue();
  }

  @AuraEnabled                                  // NOT cacheable: it changes data
  public static Id enrol(Id courseId, Id studentId) {
    Enrollment__c e = new Enrollment__c(Course__c = courseId, Student__c = studentId);
    insert as user e;                           // DML in user mode
    return e.Id;
  }
}`],
   ["Build the parent's template.","<code>courseDetail.html</code>: the parent passes data down and listens for the child's event (<code>on</code> + event name):",`<template>
  <lightning-card title="Seats" icon-name="standard:education">
    <div class="slds-p-around_medium">
      <c-seat-badge seats-left={seats}></c-seat-badge>
      <c-enrol-button course-id={recordId} onenrolled={handleEnrolled}></c-enrol-button>
    </div>
  </lightning-card>
</template>`,"html"],
   ["Build the child that writes data.","<code>enrolButton.js</code> calls Apex imperatively, then fires an event up and shows a toast. Its template holds a <code>lightning-record-picker</code> for Student and a button.",`import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import enrol from '@salesforce/apex/CourseController.enrol';

export default class EnrolButton extends LightningElement {
  @api courseId;
  studentId;

  handleStudent(event) {             // from lightning-record-picker
    this.studentId = event.detail.recordId;
  }
  async handleClick() {
    try {
      await enrol({ courseId: this.courseId, studentId: this.studentId });
      this.dispatchEvent(new CustomEvent('enrolled'));      // event up
      this.dispatchEvent(new ShowToastEvent({ title: 'Enrolled', variant: 'success' }));
    } catch (e) {
      this.dispatchEvent(new ShowToastEvent({
        title: 'Could not enrol', message: e.body?.message, variant: 'error' }));
    }
  }
}`,"js"],
   ["Expose it to Lightning App Builder.","<code>courseDetail.js-meta.xml</code>:",`<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>65.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordPage</target>
  </targets>
</LightningComponentBundle>`,"xml"],
   ["Deploy and place it.","Deploy the folder, then open a Course record → gear → Edit Page → drag <i>courseDetail</i> onto the page → Save and Activate. Enrol a student and watch the seat count refresh."],
   ["Make the PDF certificate in Visualforce.","A standard controller gives you the record with no Apex at all:",`<apex:page standardController="Enrollment__c" renderAs="pdf" applyBodyTag="false">
  <body style="font-family: sans-serif; text-align: center;">
    <h1>Certificate of Completion</h1>
    <p>This certifies that <b>{!Enrollment__c.Student__r.Name}</b></p>
    <p>completed <b>{!Enrollment__c.Course__r.Name}</b></p>
    <p>on <apex:outputText value="{0,date,d MMMM yyyy}">
            <apex:param value="{!TODAY()}"/></apex:outputText></p>
  </body>
</apex:page>`,"html"],
   ["Open it.","Visit <code>/apex/YourPageName?id=&lt;an Enrollment Id&gt;</code>, or add a button on Enrollment that opens the page."]]},
 radar:[
  ["Lightning Data Service","For a single record, <code>lightning-record-form</code> or <code>getRecord</code> / <code>updateRecord</code> from <code>lightning/uiRecordApi</code> read and write with caching and sharing built in, with no Apex."],
  ["Lifecycle hooks","constructor → connectedCallback (inserted) → renderedCallback (after each render) → disconnectedCallback (removed); errorCallback catches child errors."],
  ["NavigationMixin","Navigate to records, list views and pages without hard-coding URLs."],
  ["Jest tests","Unit-test components locally, mocking @wire adapters and Apex (sfdx-lwc-jest)."],
  ["Errors from Apex","Throw <code>AuraHandledException</code> with a friendly message; the component reads it from <code>error.body.message</code>."],
  ["Lightning Web Security","The security layer that isolates components from different namespaces; it's why some third-party libraries need adjusting."]],
 iq:[["@api vs @wire vs @track?","@api makes a property or method public to the parent. @wire connects a property or function to a data source (Apex or LDS) reactively and with caching. @track is only needed for deep reactivity on objects and arrays; plain class fields are already reactive."],
     ["Wire vs imperative Apex?","Wire for reads: declarative, cached, re-runs when reactive parameters change, needs cacheable=true. Imperative for writes, for calls triggered by a user action, or when you need to control timing."],
     ["How do parent, child and sibling components communicate?","Parent → child via @api properties or methods; child → parent via CustomEvent; unrelated or sibling components via Lightning Message Service (or a shared parent)."],
     ["Why does @wire need cacheable=true?","Wired results are cached on the client, so Salesforce only allows wiring to methods marked cacheable, which promise not to change data."],
     ["When would you still use Visualforce?","PDF generation (renderAs), legacy pages, some email templates, and situations that need full server-side page control."]],
 quiz:[
  {id:"c14q1",kind:"Platform Developer style",scen:"Which annotation must an Apex method have so an LWC can call it with @wire?",
   opts:["@AuraEnabled","@AuraEnabled(cacheable=true)","@InvocableMethod","@RemoteAction"],ans:1,
   why:["<b>B is right.</b> Wired methods must be cacheable, which also means they must not perform DML.","Plain @AuraEnabled (<b>A</b>) works for imperative calls only. <b>C</b> is for Flow and Agentforce actions. <b>D</b> is Visualforce JavaScript remoting."]},
  {id:"c14q2",kind:"Platform Developer style",scen:"Two LWCs sit in different regions of the same Lightning record page and don't share a parent component. How should one notify the other?",
   opts:["Dispatch a CustomEvent with bubbles: true","Publish on a Lightning Message Service channel that the other subscribes to","Set an @api property on the other component","Write to a static variable in Apex"],ans:1,
   why:["<b>B is right.</b> Lightning Message Service is built for communication between components that aren't in the same DOM hierarchy, even across Aura, LWC and Visualforce.","Events only travel up through ancestors (<b>A</b>), you can only set @api properties on your own children (<b>C</b>), and Apex statics don't persist between requests (<b>D</b>)."]}],
 res:[["trail","Trailhead: Lightning Web Components Basics",TH+"modules/lightning-web-components-basics"],["trail","Trail: Build Lightning Web Components",TH+"trails/build-lightning-web-components"],
      ["trail","Trailhead: Visualforce Basics",TH+"modules/visualforce_fundamentals"],["read","LWC Recipes (official sample code)","https://github.com/trailheadapps/lwc-recipes"],
      ["doc","Lightning Web Components Developer Guide","https://developer.salesforce.com/docs/component-library/documentation/en/lwc"]]
});
