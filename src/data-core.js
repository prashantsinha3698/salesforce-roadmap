var YT="https://www.youtube.com/watch?v=", TH="https://trailhead.salesforce.com/content/learn/", BEN="https://www.salesforceben.com/";
var DOC="https://developer.salesforce.com/docs/atlas.en-us.";
var TM_ADMIN="https://trailhead.salesforce.com/users/strailhead/trailmixes/prepare-for-your-salesforce-administrator-credential";
var TM_PD="https://trailhead.salesforce.com/users/strailhead/trailmixes/prepare-for-your-salesforce-platform-developer-i-credential";
var GUIDE_ADMIN="https://help.salesforce.com/s/articleView?id=005298966&type=1";
var GUIDE_PD="https://help.salesforce.com/s/articleView?id=005298965&type=1";
var GUIDE_AFS="https://help.salesforce.com/s/articleView?id=005298924&type=1";
var BOOK="https://trailhead.salesforce.com/help?article=Scheduling-an-Exam";

var PHASES={
  orient:{name:"Base camp",short:"Start"},
  admin:{name:"Admin foundations",short:"Admin"},
  dev:{name:"Developer core",short:"Developer"},
  clouds:{name:"Clouds & Data 360",short:"Data"},
  ai:{name:"Agentforce & AI",short:"AI"},
  finish:{name:"Wider platform & finish line",short:"Finish"},
  extra:{name:"Optional · MuleSoft",short:"MuleSoft"}
};

function w(id,type,label,url,sub,mins){return {id:id,type:type,label:label,url:url,sub:sub||"",mins:mins||0};}

var WEEKS=[
 {n:0,ph:"orient",title:"Orientation & your free practice org",
  goal:"Learn what Salesforce is, set up your free tools, and understand the one idea everything else sits on: orgs, metadata and multitenancy.",
  plain:"Before a trek you pack your bag and read the map. This week is the map.",
  items:[
   w("w0-0","read","Chapter 0: The Salesforce map","#ch-0","Interactive: every product, five record lifecycles, an agent replay and a match game",45),
   w("w0-1","watch","Admin Masterclass · 0:00 → 1:40:47",YT+"qN95TmywOko","The video you're on (Jeet Singh): what Salesforce is, editions, your dev account, apps, MVC",101),
   w("w0-2","watch","Salesforce CRM full tutorial for beginners",YT+"a5oxfjdoJOg","Drew Brockbank · the end user's view of how sales teams actually use it",44),
   w("w0-3","do","Sign up for a free Developer Edition org","https://developer.salesforce.com/signup","Your long-lived lab for every build task in this plan"),
   w("w0-4","trail","Trailhead: Salesforce Platform Basics",TH+"modules/starting_force_com","Architecture, multitenancy, metadata, APIs"),
   w("w0-5","trail","Trailhead: Trailhead Playground Management",TH+"modules/trailhead_playground_management","How challenge orgs work"),
   w("w0-6","read","Chapter 1: How Salesforce really works","#ch-1","Analogy, two flowcharts, the hard-coded Id trap, your first lab"),
   w("w0-7","quiz","Chapter 1 quiz (2 questions)","#ch-1-quiz","Lock in your answers, then read the explanations")
  ],
  iq:"What is multitenancy, and why does it force Salesforce to have governor limits?"},
 {n:1,ph:"admin",title:"Data modeling: objects, fields, relationships",
  goal:"Design a small data model yourself and know exactly when to choose Lookup, Master-Detail or a Junction object.",
  plain:"An object is a spreadsheet tab, a field is a column, a record is a row. A relationship is one tab pointing at another: a Lookup is a loose friendship, a Master-Detail is a parent the child can't live without, and a Junction is the enrolment sheet that links students to courses.",
  items:[
   w("w1-1","watch","Admin Masterclass · 1:40:47 → 5:31:55",YT+"qN95TmywOko&t=6047s","Custom app, field types, relationships, field attributes, Schema Builder",231),
   w("w1-c","read","Chapter 2: Data modeling, objects & relationships","#ch-2","Relationship flowcharts, the roll-up trigger trap, Course Enrollment lab"),
   w("w1-2","trail","Trailhead: Data Modeling",TH+"modules/data_modeling"),
   w("w1-3","trail","Trailhead: Formulas & Validations",TH+"modules/point_click_business_logic","Formula fields, roll-up summaries, validation rules"),
   w("w1-4","trail","Trailhead: Lightning App Builder",TH+"modules/lightning_app_builder"),
   w("w1-5","read","The 6 types of relationships in Salesforce",BEN+"relationships-in-salesforce/","Salesforce Ben"),
   w("w1-6","build","Build a Course Enrollment app","","Student__c, Course__c and an Enrollment__c junction (two master-details); a roll-up 'Seats Taken', a formula 'Seats Left', a validation rule that blocks over-booking"),
   w("w1-7","super","Superbadge: Object Relationships",TH+"superbadges/superbadge-object-relationships-sbu","Recommended in the official Admin exam guide")
  ],
  iq:"When would you choose a Lookup over a Master-Detail? Name two things that change for the child record."},
 {n:2,ph:"admin",title:"Users and the 4-layer security model",
  goal:"Explain why a user can or can't see a record or a field, layer by layer, and fix it the modern way (permission sets first, profiles minimal).",
  plain:"Think of an office building. Your badge gets you through the front door (org access). Your floor pass decides which rooms you can enter (object permissions). Some drawers are locked even inside rooms you can enter (field-level security). And individual folders get shared person by person (record sharing: org-wide defaults, role hierarchy, sharing rules).",
  items:[
   w("w2-1","watch","Admin Masterclass · 8:14:51 → end",YT+"qN95TmywOko&t=29691s","Users, licences, profiles, permission sets, roles, OWD, sharing rules",166),
   w("w2-c","read","Chapter 3: Users & the 4-layer security model","#ch-3","How Salesforce decides who sees what, and Apex security with USER_MODE"),
   w("w2-2","watch","Org-wide defaults & role hierarchy, explained",YT+"WM4abSN1ps4","Salesforce Makes Sense"),
   w("w2-3","watch","OWD, roles, sharing rules, manual & Apex sharing",YT+"0_D3HqAjp-s","Salesforce Makes Sense · Chapter 47"),
   w("w2-4","trail","Trailhead: User Management",TH+"modules/lex_implementation_user_setup_mgmt"),
   w("w2-5","trail","Trailhead: Data Security",TH+"modules/data_security","The core of this week. Do every unit."),
   w("w2-6","build","Lock down the Enrollment app","","OWD Private on Enrollment, a three-level role hierarchy, one criteria-based sharing rule, an 'Instructor' permission set. Test each change with Log in as"),
   w("w2-7","super","Superbadge: Access Governance",TH+"superbadges/superbadge_governing_access_sbu")
  ],
  iq:"A user can open an Account, but the Annual Revenue field is hidden for them and not for a colleague. Where do you look first, and why?"},
 {n:3,ph:"admin",title:"Automation with Flow",
  goal:"Build record-triggered, screen, scheduled and autolaunched flows, and know when to run before-save versus after-save.",
  plain:"A Flow is a robot that follows a recipe: when this happens, check that, then do this. Before-save flows tidy a record before it's stored; after-save flows go off and do things to other records.",
  note:"Workflow Rules and Process Builder reached end of support on Dec 31, 2025. Flow is the automation tool now. You only need to recognize the old ones when you meet them in older orgs.",
  items:[
   w("w3-1","watch","Introduction to Flow Builder · Day 1",YT+"og6WyT2Ry-Y","Apex Hours; continue with their Flow playlist if you like the style",23),
   w("w3-2","watch","Ultimate Salesforce Flow crash course",YT+"rTHJf8HvYyI","Salesforce Ben",62),
   w("w3-c","read","Chapter 4: Validation rules, Flow & approvals","#ch-4","Which tool when, the loop trap, enrollment automations"),
   w("w3-3","trail","Trail: Build Flows with Flow Builder",TH+"trails/build-flows-with-flow-builder"),
   w("w3-4","trail","Trailhead: Record-Triggered Flows",TH+"modules/record-triggered-flows"),
   w("w3-5","trail","Trailhead: Business Process Automation",TH+"modules/business_process_automation","Approval processes"),
   w("w3-6","read","The complete guide to Salesforce Flow",BEN+"introduction-salesforce-flow/","Salesforce Ben"),
   w("w3-7","read","10 mistakes architects make when scaling Flow",BEN+"10-mistakes-salesforce-architects-make-when-scaling-flow/","Loops with database calls, hard-coded Ids, missing fault paths"),
   w("w3-8","build","Automate enrollments","","Before-save flow sets Status; after-save flow emails the student; a screen flow to enrol; a scheduled flow that sends reminders; add a fault path"),
   w("w3-9","super","Superbadge: Flow Administration",TH+"superbadges/superbadge_flow_administration_sbu","Recommended in the official Admin exam guide")
  ],
  iq:"Before-save versus after-save record-triggered flow: when do you use each, and which one is faster?"},
 {n:4,ph:"admin",title:"Data management, reports & dashboards",
  goal:"Move data in and out safely (insert, update, upsert, delete, export) and turn it into reports people actually use.",
  plain:"The Import Wizard is carrying in a box by hand; Data Loader is the moving truck. An External ID is the barcode on each box that tells you which shelf it belongs on, so loading twice updates instead of duplicating.",
  items:[
   w("w4-1","watch","Admin Masterclass · 5:31:55 → 8:14:51",YT+"qN95TmywOko&t=19915s","Data management, Data Loader (insert, update, delete, export), command-line Data Loader",163),
   w("w4-c","read","Chapter 5: Data management, reports & dashboards","#ch-5","Import Wizard vs Data Loader, upsert with External IDs, report types"),
   w("w4-2","watch","Data Loader: upsert with an External ID",YT+"rhbESvOcTkI","Tech Trivia"),
   w("w4-7","watch","Reports & dashboards, step by step",YT+"PWs--9h_7MM","Salesforce Hulk"),
   w("w4-3","trail","Trailhead: Data Management",TH+"modules/lex_implementation_data_management"),
   w("w4-4","trail","Trailhead: Reports & Dashboards",TH+"modules/lex_implementation_reports_dashboards"),
   w("w4-5","build","Load 200 students by upsert","","Add an External ID field Student_Number__c, upsert the same CSV twice and confirm nothing duplicates; build a dashboard of seats by course"),
   w("w4-6","super","Superbadge: Report Administration for Agentforce Readiness",TH+"superbadges/superbadge_reports_admin_for_agentforce_readiness_sbu")
  ],
  iq:"Import Wizard or Data Loader for 80,000 Contacts? Give the reason, not just the answer."},
 {n:5,ph:"admin",title:"Sales Cloud: from lead to order",
  goal:"Walk a lead all the way to an order, and know which standard objects and features handle each step.",
  plain:"Sales Cloud is the shop floor: leads are strangers, accounts and contacts are the customer, opportunities are deals, and price books decide what everything costs.",
  items:[
   w("w5-c6","read","Chapter 6: Sales Cloud, lead to cash","#ch-6","Lead conversion, price books, quotes, orders"),
   w("w5-1","trail","Trailhead: Sales Cloud Basics",TH+"modules/sales-cloud-platform-quick-look","15 min overview"),
   w("w5-2","trail","Trailhead: Leads & Opportunities",TH+"modules/leads_opportunities_lightning_experience","Lead conversion, sales process, Path"),
   w("w5-9","watch","Opportunities, price books & quotes (full demo)",YT+"4pM7B45D88E","Salesforce Hulk"),
   w("w5-b6","build","Lead to order in your org","","Web-to-Lead form → convert → products from a custom price book → synced quote → Closed Won → order")
  ],
  iq:"What happens when you convert a lead? Which records can be created or updated?"},
 {n:6,ph:"admin",title:"Service Cloud & Agentforce basics",
  goal:"Follow a case from arrival to resolution, and cover the Agentforce part (8%) of the Admin exam.",
  plain:"Service Cloud is the help desk: channels bring problems in, routing sends them to the right person, timers keep promises, and knowledge answers them. Agentforce is an AI colleague who can work the same desk.",
  items:[
   w("w5-c7","read","Chapter 7: Service Cloud, case to resolution","#ch-7","Channels, routing, entitlements, knowledge"),
   w("w5-3","trail","Trailhead: Service Cloud Basics",TH+"modules/service-cloud-platform-quick-look"),
   w("w5-4","watch","What is Service Cloud? Beginner overview",YT+"lf8xz5VIEUI","CRM Tutorials Library · console, cases, knowledge, Omni-Channel"),
   w("w5-5","watch","Service Cloud training playlist","https://www.youtube.com/playlist?list=PLaGX-30v1lh1Vor_2zqmunB76TF96fTVH","Apex Hours · case management, escalation rules, queues"),
   w("w5-6","trail","Trailhead: Agentforce Basics",TH+"modules/einstein-copilot-basics"),
   w("w5-7","trail","Trailhead: New Agentforce Builder: Quick Look",TH+"modules/new-agentforce-builder-quick-look"),
   w("w5-8","build","Two business processes in your org","","Lead → convert → Opportunity with stages and a Path; Email-to-Case with an assignment rule, a queue and an escalation rule")
  ],
  iq:"Queue vs assignment rule vs Omni-Channel: what does each one do?"},
 {n:7,ph:"admin",title:"Admin review & practice",
  goal:"Consolidate Part A before the exam: find what you can't yet explain, and fix it.",
  plain:"A review week isn't lost time. Explaining ideas out loud and rebuilding labs without help is where knowledge turns into understanding. A good moment to start project a1 if you want a portfolio piece.",
  note:"Stay here as long as you need. If a topic still feels shaky, reopen its chapter rather than moving on.",
  items:[
   w("r7-1","quiz","Admin interview tab and module quiz","#interview-admin","Answer out loud first; tick what you can explain without notes"),
   w("r7-2","do","Redo the labs of your two weakest chapters from scratch","","Without looking at the steps, then compare"),
   w("r7-3","super","Finish any Admin superbadge you skipped","#trailhead","Object Relationships, Access Governance, Flow Administration"),
   w("r7-4","do","Explain three ideas out loud in your own words","","4-layer security, before- vs after-save flows, Lookup vs Master-Detail; ask an AI tutor such as Claude to grade you"),
   w("r7-5","trail","Trail: Admin Intermediate (only the modules you need)",TH+"trails/force_com_admin_intermediate")
  ],
  iq:"Explain the difference between a role and a profile to a new admin in two sentences."},
 {n:8,ph:"admin",title:"Admin exam: practise, then book",exam:"admin",
  goal:"Take timed practice exams until you're consistently above 80%, then book and sit the Platform Administrator exam.",
  plain:"Exam week is about finding gaps, not learning new topics. Every wrong practice answer goes into a mistakes list you reread the day before.",
  items:[
   w("w6-1","read","Official exam guide: Platform Administrator",GUIDE_ADMIN,"Read the outline line by line and mark anything you can't explain"),
   w("w6-2","trail","Trailmix: Prepare for Your Platform Administrator Certification",TM_ADMIN),
   w("w6-3","read","Platform Administrator guide & tips",BEN+"salesforce-administrator-certification/","Salesforce Ben"),
   w("w6-4","do","Two full timed practice exams (aim for 80%+)","https://focusonforce.com/","Focus on Force is the most-used paid option; review every wrong answer"),
   w("w6-5","do","Book the exam when you're ready",BOOK,"Online proctored or at a test centre; pick a date about two weeks out"),
   w("w6-6","exam","Sit the Platform Administrator exam","","Book it once you score 80%+ on two timed practice exams. Pass mark 68%: 41 of 60 scored questions")
  ],
  iq:"A user can't see a record that their manager can. Walk me through how you'd troubleshoot it."},
 {n:9,ph:"dev",title:"Your developer toolkit",
  goal:"Set up VS Code, the Salesforce CLI and Git, and move your Part A work into source control.",
  plain:"Before writing code, set up the workbench: an editor, a command line that talks to your org, and Git so every change has a history you can return to.",
  items:[
   w("w7-c8","read","Chapter 8: Your developer toolkit","#ch-8","VS Code, Salesforce CLI, Git, debug logs, deployment"),
   w("w7-5","do","Set up VS Code + Salesforce CLI",TH+"modules/sfdx_app_dev","Trailhead: App Development with Salesforce DX"),
   w("w7-8","watch","Set up VS Code for Salesforce",YT+"F7c0RGqiqfw","TechCeaser"),
   w("w7-9","watch","Git & GitHub crash course",YT+"RGOj5yH7evk","freeCodeCamp · branches, commits, pull requests"),
   w("w7-10","trail","Trailhead: Git and GitHub Basics",TH+"modules/git-and-git-hub-basics"),
   w("n9-b","build","Put the Enrollment app in Git and deploy it from VS Code","","Retrieve your Part A work, commit, push to GitHub, deploy one change from the CLI")
  ],
  iq:"Change sets vs the Salesforce CLI with Git: what's the difference, and why does it matter?"},
 {n:10,ph:"dev",title:"Apex basics, SOQL, SOSL & DML",
  goal:"Read and write simple Apex classes, collections and queries without copying from a forum.",
  plain:"Clicks cover most needs. Apex covers the rest: you write the recipe yourself. SOQL is asking the database a question; DML is writing the answer back.",
  items:[
   w("w7-1","watch","Developer Masterclass · 0:00 → 2:01:19",YT+"NjQdXoNriV0","Jeet Singh: data types, List/Set/Map, Developer Console, SOQL, SOSL, classes, DML",121),
   w("w7-c9","read","Chapter 9: Apex & SOQL fundamentals","#ch-9","Collections, queries, DML, the Map pattern"),
   w("w7-2","watch","SOQL crash course in one hour",YT+"kw6SFQWQ11Q","SFDCFacts Academy",58),
   w("w7-3","trail","Trail: Developer Beginner",TH+"trails/force_com_dev_beginner"),
   w("w7-4","trail","Trailhead: Apex Basics & Database",TH+"modules/apex_database"),
   w("w7-6","read","Apex Recipes (official sample code)","https://github.com/trailheadapps/apex-recipes","Read three recipes a day; they show idiomatic, modern Apex"),
   w("w7-7","build","Write a CourseStats class","","A method that takes a Set<Id> of courses and returns Map<Id,Integer> enrollment counts using one aggregate SOQL query")
  ],
  iq:"SOQL versus SOSL: describe one situation where each is the right choice."},
 {n:11,ph:"dev",title:"Triggers & the order of execution",
  goal:"Write one trigger per object with a handler class, and recite the save order without notes.",
  plain:"Saving a record is an assembly line with fixed stations in a fixed order. Triggers and flows are workers standing at particular stations.",
  items:[
   w("w8-1","watch","Developer Masterclass · 2:01:19 → 4:29:23",YT+"NjQdXoNriV0&t=7279s","Trigger syntax, context variables, preventing recursion",148),
   w("w8-c10","read","Chapter 10: Triggers & the order of execution","#ch-10","Context variables, handler pattern, recursion"),
   w("w8-2","watch","Order of Execution, explained",YT+"ZJjuaBa_UaY","Salesforce Makes Sense"),
   w("w8-4","watch","The complete guide to Apex triggers (deeper dive)",YT+"ebbj8RG5_bk","Coding With The Force",130),
   w("w8-5","trail","Trailhead: Apex Triggers",TH+"modules/apex_triggers"),
   w("w8-6","read","Triggers and Order of Execution",DOC+"apexcode.meta/apexcode/apex_triggers_order_of_execution.htm","Apex Developer Guide. Print it."),
   w("w8-7","read","Apex trigger best practices","https://www.apexhours.com/apex-trigger-best-practices/","Apex Hours"),
   w("w8-8","read","Flow Builder vs. Apex",BEN+"salesforce-flow-builder-vs-apex/","Salesforce Ben · when to pick which"),
   w("w8-9","build","EnrollmentTrigger + handler","","One trigger, logic in a handler class, no SOQL or DML inside loops; prove it by inserting 200 records at once")
  ],
  iq:"Walk me through what happens, in order, when a user clicks Save on a record."},
 {n:12,ph:"dev",title:"Bulkification & governor limits",
  goal:"Make every piece of code you've written bulk-safe, and prove it with a 200-record test.",
  plain:"The tower's water quota from Chapter 1, in practice: carry buckets, not cups. One query for the whole batch, one write at the end.",
  items:[
   w("w8-c11","read","Chapter 11: Bulkification & governor limits","#ch-11","Why 200 records break naive code, and the fix"),
   w("w8-3","watch","Apex governor limits · Chapter 91",YT+"w32LJ3K-mKI","Salesforce Makes Sense"),
   w("w10-5","read","Apex governor limits (official table)",DOC+"salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm","Note which limits are higher in async"),
   w("n12-b","build","Prove your trigger is bulk-safe","","A test that inserts 200 records and asserts the number of queries (Chapter 11 lab)")
  ],
  iq:"Name three governor limits from memory and the design habit that keeps you under each."},
 {n:13,ph:"dev",title:"Test classes, debugging & deployment",
  goal:"Write meaningful tests (bulk, negative and permission-based) and move code between orgs with the CLI.",
  plain:"A test class is a crash-test dummy. You build fake data, crash your code into it, then inspect the dummy. Coverage only tells you the dummy was in the car, not that you checked it afterwards.",
  items:[
   w("w9-1","watch","The complete guide to Apex tests",YT+"zmO8TBMhb5M","Coding With The Force",105),
   w("w9-c12","read","Chapter 12: Testing & debugging Apex","#ch-12","Real assertions, bulk and negative tests, mocks, debug logs"),
   w("w9-2","trail","Trailhead: Apex Testing",TH+"modules/apex_testing"),
   w("w9-3","trail","Trailhead: Unit Testing on the Lightning Platform",TH+"modules/unit-testing-on-the-lightning-platform"),
   w("w9-4","read","Debugging, Testing, and Deploying Apex",DOC+"apexcode.meta/apexcode/apex_debug_test_deploy.htm","Apex Developer Guide"),
   w("w9-6","watch","Apex Replay Debugger in VS Code",YT+"iWXvnylWuR8","Coding With The Force · breakpoints on a debug log",26),
   w("w9-7","trail","Trailhead: Find and Fix Bugs with Apex Replay Debugger",TH+"modules/find-and-fix-bugs-with-apex-replay-debugger"),
   w("w9-5","build","Tests for your trigger","","@testSetup with a TestDataFactory, a 200-record bulk test, a negative test, System.runAs for a low-access user, and real assertions with the Assert class")
  ],
  iq:"An org has 90% code coverage and still breaks in production. What's probably wrong with its tests?"},
 {n:14,ph:"dev",title:"Asynchronous Apex",
  goal:"Pick the right async tool for a scenario and test it with Test.startTest and Test.stopTest.",
  plain:"Synchronous code is a waiter standing at your table until the kitchen finishes. Async gives you a buzzer instead: Future and Queueable are the buzzer, Batch is a catering order delivered in trays of 200, and Schedulable is a delivery booked for 2 a.m.",
  items:[
   w("w10-1","watch","Developer Masterclass · 4:29:23 → end",YT+"NjQdXoNriV0&t=16163s","Future, Queueable, Schedulable, Batch, Database.Stateful",190),
   w("w10-c13","read","Chapter 13: Asynchronous Apex","#ch-13","Future vs Queueable vs Batch vs Schedulable"),
   w("w10-2","watch","Asynchronous Apex masterclass",YT+"GHwTiB5GrgM","MyTutorialRack · Batch, Queueable and Future side by side"),
   w("w10-3","trail","Trailhead: Asynchronous Apex",TH+"modules/asynchronous_apex"),
   w("w10-4","trail","Trailhead: Platform Events Basics",TH+"modules/platform_events_basics"),
   w("w10-6","build","A nightly stats job","","A Batch class recalculates seats for every course, a Schedulable runs it at 2 a.m., with tests for both")
  ],
  iq:"Future method or Queueable? Give two reasons Queueable usually wins."},
 {n:15,ph:"dev",title:"Lightning Web Components: the basics",
  goal:"Build components that show data with @wire, take input, and talk to their parent.",
  plain:"An LWC is a Lego brick for the screen: its own HTML, its own JavaScript, snapped onto a page next to other bricks.",
  items:[
   w("w11-1","watch","Beginner's guide to Lightning Web Components",YT+"cMhWf7EwSSg","Coding With The Force"),
   w("w11-c14","read","Chapter 14: Lightning Web Components & Visualforce","#ch-14","Data down, events up; wire vs imperative; PDFs"),
   w("w11-2","watch","LWC Masterclass (free, ~90 lessons)","https://www.youtube.com/playlist?list=PLEKSN4V4WEnIHRFCGDxjnjIlVJsZuek12","Salesforce Makes Sense · skip the JavaScript chapters you already know"),
   w("w11-4","trail","Trailhead: Lightning Web Components Basics",TH+"modules/lightning-web-components-basics"),
   w("w11-7","read","LWC Recipes (official sample code)","https://github.com/trailheadapps/lwc-recipes")
  ],
  iq:"How do two sibling LWCs on the same page talk to each other?"},
 {n:16,ph:"dev",title:"LWC in depth + Visualforce",
  goal:"Call Apex imperatively, refresh cached data, use Lightning Message Service, and maintain Visualforce, including PDFs.",
  plain:"Visualforce is the older, server-rendered way of building pages, still alive in many orgs and the easiest way to make a PDF. Strong JavaScript makes everything in LWC easier.",
  items:[
   w("w11-5","trail","Trail: Build Lightning Web Components",TH+"trails/build-lightning-web-components"),
   w("n16-js","watch","Modern JavaScript for LWC (playlist)","https://www.youtube.com/playlist?list=PL1qNeQdVTMhF4AQWgvANx8o7PZyok8-X6","Salesforce Bolt · the JavaScript underneath LWC"),
   w("w11-3","watch","Visualforce: standard controllers",YT+"xTa78mZ1WE0","Chris Marquez"),
   w("w11-6","trail","Trailhead: Visualforce Basics",TH+"modules/visualforce_fundamentals"),
   w("w11-8","build","Seats card + PDF certificate","","An LWC on the Course page that wires seat counts, a button that calls Apex to enrol, a child-to-parent event; a Visualforce page with renderAs=\"pdf\" for a completion certificate")
  ],
  iq:"Wire vs imperative Apex: when do you use each?"},
 {n:17,ph:"dev",title:"Developer review & practice",
  goal:"Consolidate Part B before integration: rebuild from memory, explain out loud, fill the gaps.",
  plain:"Rebuilding something from memory shows exactly what you understood and what you only recognised. A good moment to start project d1 or d2.",
  note:"Stay here as long as you need; depth now makes integration much easier.",
  items:[
   w("r17-1","quiz","Developer interview tab and module quiz","#interview-dev","Answer out loud first"),
   w("r17-2","build","Rebuild the Enrollment trigger from memory, with tests","","Handler, bulk test, negative test, runAs; then compare with Chapters 10–12"),
   w("r17-3","trail","Trail: Build Apex Coding Skills",TH+"trails/build-apex-coding-skills","Extra Apex practice"),
   w("r17-4","trail","Trail: Developer Intermediate (modules you haven't done)",TH+"trails/force_com_dev_intermediate"),
   w("r17-5","do","Explain the save order and bulkification out loud","","Ask an AI tutor to play the interviewer")
  ],
  iq:"How would you make an existing trigger safe for a 50,000-record data load?"},
 {n:18,ph:"dev",title:"APIs, HTTP & Postman",
  goal:"Understand requests, responses and status codes, and test any API in Postman with variables and tests.",
  plain:"An API is a restaurant menu plus a waiter: you order from the list, and the kitchen stays hidden.",
  items:[
   w("w12-c15","read","Chapter 15: APIs, HTTP & Postman","#ch-15","Requests, responses, status codes; Postman collections and tests"),
   w("n18-api","watch","APIs for Beginners: how to use an API",YT+"WXsD0ZgxjRw","freeCodeCamp · the first hour is enough",60),
   w("w12-11","watch","Postman beginner's course",YT+"VywxIQ2ZXw4","freeCodeCamp · requests, collections, variables, tests"),
   w("w12-4","trail","Trailhead: API Basics",TH+"modules/api_basics"),
   w("w12-6","trail","Quick Start: Connect Postman to Salesforce",TH+"projects/quick-start-connect-postman-to-salesforce")
  ],
  iq:"401 vs 403: what's the difference, and what would you check for each?"},
 {n:19,ph:"dev",title:"Inbound: Salesforce APIs, OAuth & Apex REST",
  goal:"Let other systems into Salesforce safely: pick the right API and OAuth flow, and expose your own REST endpoint.",
  plain:"OAuth is the hotel front desk: instead of handing an app your master key (your password), it issues a key card that opens only certain doors and expires.",
  note:"Since Spring '26, creating new Connected Apps is switched off by default; External Client Apps replace them. Interviewers still say \"Connected App\", so know both names. PD1 barely tests integration, but almost every developer interview does.",
  items:[
   w("w12-1","watch","Salesforce integration crash course (100 min)",YT+"2myol9hI28c","SFDCFacts Academy",98),
   w("w12-c16","read","Chapter 16: Inbound: Salesforce APIs, OAuth & Apex REST","#ch-16","Which API, which OAuth flow, your own endpoint"),
   w("w12-2","watch","External Client App setup + REST testing in Postman",YT+"vgS1S8W0KoA","AITECHONE"),
   w("w12-3","watch","Client Credentials flow + Postman demo",YT+"GzwbnQgmMRY","Salesforce AI Champions"),
   w("w12-7","trail","Trailhead: External Client App Basics",TH+"modules/external-client-app-basics"),
   w("w12-8","read","OAuth authorization flows","https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5","Salesforce Help · Web Server (with PKCE), JWT Bearer, Client Credentials, Refresh Token"),
   w("w12-13","watch","Create a custom REST resource in Apex",YT+"nc5u-ss4Bm0","Coding With The Force")
  ],
  iq:"A nightly job on another server must push data into Salesforce with no human logged in. Which OAuth flow do you pick, and why?"},
 {n:20,ph:"dev",title:"Outbound: callouts & third-party APIs",
  goal:"Call third-party APIs from Salesforce with Named Credentials, async jobs, error handling and mocks.",
  plain:"Phoning a supplier from your shop: the number and password live in the manager's safe, and you never keep a customer waiting at the till while the supplier is on hold.",
  items:[
   w("w12-c17","read","Chapter 17: Outbound: callouts & third-party APIs","#ch-17","Named Credentials, error handling, async callouts, mocks"),
   w("w12-12","watch","Apex callouts with Named Credentials",YT+"VGLp6g5VRBo","Salesforce Developers · Mini Hacks"),
   w("w12-5","trail","Trailhead: Apex Integration Services",TH+"modules/apex_integration_services","REST and SOAP callouts, Apex web services, mocks"),
   w("w12-14","trail","Trailhead: External Services",TH+"modules/external-services","Call an API from Flow with no code"),
   w("w12-9","build","A two-way integration","","An Apex callout through a Named Credential to a public API; an @RestResource class for courses; call it from Postman with OAuth"),
   w("w12-10","super","Superbadge: Apex Callouts",TH+"superbadges/superbadge-apex-callouts-sbu")
  ],
  iq:"The API you call is down. Walk me through what your design does."},
 {n:21,ph:"dev",title:"Platform Developer exam: practise, then book",exam:"pd",
  goal:"Take timed practice exams until you're consistently above 80%, then book and sit the Platform Developer exam.",
  plain:"Same routine as Admin week: find gaps, fix them, keep a mistakes list. Expect lots of \"what does this code output?\" questions, so read code slowly.",
  items:[
   w("w13-1","read","Official exam guide: Platform Developer",GUIDE_PD),
   w("w13-2","trail","Trail: Study for the Platform Developer Exam",TH+"trails/platform-developer-i-certification-study-guide"),
   w("w13-3","trail","Trailmix: Prepare for Your Platform Developer Certification",TM_PD),
   w("w13-4","read","Platform Developer guide & tips",BEN+"platform-developer-certification-guide-tips/","Salesforce Ben"),
   w("w13-5","super","Superbadge: Apex Web Services",TH+"superbadges/superbadge-custom-api-sbu"),
   w("w13-6","do","Two full timed practice exams (aim for 80%+)","https://focusonforce.com/"),
   w("w13-7","exam","Sit the Platform Developer exam","","Book it once you score 80%+ on two timed practice exams. Pass mark 68%: 41 of 60 scored questions")
  ],
  iq:"with sharing vs WITH USER_MODE: what does each enforce?"},
 {n:22,ph:"dev",title:"Events, middleware & Slack",
  goal:"Design integrations that let systems fail independently: platform events, Change Data Capture, MuleSoft and Slack.",
  plain:"Point-to-point integration is phone calls; event-driven integration is a radio station: Salesforce announces once, and every system that cares is listening.",
  note:"Want to go deeper into integration? The optional MuleSoft weeks (31–34) build directly on this one.",
  items:[
   w("w14-c18","read","Chapter 18: Events, middleware & Slack","#ch-18","Integration patterns, Platform Events, CDC, MuleSoft, Slack"),
   w("w14-10","watch","Platform Events vs Change Data Capture",YT+"JO511z7vu0s","SFDC with DC"),
   w("w14-11","trail","Trailhead: Change Data Capture Basics",TH+"modules/change-data-capture"),
   w("w14-12","watch","Slack actions in Salesforce Flow",YT+"TIJh8eRxcEo","Salesforce Developers · Mini Hacks"),
   w("w14-13","watch","MuleSoft from Start: a beginner's guide","https://www.youtube.com/playlist?list=PLb61lESgk6hhqwnhkIlyhbgra4kPZKc9x","ProstDev · start with Session 2, API-led connectivity")
  ],
  iq:"Platform Events vs Change Data Capture: when do you use each?"},
 {n:23,ph:"clouds",title:"Data 360",
  goal:"Explain the Data 360 pipeline end to end (20% of the Agentforce exam): ingest, harmonize, unify, activate.",
  plain:"Data 360 is a translator's desk: it pulls customer data from many systems, maps it into one shared language, and works out that 'A. Rao' in the web shop and 'Asha Rao' at the help desk are the same person.",
  note:"Data Cloud was renamed Data 360 in October 2025; older videos use the old name.",
  items:[
   w("w14-c19","read","Chapter 19: Data 360","#ch-19","Ingest, harmonize, unify, activate, ground AI"),
   w("w14-1","watch","Data streams, DLOs & DMOs in Data 360",YT+"fx7C8KAjVqE","Peoplewoo Skills · continue with their Data 360 playlist"),
   w("w14-2","watch","Data Cloud crash course: identity resolution & insights",YT+"wvYTibJllvs","Salesforce AI Champions"),
   w("w14-3","trail","Trailhead: Data 360-Powered Experiences",TH+"modules/data-cloud-powered-experiences"),
   w("w14-4","trail","Trailhead: Data and Identity in Data 360",TH+"modules/data-and-identity-in-salesforce-cdp","Data model objects and identity resolution"),
   w("w14-5","trail","Trailhead: Data 360 with Zero Copy",TH+"modules/data-cloud-with-zero-copy"),
   w("w14-6","trail","Trailhead: Agentforce Data Library Basics",TH+"modules/agentforce-data-library-basics","Chunking, search indexes and retrievers in plain terms")
  ],
  iq:"What does identity resolution do, and why does an AI agent care about it?"},
 {n:24,ph:"clouds",title:"Revenue Cloud & CPQ",
  goal:"Understand quote-to-cash (catalog, configuration, pricing, quotes, orders, billing) in Salesforce CPQ and the native Revenue Cloud.",
  plain:"Revenue Cloud is the quoting and billing counter: what to sell, at what price, on what contract, billed when.",
  note:"Names keep changing: Revenue Cloud was briefly Agentforce Revenue Management, and older material says RLM or Revenue Cloud Advanced. Salesforce CPQ is the older managed package.",
  items:[
   w("w14-c20","read","Chapter 20: Revenue Cloud vs Salesforce CPQ","#ch-20","Catalog, pricing, quote to cash"),
   w("w14-7","watch","Introduction to Revenue Cloud: CPQ & DRO",YT+"kNL-9njYHk4","Apex Hours"),
   w("w14-8","watch","Revenue Cloud Advanced vs. Salesforce CPQ",YT+"bdO2q8JAzog","Redtag"),
   w("w14-9","trail","Trailhead: Revenue Cloud foundations",TH+"modules/revenue-lifecycle-management-foundations")
  ],
  iq:"What's a price waterfall, and why is it better than discount logic in Apex?"},
 {n:25,ph:"ai",title:"Agentforce: agents, subagents, actions & Agent Script",
  goal:"Build an agent in the new Agentforce Builder, add a custom topic with Flow and Apex actions, and make parts of it deterministic with Agent Script.",
  plain:"An agent is a new employee. Topics are the jobs they're allowed to do, instructions are their training notes, actions are the tools on their desk (a Flow, an Apex method, a prompt), and the reasoning engine is their judgement about which tool to use. Agent Script is the part of the job description that says \"always do these steps in this order\".",
  items:[
   w("w15-c21","read","Chapter 21: Agentforce agents, subagents & actions","#ch-21","Reasoning loop, deterministic actions, the Trust Layer"),
   w("w15-1","watch","Your complete guide to creating an agent",YT+"SngMdYfZ3TU","Salesforce Ben"),
   w("w15-2","watch","Introduction to Agent Script: the new Agentforce Builder",YT+"vNkYskZ0F4E","Salesforce Dev"),
   w("w15-3","watch","Agentforce agents: concepts, use cases and demo",YT+"6uwqMLePaP8","Pratima"),
   w("w15-4","watch","Building deterministic agents with Agent Script",YT+"UlM8pilzqig","Code With Sally"),
   w("w15-5","trail","Trail: Become an Agentblazer Champion 2026",TH+"trails/become-an-agentblazer-champion-2026"),
   w("w15-6","trail","Trailhead: Agent Script Basics",TH+"modules/agent-script-basics"),
   w("w15-7","trail","Trailhead: The Einstein Trust Layer",TH+"modules/the-einstein-trust-layer"),
   w("w15-8","build","An enrollment helper agent","","An employee agent with a topic 'Enrollment help'; actions: your enrol Flow and an @InvocableMethod that checks seats"),
   w("w15-9","super","Superbadge: Apex for Agentforce",TH+"superbadges/superbadge-apex-for-agentforce")
  ],
  iq:"Explain topics, instructions and actions to a non-technical manager in under a minute."},
 {n:26,ph:"ai",title:"Prompt Builder, grounding & testing",
  goal:"Create each prompt template type, ground it (merge fields, Flow, Apex, retrievers), test agents in Testing Center, and move both to production.",
  plain:"A prompt template is a mail-merge letter for an AI: fixed wording with blanks filled from your records, so every answer is grounded in real data instead of guesses.",
  items:[
   w("w16-c22","read","Chapter 22: Prompt Builder, grounding & testing","#ch-22","Template types, grounding, Trust Layer, Testing Center"),
   w("w16-1","watch","Prompt Builder & prompt templates: complete guide",YT+"4AXQ4zI_ebY","SalesforceFAQs"),
   w("w16-2","watch","Prompt templates with agent actions",YT+"WfUcPmdyxJs","Salesforce Hulk"),
   w("w16-3","watch","Agentforce 3.0 (2026): agents, prompt templates & Agent Script",YT+"25RXCHZknb0","Salesforce Dev"),
   w("w16-4","trail","Trailhead: Prompt Builder Basics",TH+"modules/prompt-builder-basics"),
   w("w16-5","trail","Trailhead: Agentforce Testing Center",TH+"modules/agentforce-agent-testing"),
   w("w16-6","trail","Trailhead: Data 360-Powered Agentforce",TH+"modules/data-cloud-powered-agentforce","RAG, Data Library, guardrails"),
   w("w16-7","trail","Trail: Become an Agentblazer Innovator 2026",TH+"trails/become-an-agentblazer-innovator-2026"),
   w("w16-8","super","Superbadge: Prompt Builder Templates",TH+"superbadges/superbadge_prompt_builder_templates_sbu"),
   w("w16-9","super","Superbadge: Agentforce Service Agents",TH+"superbadges/superbadge-agentforce-service-agents")
  ],
  iq:"Your service agent invents refund rules. Name three ways to stop it."},
 {n:27,ph:"ai",title:"Agentforce review & practice",
  goal:"Consolidate Data 360 and Agentforce before the exam: finish one agent properly and explain every part of it.",
  plain:"AI Agents is 35% of the exam, and building one agent end to end teaches more than any number of videos. A good moment to start project g2.",
  note:"Stay here as long as you need.",
  items:[
   w("r27-1","quiz","Agentforce & Data 360 interview tab and module quiz","#interview-ai","Answer out loud first"),
   w("r27-2","build","Finish one agent end to end with a Testing Center suite","","Chapter 21's enrollment agent or project g2; record the pass rate"),
   w("r27-3","do","Explain grounding, subagents and the Trust Layer out loud","","Ask an AI tutor to grade your explanation")
  ],
  iq:"How would you test an agent before letting customers use it?"},
 {n:28,ph:"ai",title:"Agentforce Specialist exam: practise, then book",exam:"afs",
  goal:"Take timed practice exams until you're consistently above 85% (the pass mark is 72%), then book and sit the exam.",
  plain:"The AI Agents section is 35% of this exam, so spend the most time there. Know which tool solves which problem: topic, action, prompt template, retriever, Testing Center.",
  items:[
   w("w17-1","read","Official exam guide: Agentforce Specialist",GUIDE_AFS),
   w("w17-2","watch","Complete guide to the Agentforce Specialist exam",YT+"jbqQPedm_lk","Salesforce Ben"),
   w("w17-3","read","Agentforce Specialist guide & tips",BEN+"salesforce-agentforce-specialist-certification-guide-tips/","Salesforce Ben"),
   w("w17-4","super","Superbadge: Advanced Agentforce Flow Administration",TH+"superbadges/superbadge-advanced-agentforce-flow-administration"),
   w("w17-5","trail","Trail: Become an Agentblazer Legend 2026 (stretch)",TH+"trails/become-an-agentblazer-legend-2026"),
   w("w17-6","do","Two timed practice exams (aim for 85%+)","","The pass mark is higher here"),
   w("w17-7","exam","Sit the Agentforce Specialist exam","","Book it once you score 85%+ on two timed practice exams. Pass mark 72%: 44 of 60 scored questions"),
   w("w17-8","watch","Agentforce interview Q&A 2026",YT+"yArgihEsG1s","iTV · 33 questions for admins and developers")
  ],
  iq:"When would you build an Employee agent rather than a Service agent?"},
 {n:29,ph:"finish",title:"OmniStudio & the wider platform",
  goal:"Know OmniStudio's building blocks and what every other cloud is for, for interviews and Industries roles.",
  plain:"Salesforce is a shopping mall: most shops share one building (the core platform), and a few neighbours have their own buildings connected by walkways.",
  items:[
   w("w16-c23","read","Chapter 23: OmniStudio & the wider Salesforce map","#ch-23","FlexCards, OmniScripts, Integration Procedures; every other cloud"),
   w("w16-10","watch","Getting started with OmniStudio",YT+"VpGLSTgrT9c","Salesforce Apex Hours · then their OmniStudio beginner playlist"),
   w("w16-11","trail","Trailhead: OmniStudio Basics",TH+"modules/omnistudio-basics"),
   w("n29-exp","watch","Experience Cloud: zero to hero",YT+"5oGQ3kQQH94","Salesforce Makes Sense · 26% of sampled job ads")
  ],
  iq:"When would you use OmniStudio instead of Flow or LWC?"},
 {n:30,ph:"finish",title:"Portfolio & interviews",
  goal:"Keep these days as buffer for a retake, then make your work visible.",
  plain:"Certifications open the door; being able to talk through something you built gets you hired.",
  items:[
   w("w18-1","do","Push the Enrollment app to GitHub with a README","","Data model diagram, screenshots, what each trigger, flow and agent does"),
   w("w18-2","do","Update résumé and LinkedIn","","Three certifications, superbadges, the project link"),
   w("w18-3","do","45-minute mock interview with Claude","","Scenario questions across every topic in this plan"),
   w("w18-4","watch","Order of Execution with interview questions",YT+"r0Jk5E1ET_0","Force Fellow · final revision")
  ],
  iq:"Tell me about something you built in Salesforce, the hardest problem in it, and what you'd do differently."},
 {n:31,ph:"extra",title:"MuleSoft 1: what it is and how it fits",optional:true,
  goal:"Understand Anypoint Platform and API-led connectivity, and design your first API.",
  plain:"A hub airport for data: each system connects once, and every app reuses those connections.",
  items:[
   w("mule-c24","read","Chapter 24: MuleSoft 1: what it is and how it fits","#ch-24","Anypoint Platform, API-led connectivity, Apex callout vs MuleSoft"),
   w("m31-1","watch","MuleSoft from Start: a beginner's guide","https://www.youtube.com/playlist?list=PLb61lESgk6hhqwnhkIlyhbgra4kPZKc9x","ProstDev playlist"),
   w("m31-2","trail","Trail: MuleSoft: Design and Manage APIs with Anypoint Platform",TH+"trails/drive-success-with-mulesoft-anypoint-platform"),
   w("m31-3","trail","Trailhead: Anypoint Platform Basics",TH+"modules/anypoint-platform-basics"),
   w("m31-4","do","Start an Anypoint Platform free trial","https://anypoint.mulesoft.com/login/signup","Only when you can spend the next few weeks on MuleSoft: the trial has a time limit"),
   w("m31-5","build","Design the Course API spec and publish it to Exchange","#ch-24-example","Chapter 24 lab")
  ],
  iq:"When would you choose MuleSoft over an Apex callout?"},
 {n:32,ph:"extra",title:"MuleSoft 2: your first Mule app",optional:true,
  goal:"Build, test and deploy a Mule API over your Salesforce data, with DataWeave.",
  plain:"A Mule app is a conveyor belt: each request is a box, each station does one job, and DataWeave repacks the contents.",
  items:[
   w("mule-c25","read","Chapter 25: MuleSoft 2: your first Mule app","#ch-25","Flows, connectors, DataWeave, error handling, MUnit, CloudHub 2.0"),
   w("m32-1","watch","Get started with Anypoint Code Builder",YT+"vby2rMlUCf0","MuleSoft Videos"),
   w("m32-2","watch","Build your first Hello Mule application",YT+"KkmLvZ20rf8","MuleSoft Videos"),
   w("m32-3","watch","Getting started with DataWeave",YT+"erJrQ_DEC9o","Between Two Mules"),
   w("m32-4","do","Ten transformations in the DataWeave Playground","https://dataweave.mulesoft.com/learn/playground","map, filter, groupBy, reduce, default"),
   w("m32-5","build","Build and deploy the Course API over Salesforce","#ch-25-example","Chapter 25 lab")
  ],
  iq:"On Error Continue vs On Error Propagate?"},
 {n:33,ph:"extra",title:"MuleSoft 3: Salesforce + MuleSoft in production",optional:true,
  goal:"Build a two-way, idempotent sync with events, batch processing and monitoring.",
  plain:"A courier company: parcels leave Salesforce all day, couriers pick them up, and tracking numbers stop double deliveries.",
  items:[
   w("mule-c26","read","Chapter 26: MuleSoft 3: Salesforce + MuleSoft in production","#ch-26","Events, sync, batch, idempotency, policies, monitoring"),
   w("m33-1","watch","Connect your Salesforce org to MuleSoft",YT+"5yl-DC5wu1U","Salesforce Developers"),
   w("m33-2","watch","How to connect Salesforce to MuleSoft, step by step",YT+"EpqdcP_E7Wo","CRM Tutorials Library"),
   w("m33-3","trail","Trailhead: Deploy and Manage APIs with Anypoint Platform",TH+"modules/anypoint-platform-deployment-and-management-of-apis"),
   w("m33-4","build","Sync Accounts between Salesforce and a database","#ch-26-example","Chapter 26 lab")
  ],
  iq:"How do you avoid duplicates in an integration?"},
 {n:34,ph:"extra",title:"MuleSoft practice & certification",optional:true,
  goal:"Turn the track into a portfolio project and decide whether to book MuleSoft Developer.",
  plain:"One working, documented API on GitHub is worth more than three more tutorials.",
  items:[
   w("m34-1","build","Project m1: Course catalogue API, end to end","#project-m1","Spec, implementation, policies, tests, README"),
   w("m34-2","quiz","MuleSoft interview tab and quiz","#interview-mule"),
   w("m34-3","read","Salesforce Certified MuleSoft Developer: decide whether to book it","https://trailhead.salesforce.com/credentials/mulesoftdeveloperi")
  ],
  iq:"Walk me through the API-led design of an order process you built."}
];

var EXAMS=[
 {key:"admin",ph:"admin",name:"Platform Administrator",week:8,item:"w6-6",after:"after Part A",pass:"80%"},
 {key:"pd",ph:"dev",name:"Platform Developer",week:21,item:"w13-7",after:"after Chapter 17",pass:"80%"},
 {key:"afs",ph:"ai",name:"Agentforce Specialist",week:28,item:"w17-7",after:"after Agentforce",pass:"85%"}
];

var CERTS=[
 {ph:"admin",name:"Salesforce Certified Platform Administrator",week:8,
  facts:[["60","scored questions"],["105","minutes"],["68%","to pass (41/60)"],["$200","retake $100"],["None","prerequisite"]],
  weights:[["Data and Analytics Management",17],["Configuration and Setup",15],["Object Manager and Lightning App Builder",15],["Automation",15],["Sales and Marketing Applications",10],["Service and Support Applications",10],["Productivity and Collaboration",10],["Agentforce",8]],
  plain:"Can you set up and run an org: users and access, data model, automation, reports, and the basics of Sales Cloud, Service Cloud and Agentforce?",
  links:[["Official exam guide",GUIDE_ADMIN],["Trailmix: Prepare for Your Platform Administrator Certification",TM_ADMIN],["Superbadge: Object Relationships (officially recommended)",TH+"superbadges/superbadge-object-relationships-sbu"],["Superbadge: Flow Administration (officially recommended)",TH+"superbadges/superbadge_flow_administration_sbu"],["Salesforce Ben: guide & tips",BEN+"salesforce-administrator-certification/"],["Credential page","https://trailhead.salesforce.com/credentials/administrator"]]},
 {ph:"dev",name:"Salesforce Certified Platform Developer (still called PD1)",week:21,
  facts:[["60","scored questions"],["105","minutes"],["68%","to pass (41/60)"],["$200","retake $100"],["None","Admin recommended"]],
  weights:[["Process Automation and Logic",28],["Developer Fundamentals",27],["User Interface",25],["Testing, Debugging, and Deployment",20]],
  plain:"Can you write Apex, SOQL and triggers that respect governor limits, build LWCs, choose clicks versus code correctly, and test and deploy your work? Integration design is officially out of scope.",
  links:[["Official exam guide",GUIDE_PD],["Trail: Study for the Platform Developer Exam",TH+"trails/platform-developer-i-certification-study-guide"],["Trailmix: Prepare for Your Platform Developer Certification",TM_PD],["Salesforce Ben: guide & tips",BEN+"platform-developer-certification-guide-tips/"],["Credential page","https://trailhead.salesforce.com/credentials/platformdeveloperi"]]},
 {ph:"ai",name:"Salesforce Certified Agentforce Specialist",week:28,
  facts:[["60","scored questions"],["105","minutes"],["72%","to pass (44/60)"],["$200","retake $100"],["None","prerequisite"]],
  weights:[["AI Agents",35],["Prompt Engineering",20],["Data 360 Fundamentals",20],["Testing, Deployment, and Maintenance",10],["Governance and Observability",10],["Multi-Agent Orchestration",5]],
  plain:"Can you design and build agents and prompt templates, ground them in Data 360, test them, deploy them, and govern them? No coding is expected, but knowing Flow and Apex actions helps a lot.",
  links:[["Official exam guide (aligned to Spring '26)",GUIDE_AFS],["Agentblazer status (officially recommended)","https://trailhead.salesforce.com/agentblazer"],["Salesforce Ben: guide & tips",BEN+"salesforce-agentforce-specialist-certification-guide-tips/"],["Credential page","https://trailhead.salesforce.com/credentials/agentforcespecialist"]]}
];

var TRAILS=[
 ["W0","Salesforce Platform Basics (module)",TH+"modules/starting_force_com","Architecture, metadata, multitenancy","orient"],
 ["W1–6","Admin Beginner",TH+"trails/force_com_admin_beginner","Optional companion: pick modules matching the week","admin"],
 ["W1–7","Admin Intermediate",TH+"trails/force_com_admin_intermediate","Optional companion for security, data and reports","admin"],
 ["W3","Build Flows with Flow Builder",TH+"trails/build-flows-with-flow-builder","","admin"],
 ["W10","Developer Beginner",TH+"trails/force_com_dev_beginner","","dev"],
 ["W10–17","Build Apex Coding Skills",TH+"trails/build-apex-coding-skills","Extra practice if Apex feels shaky","dev"],
 ["W11–17","Developer Intermediate",TH+"trails/force_com_dev_intermediate","Triggers, testing, async, integration","dev"],
 ["W16","Build Lightning Web Components",TH+"trails/build-lightning-web-components","","dev"],
 ["W21","Study for the Platform Developer Exam",TH+"trails/platform-developer-i-certification-study-guide","","dev"],
 ["W25","Become an Agentblazer Champion 2026",TH+"trails/become-an-agentblazer-champion-2026","","ai"],
 ["W26","Become an Agentblazer Innovator 2026",TH+"trails/become-an-agentblazer-innovator-2026","","ai"],
 ["W28","Become an Agentblazer Legend 2026",TH+"trails/become-an-agentblazer-legend-2026","Stretch goal","ai"]
];

var SUPERBADGES=[
 ["W1","Object Relationships",TH+"superbadges/superbadge-object-relationships-sbu","Data model; recommended by the Admin exam guide","admin"],
 ["W2","Access Governance",TH+"superbadges/superbadge_governing_access_sbu","Profiles, permission sets, sharing","admin"],
 ["W3","Flow Administration",TH+"superbadges/superbadge_flow_administration_sbu","Recommended by the Admin exam guide","admin"],
 ["W3 · extra","Scheduled Flow and Subflow",TH+"superbadges/superbadge_scheduled_and_subflows_sbu","If Flow is clicking, do this too","admin"],
 ["W3 · extra","Approval Process Management",TH+"superbadges/superbadge_ap_management_sbu","","admin"],
 ["W4","Report Administration for Agentforce Readiness",TH+"superbadges/superbadge_reports_admin_for_agentforce_readiness_sbu","","admin"],
 ["W20","Apex Callouts",TH+"superbadges/superbadge-apex-callouts-sbu","REST and SOAP callouts, mocks","dev"],
 ["W21","Apex Web Services",TH+"superbadges/superbadge-custom-api-sbu","Expose your own REST API","dev"],
 ["W25","Apex for Agentforce",TH+"superbadges/superbadge-apex-for-agentforce","Invocable Apex as agent actions","ai"],
 ["W26","Prompt Builder Templates",TH+"superbadges/superbadge_prompt_builder_templates_sbu","~1 h 40 min","ai"],
 ["W26","Agentforce Service Agents",TH+"superbadges/superbadge-agentforce-service-agents","Built in the new Agentforce Builder","ai"],
 ["W28","Advanced Agentforce Flow Administration",TH+"superbadges/superbadge-advanced-agentforce-flow-administration","Flow-powered agent actions","ai"]
];

var TEACHERS=[
 ["Jeet Singh","Your spine for Admin and Apex. The Admin Masterclass 2026 (11 h) is the video you're already on; the Developer Masterclass 2026 (7.7 h) continues it. The roadmap gives you exact start and stop times each week.",[["Admin Masterclass",YT+"qN95TmywOko"],["Developer Masterclass",YT+"NjQdXoNriV0"]]],
 ["Salesforce Makes Sense","Short, clear concept videos. A free 100+ lesson developer course and a ~90 lesson LWC course. Best when a concept won't click.",[["Developer course",YT+"_oUFegBjxaU"],["LWC course","https://www.youtube.com/playlist?list=PLEKSN4V4WEnIHRFCGDxjnjIlVJsZuek12"]]],
 ["Coding With The Force","Long, thorough developer deep dives: triggers, tests, LWC. Watch after you know the basics.",[["Apex triggers",YT+"ebbj8RG5_bk"],["Apex tests",YT+"zmO8TBMhb5M"]]],
 ["Salesforce Apex Hours","Community sessions on almost everything: Flow, LWC, CPQ, Revenue Cloud, Service Cloud playlists.",[["Flow playlist","https://www.youtube.com/playlist?list=PLaGX-30v1lh3dlreTdtIPAf6hQoH0Gi2o"],["CPQ playlist","https://www.youtube.com/playlist?list=PLaGX-30v1lh1ze_DWRkHBlATk7MW5jkS3"]]],
 ["SFDCFacts Academy","Tight crash courses: integration in 100 minutes, SOQL in an hour, LWC in 100 minutes.",[["Integration",YT+"2myol9hI28c"],["LWC",YT+"bLyAsIeDZtw"]]],
 ["Salesforce Ben","Flow, Agentforce and exam guides, with articles to match most videos.",[["Flow crash course",YT+"rTHJf8HvYyI"],["Creating an agent",YT+"SngMdYfZ3TU"]]],
 ["freeCodeCamp","Not Salesforce-specific, but the clearest free courses on APIs, Postman and Git, the tools every Salesforce developer uses daily.",[["APIs for beginners",YT+"WXsD0ZgxjRw"],["Postman course",YT+"VywxIQ2ZXw4"],["Git crash course",YT+"RGOj5yH7evk"]]],
 ["Salesforce Developers","The official channel. Short Quick Takes and Mini Hacks videos on callouts, Named Credentials, Slack actions and debugging.",[["REST callouts",YT+"DLwB4MEZ6yI"],["Replay Debugger",YT+"dNBsYLfI1nk"]]]
];

var ARTICLES=[
 ["Salesforce Ben — The 6 types of relationships in Salesforce",BEN+"relationships-in-salesforce/"],
 ["Salesforce Ben — The complete guide to Salesforce Flow",BEN+"introduction-salesforce-flow/"],
 ["Salesforce Ben — 10 mistakes architects make when scaling Flow",BEN+"10-mistakes-salesforce-architects-make-when-scaling-flow/"],
 ["Salesforce Ben — Salesforce Flow Builder vs. Apex",BEN+"salesforce-flow-builder-vs-apex/"],
 ["Salesforce Ben — Apex vs. Flow: code vs. clicks",BEN+"apex-vs-flow-code-vs-clicks/"],
 ["Salesforce Ben — How many flows should you have per object?",BEN+"how-many-flows-should-you-have-per-object/"],
 ["Salesforce Ben — Data Cloud renamed Data 360",BEN+"salesforce-data-cloud-renamed-to-data-360-as-part-of-agentforce-360/"],
 ["Salesforce Ben — Master Agentforce for free: training resources",BEN+"master-agentforce-free-training-resources-certifications-and-hands-on-guides/"],
 ["Salesforce Ben — Salesforce certification pathways 2026",BEN+"salesforce-certification-pathways/"],
 ["Apex Hours — Apex trigger best practices","https://www.apexhours.com/apex-trigger-best-practices/"],
 ["SFDC99 (David Liu) — Apex for people who have never coded","https://www.sfdc99.com/"],
 ["Salesforce Admins blog — exam update explained","https://admin.salesforce.com/blog/2026/what-the-salesforce-certified-platform-administrator-exam-update-means-for-admins"],
 ["Salesforce Architects — Record-triggered automation decision guide","https://architect.salesforce.com/decision-guides/trigger-automation"]
];

var DOCS=[
 ["Apex Developer Guide",DOC+"apexcode.meta/apexcode/apex_dev_guide.htm"],
 ["Triggers and Order of Execution",DOC+"apexcode.meta/apexcode/apex_triggers_order_of_execution.htm"],
 ["Apex Transactions and Governor Limits",DOC+"apexcode.meta/apexcode/apex_limits_intro.htm"],
 ["Apex governor limits table",DOC+"salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm"],
 ["SOQL and SOSL Reference",DOC+"soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm"],
 ["Security Tips for Apex and Visualforce",DOC+"apexcode.meta/apexcode/pages_security_tips_intro.htm"],
 ["Lightning Web Components Developer Guide","https://developer.salesforce.com/docs/component-library/documentation/en/lwc"],
 ["Visualforce Developer Guide",DOC+"pages.meta/pages/pages_intro.htm"],
 ["Platform Events Developer Guide",DOC+"platform_events.meta/platform_events/platform_events_intro.htm"],
 ["REST API Developer Guide",DOC+"api_rest.meta/api_rest/intro_rest.htm"],
 ["OAuth authorization flows","https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5"],
 ["Integration Patterns and Practices",DOC+"integration_patterns_and_practices.meta/integration_patterns_and_practices/integ_pat_intro_overview.htm"],
 ["Change Data Capture Developer Guide",DOC+"change_data_capture.meta/change_data_capture/cdc_intro.htm"],
 ["Object Reference",DOC+"object_reference.meta/object_reference/sforce_api_objects_concepts.htm"]
];

var TOOLS=[
 ["Developer Edition org (free)","https://developer.salesforce.com/signup"],
 ["VS Code + Salesforce Extension Pack","https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode"],
 ["Salesforce CLI (sf)","https://developer.salesforce.com/tools/salesforcecli"],
 ["Data Loader","https://developer.salesforce.com/tools/data-loader"],
 ["Postman: Salesforce Developers workspace","https://www.postman.com/salesforce-developers"],
 ["Postman app (free)","https://www.postman.com/downloads/"],
 ["Workbench (browser API explorer)","https://workbench.developerforce.com/"],
 ["Git","https://git-scm.com/downloads"]
];
var CODE=[
 ["Apex Recipes","https://github.com/trailheadapps/apex-recipes"],
 ["LWC Recipes","https://github.com/trailheadapps/lwc-recipes"]
];
var PAPERS=[
 ["ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al., 2022): the think → act → observe loop agent reasoning engines are built on","https://arxiv.org/abs/2210.03629"],
 ["Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020): the idea behind grounding with retrievers","https://arxiv.org/abs/2005.11401"]
];




/* ---------- course structure (chapters are added by the ch-*.js files) ---------- */
var CH=[];
var PARTS={
 A:{name:"Platform & Admin",ph:"admin",weeks:"Weeks 0–8 · Chapters 0–7",about:"How Salesforce works, how data is modeled, who can see what, automation without code, moving data, and the two clouds every company uses. This is the Admin exam, and every later chapter builds on it."},
 B:{name:"Developer core",ph:"dev",weeks:"Weeks 9–17 · Chapters 8–14",about:"Your tools, Apex and SOQL, triggers and the save order, bulkification, tests, async processing and the user interface. Most of the Platform Developer exam lives here."},
 C:{name:"Integration",ph:"dev",weeks:"Weeks 18–22 · Chapters 15–18",about:"Connecting Salesforce to the outside world: how APIs work, testing them in Postman, letting other systems in safely, calling third-party APIs, and event-driven designs with MuleSoft and Slack. Interviewers ask about this constantly."},
 D:{name:"Data 360 & Revenue Cloud",ph:"clouds",weeks:"Weeks 23–24 · Chapters 19–20",about:"Unifying customer data so AI can use it (20% of the Agentforce exam), and how quoting, pricing and billing work in Salesforce CPQ versus the native Revenue Cloud."},
 E:{name:"Agentforce & AI",ph:"ai",weeks:"Weeks 25–28 · Chapters 21–22",about:"Building agents with subagents (formerly topics), instructions and actions, then grounding, testing and governing prompts. This is the Agentforce Specialist exam."},
 F:{name:"OmniStudio & the wider platform",ph:"clouds",weeks:"Week 29 · Chapter 23",about:"The Industries toolkit (FlexCards, OmniScripts, Integration Procedures) and a map of every other cloud you'll hear about in interviews: Experience, Marketing, Commerce, Field Service, Slack, Tableau, MuleSoft."},
 G:{name:"MuleSoft (optional track)",ph:"dev",weeks:"Optional weeks 31–34 · Chapters 24–26",about:"Salesforce's integration platform, from what it is to a production-grade two-way sync: Anypoint Platform, API-led connectivity, DataWeave, the Salesforce Connector, batch, security and operations. Optional weeks after the core plan, but in about 1 in 7 Salesforce developer job ads. (Not to be confused with Vlocity, which became OmniStudio in Chapter 23.)"}
};
var COURSE_MAP={w:760,h:178,
 n:{A:[1,16,114,82,"Part A","Platform & Admin|Ch 0–7 · W0–8","2"],B:[130,16,114,82,"Part B","Developer core|Ch 8–14 · W9–17","2"],C:[259,16,114,82,"Part C","Integration|Ch 15–18 · W18–22","2"],
    D:[388,16,114,82,"Part D","Data 360 &|Revenue · W23–24","2"],E:[517,16,114,82,"Part E","Agentforce & AI|Ch 21–22 · W25–28","2"],F:[646,16,113,82,"Part F","OmniStudio &|wider map · W29","2"],
    xA:[1,132,114,34,"Admin exam","","a"],xC:[259,132,114,34,"PD exam","","a"],xE:[517,132,114,34,"AFS exam","","a"],G:[646,132,113,34,"G · MuleSoft","weeks 31–34","2"]},
 e:[["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["A","xA","","d"],["C","xC","","d"],["E","xE","","d"],["F","G","optional","d"]]};
