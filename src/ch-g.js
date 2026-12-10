
/* =====================================================================
   PART G · MULESOFT (optional weeks 31–34) · Chapters 24–26
   opt:true → optional weeks, counted outside the main progress
   ===================================================================== */

/* ---------- Chapter 24 · What MuleSoft is ---------- */
CH.push({n:24,opt:true,ph:"dev",part:"G",week:31,task:"mule-c24",mins:60,exams:"MuleSoft Developer",short:"MuleSoft explained",
 title:"MuleSoft 1: what it is, and how it fits with Salesforce",
 blurb:"Anypoint Platform, API-led connectivity, and when MuleSoft beats an Apex callout.",
 lede:"MuleSoft appears in about 1 in 7 Salesforce developer job ads (14% in a sample of 50 ads). It's Salesforce's integration and API-management platform, bought in 2018. It is <b>not</b> Vlocity: Vlocity was a different company Salesforce bought in 2020, and its toolkit became OmniStudio (Chapter 23). This chapter explains what MuleSoft does that Apex callouts and Flow can't, and how its pieces fit together.",
 watch:[["v","M4gYW2o9IKc","What is an API? and API-led connectivity","ProstDev · MuleSoft from Start, Session 2"],["p","PLb61lESgk6hhqwnhkIlyhbgra4kPZKc9x","MuleSoft from Start: a beginner's guide","ProstDev · the whole series"],["v","DbsODt9VzLQ","Salesforce integration using MuleSoft, part 1","Salesforce Apex Hours"]],
 an:{h:"A hub airport for data",
  p:["Imagine every airline flying directly between every pair of cities. With 10 cities that's 90 routes, each with its own rules, and when one airport changes its runway every airline that flies there must change too. That's <b>point-to-point integration</b>: Salesforce calls the ERP, the website calls the ERP, the mobile app calls the ERP, each with its own copy of the mapping.",
     "A <b>hub airport</b> fixes it. Each airline connects once to the hub; the hub handles transfers, security, baggage and the departures board. MuleSoft's <b>Anypoint Platform</b> is that hub. Each backend system is connected once (a <b>System API</b>), business processes are built once on top (<b>Process APIs</b>), and each app gets an API shaped for it (<b>Experience APIs</b>). That layering is called <b>API-led connectivity</b>."],
  cols:["At the hub airport","In MuleSoft","What it does"],
  map:[["Every airline flying everywhere","Point-to-point integrations","Fast to start, painful to change"],["The hub","Anypoint Platform","Design, build, deploy, secure and monitor APIs in one place"],
       ["A gate for one airline","System API","Unlocks one backend (Salesforce, SAP, a database) in a reusable way"],["A connecting route","Process API","Combines systems for a business process, such as \"place order\""],
       ["The passenger app","Experience API","Shapes data for one consumer: mobile app, partner portal, AI agent"],["The airline route catalogue","Anypoint Exchange","A shared catalogue of APIs, connectors and templates to reuse"],
       ["Security at the gate","API Manager policies (and Flex Gateway)","Client ID checks, rate limits, OAuth, IP rules"],["The departures board","Runtime Manager + Anypoint Monitoring","Where apps run (CloudHub 2.0) and how healthy they are"]]},
 fl:[{h:"API-led connectivity: three layers",
  cap:"Consumers call Experience APIs shaped for them; those reuse one Process API with the business logic; the Process API calls one System API per backend. Change SAP, and only its System API changes.",
  d:{w:760,h:380,
   g:[[8,64,744,76,"EXPERIENCE"],[8,148,744,76,"PROCESS"],[8,232,744,76,"SYSTEM"]],
   n:{a1:[60,12,200,40,"Mobile app","","2"],a2:[280,12,200,40,"Partner portal","","2"],a3:[500,12,200,40,"Agentforce agent","","2"],
      x1:[60,90,200,40,"Mobile Order API","","2"],x2:[280,90,200,40,"Partner Order API","","2"],x3:[500,90,200,40,"Agent Order action","","2"],
      p1:[280,174,200,40,"Place Order API","","a"],
      s1:[24,258,170,40,"Salesforce Sys API","","2"],s2:[210,258,160,40,"ERP Sys API","","2"],s3:[386,258,170,40,"Inventory Sys API","","2"],s4:[572,258,170,40,"Payments Sys API","","2"],
      b1:[24,330,170,40,"Salesforce CRM","","g"],b2:[210,330,160,40,"SAP ERP","","g"],b3:[386,330,170,40,"Inventory DB","","g"],b4:[572,330,170,40,"Payment provider","","g"]},
   e:[["a1","x1"],["a2","x2"],["a3","x3"],["x1","p1"],["x2","p1"],["x3","p1"],["p1","s1","","","b","t"],["p1","s2","","","b","t"],["p1","s3","","","b","t"],["p1","s4","","","b","t"],["s1","b1"],["s2","b2"],["s3","b3"],["s4","b4"]]}},
  {h:"Apex callout or MuleSoft?",
   cap:"One simple system: call it from Apex or Flow with a Named Credential. Many systems or many consumers needing reuse, transformation and central governance: MuleSoft. Business users connecting SaaS apps without developers: MuleSoft Composer. Decoupling in time: events (Chapter 18).",
   d:{w:760,h:290,
    n:{st:[20,20,190,56,"New integration","","q"],d1:[250,20,240,56,"Only one simple system?","one API, modest volume","2"],r1:[540,20,200,56,"Apex / Flow callout","+ Named Credential (Ch 17)","g"],
       d2:[250,120,240,56,"Many systems or consumers?","reuse, transform, govern","2"],r2:[540,120,200,56,"MuleSoft Anypoint","API-led, managed","a"],
       d3:[250,220,240,56,"Admins, SaaS to SaaS?","no developers involved","2"],r3:[540,220,200,56,"MuleSoft Composer","no-code flows","2"],r4:[20,220,190,56,"Events (Ch 18)","decouple in time","2"]},
    e:[["st","d1"],["d1","r1","yes"],["d1","d2","no"],["d2","r2","yes"],["d2","d3","no"],["d3","r3","yes"],["d3","r4","no"]]}}],
 gap:{h:"Every app talks to the ERP in the ERP's own language",
  p:"Salesforce developers usually meet integration as \"write a callout to SAP\". Soon the website and the mobile app need the same thing, each with its own copy of SAP field names, credentials and error handling. API-led connectivity puts that knowledge in one place.",
  badLab:"Anti-pattern: Salesforce speaks SAP directly",
  bad:`// Salesforce calls SAP's raw API (and so do the website and the mobile app)
HttpRequest req = new HttpRequest();
req.setEndpoint('callout:SAP/sap/opu/odata/sap/API_SALES_ORDER_SRV/A_SalesOrder');
req.setMethod('POST');
// ✗ SAP's vocabulary leaks into Salesforce code
req.setBody('{"SalesOrderType":"OR","SoldToParty":"' + acc.SAP_Id__c + '"}');
// ✗ the website and mobile app re-implement the same mapping
// ✗ an SAP upgrade breaks three codebases
// ✗ no central rate limiting, security policy or monitoring`,
  goodLab:"Best practice: call a business-shaped API",
  good:`// Salesforce calls a Process API that speaks your business's language
HttpRequest req = new HttpRequest();
req.setEndpoint('callout:Order_Process_API/v1/orders');   // Named Credential
req.setMethod('POST');
req.setHeader('Content-Type', 'application/json');
req.setBody(JSON.serialize(new Map<String, Object>{
  'customerId' => acc.Id,
  'lines'      => lines }));                               // your words, not SAP's
// MuleSoft owns, once: the SAP mapping (DataWeave), retries,
// rate limits, client-id security and monitoring, and the SAME API
// serves the website, the mobile app and Agentforce.`,lang:"apex",
  after:"connect each backend once (a System API), express each business process once (a Process API), and let every consumer reuse them."},
 ex:{h:"Tour Anypoint Platform and design your first API",
  p:"<b>Goal:</b> get a free trial, find your way around the platform, and design an API before writing any implementation (\"design-first\"). You'll implement it in Chapter 25.",
  steps:[
   ["Start a free trial.","Sign up at <a href='https://anypoint.mulesoft.com/login/signup' target='_blank' rel='noopener'>anypoint.mulesoft.com</a> with a personal email. The trial gives you the full platform for a limited period, so plan your MuleSoft weeks before you start it."],
   ["Find the five places you'll use most.","<b>Design Center</b> (write API specs), <b>Exchange</b> (the catalogue: search for the Salesforce Connector and the Database Connector), <b>Runtime Manager</b> (deployments on CloudHub 2.0), <b>API Manager</b> (policies), <b>Monitoring</b> (dashboards and alerts)."],
   ["Design a Course API.","Design Center → Create → API Specification. Write it in RAML (or OAS 3) with an example response:",`#%RAML 1.0
title: Course API
version: v1
/courses:
  get:
    description: Upcoming courses with open seats
    responses:
      200:
        body:
          application/json:
            example: [{"id": "C-101", "name": "Admin Bootcamp", "seatsLeft": 4}]
  /{courseId}:
    get:
      responses:
        200:
          body:
            application/json:
              example: {"id": "C-101", "name": "Admin Bootcamp", "seatsLeft": 4}
        404:
          body:
            application/json:
              example: {"error": "Course not found"}`,"text"],
   ["Try the mock.","Turn on the mocking service in the designer and call the mock URL from Postman (Chapter 15). Consumers can start building against your API before it exists: that's the point of design-first."],
   ["Publish it to Exchange.","Publish the spec as version 1.0.0. Now anyone in your organization can discover and reuse it, and Chapter 25 will generate the implementation from it."],
   ["Map your own integration in layers.","On paper, design the Enrollment app's integrations as API-led layers:<div class='tablewrap'><table class='map'><thead><tr><th>Layer</th><th>API</th><th>Talks to</th></tr></thead><tbody><tr><td>Experience</td><td>Website Course API</td><td>Process APIs; shapes data for the public site</td></tr><tr><td>Process</td><td>Enrol Student API</td><td>Salesforce, Payments and LMS System APIs</td></tr><tr><td>System</td><td>Salesforce, Payments, LMS System APIs</td><td>One backend each</td></tr></tbody></table></div>"],
   ["Meet the no-code option.","MuleSoft Composer lets admins connect Salesforce to apps such as NetSuite or Slack with point-and-click flows. Do the Trailhead module below so you can say when it fits and when it doesn't."]]},
 radar:[
  ["Anypoint Exchange and reuse","The business case for MuleSoft is reuse: the second project using a System API is far cheaper than the first. Interviewers ask about this."],
  ["Flex Gateway","A lightweight gateway that applies API Manager policies to any API, including ones not built in Mule."],
  ["MuleSoft for Agentforce","MuleSoft can expose existing APIs as actions that Agentforce agents can call, so agents reach ERP and other systems through governed APIs."],
  ["Anypoint MQ","MuleSoft's message queue for reliable asynchronous delivery between apps."],
  ["MuleSoft Composer","No-code integration for admins; know its limits (simple flows, supported connectors only)."],
  ["Certifications","MuleSoft Developer is the entry certification; the Hyperautomation Developer credential retires on Feb 1, 2027, so don't start it."]],
 iq:[["What is MuleSoft, and how does it relate to Salesforce?","MuleSoft is Salesforce's integration and API-management platform (Anypoint Platform), acquired in 2018. It connects Salesforce with ERPs, databases and other apps through reusable, secured, monitored APIs. It runs separately from your Salesforce org."],
     ["What is API-led connectivity?","An approach that organizes integrations into three layers: System APIs that unlock individual backends, Process APIs that implement business processes by combining them, and Experience APIs shaped for each consumer. Each layer is reusable and changes independently."],
     ["When would you choose MuleSoft over Apex callouts?","When several systems or consumers are involved, when data needs significant transformation or orchestration, when APIs must be reused across teams, or when you need central security, throttling and monitoring. For one simple call from Salesforce, Apex or Flow with a Named Credential is enough."],
     ["Name the main parts of Anypoint Platform.","Design Center (API specs), Exchange (catalogue), Anypoint Code Builder or Anypoint Studio (build), Runtime Manager with CloudHub 2.0 (deploy and run), API Manager and Flex Gateway (policies), and Anypoint Monitoring."],
     ["Is MuleSoft the same as Vlocity?","No. Vlocity was an Industries software company whose tools became OmniStudio (FlexCards, OmniScripts, Integration Procedures). MuleSoft is a separate integration platform."]],
 quiz:[
  {id:"c24q1",kind:"MuleSoft Developer style",scen:"Salesforce, the company website and a mobile app all call the ERP, each with its own mapping code and credentials. What does API-led connectivity recommend?",
   opts:["Copy the best mapping code into all three apps","One System API for the ERP, a Process API for the business process, and Experience APIs per consumer that reuse them","Replace the ERP with Salesforce","Give each app direct database access to the ERP"],ans:1,
   why:["<b>B is right.</b> The ERP is unlocked once (System API), the business process is implemented once (Process API), and each consumer gets an API shaped for it. A change in the ERP then touches one place.","<b>A</b> keeps three copies, <b>C</b> isn't an integration answer, and <b>D</b> bypasses every control."]},
  {id:"c24q2",kind:"MuleSoft Developer style",scen:"A deployed API must reject callers without a valid client ID and limit each caller to 100 requests per minute. Where do you configure this?",
   opts:["Anypoint Exchange","API Manager policies","Design Center","A DataWeave script"],ans:1,
   why:["<b>B is right.</b> API Manager applies policies such as Client ID Enforcement and Rate Limiting to managed APIs, without changing the app's code.","Exchange is the catalogue, Design Center writes specs, and DataWeave transforms data."]}],
 res:[["trail","Trail: MuleSoft: Design and Manage APIs with Anypoint Platform",TH+"trails/drive-success-with-mulesoft-anypoint-platform"],["trail","Trailhead: Anypoint Platform Basics",TH+"modules/anypoint-platform-basics"],
      ["trail","Trailhead: MuleSoft Composer Basics",TH+"modules/mulesoft-composer-basics"],["do","Anypoint Platform free trial","https://anypoint.mulesoft.com/login/signup"],
      ["read","Anypoint Platform Development: Fundamentals (official instructor-led class, paid)","https://trailheadacademy.salesforce.com/classes/DEX401-mulesoft-development-fundamentals","Trailhead Academy · optional"]]
});

/* ---------- Chapter 25 · First Mule app ---------- */
CH.push({n:25,opt:true,ph:"dev",part:"G",week:32,task:"mule-c25",mins:90,exams:"MuleSoft Developer",short:"Flows & DataWeave",
 title:"MuleSoft 2: your first Mule app: flows, connectors and DataWeave",
 blurb:"Mule events, flows, connectors, DataWeave transformations, error handling, MUnit and CloudHub 2.0.",
 lede:"This is the hands-on chapter. You'll build the Course API you designed in Chapter 24 so it reads real data from your Salesforce org, transforms it with DataWeave, handles errors properly, and runs on CloudHub 2.0, then call it from Postman and from Salesforce.",
 watch:[["v","vby2rMlUCf0","Get started with Anypoint Code Builder","MuleSoft Videos"],["v","GgCUNWGDaS4","Getting started with Anypoint Code Builder in VS Code","ProstDev · beginner setup"],["v","KkmLvZ20rf8","Build your first Hello Mule application","MuleSoft Videos"],
        ["v","erJrQ_DEC9o","Getting started with DataWeave (part 1)","Between Two Mules"],["v","vnW7-bNO6Pg","Implement an API with Anypoint Code Builder","MuleSoft Videos"],["p","PLb61lESgk6hh9SszYvsAnLYiV9-WCpqPP","Learn Anypoint Code Builder (playlist)","ProstDev"],["v","xia2rY3ck9s","Flows, DataWeave & API development in Anypoint Studio","Winfomi · if you use Studio instead"]],
 an:{h:"A conveyor belt in a packing plant",
  p:["A Mule app is a conveyor belt. Each request becomes a <b>box</b> riding the belt (the <b>Mule event</b>). Its <b>contents</b> are the payload, the <b>shipping label</b> on the outside holds attributes (HTTP headers, query parameters), and workers stick <b>notes</b> on it along the way (variables).",
     "The belt is a <b>flow</b>. It starts at a loading dock (an <b>event source</b>: an HTTP Listener, a Scheduler, a Salesforce listener). Stations along the belt do one job each (<b>processors</b> and <b>connectors</b>: query Salesforce, call an API, log). One station repacks the contents into a new shape (<b>DataWeave</b>). And a quality team deals with damaged boxes (<b>error handlers</b>)."],
  cols:["Packing plant","Mule 4","Example"],
  map:[["The box","Mule event","Everything that travels through a flow"],["Contents","payload","JSON from an API, records from Salesforce"],["Shipping label","attributes","<code>attributes.queryParams.city</code>, HTTP headers"],
       ["Sticky notes","variables","<code>vars.courseId</code>"],["The belt","Flow (plus subflows and private flows)","<code>get-courses</code>"],["Loading dock","Event source","HTTP Listener, Scheduler, Salesforce listener"],
       ["Stations","Processors and connectors","Salesforce Query, HTTP Request, Database Select, Logger, Choice"],["Repacking","DataWeave (Transform Message)","Salesforce records → clean JSON"],["Quality team","Error handlers","On Error Continue / On Error Propagate"]]},
 fl:[{h:"Anatomy of a flow",
  cap:"An HTTP Listener starts the flow; the Salesforce connector queries records; DataWeave reshapes them into the API's JSON; the response returns. If a step fails, the error handler decides whether to recover (Continue) or fail the request (Propagate). Every step reads and writes the same Mule event.",
  d:{w:760,h:256,
   g:[[180,140,470,108,"ERROR HANDLING"]],
   n:{src:[10,40,140,60,"HTTP Listener","GET /api/courses","a"],q:[180,40,150,60,"Salesforce: Query","SELECT … FROM Course__c","2"],tr:[360,40,150,60,"Transform","DataWeave → JSON","2"],
      lg:[540,40,100,60,"Logger","","2"],rs:[660,40,90,60,"Response","200 JSON","g"],
      ev:[10,150,150,90,"Mule event","payload|attributes|variables","b"],e1:[196,176,210,56,"On Error Continue","handled → normal response","2"],e2:[424,176,210,56,"On Error Propagate","rethrow → error response","r"]},
   e:[["src","q"],["q","tr"],["tr","lg"],["lg","rs","","g"],["q","e1","fails","d"],["tr","e2","fails","d"]]}},
  {h:"What DataWeave does",
   cap:"DataWeave is MuleSoft's transformation language. A script has a header (directives such as the output format) and a body separated by three dashes. It reads any format (JSON, XML, CSV, Java) and writes any other.",
   d:{w:760,h:180,
    n:{in:[10,30,220,120,"Input (Salesforce)","[{ Name: \"Admin Bootcamp\",|  Capacity__c: 20,|  Seats_Taken__c: 16 }]","2"],sc:[270,30,220,120,"DataWeave script","%dw 2.0 · output json|---|payload map (c) ->|{ name, seatsLeft }","a"],
       out:[530,30,220,120,"Output (API JSON)","[{ \"name\": \"Admin Bootcamp\",|  \"seatsLeft\": 4,|  \"status\": \"Open\" }]","g"]},
    e:[["in","sc"],["sc","out","","g"]]}}],
 gap:{h:"Secrets and environment URLs typed into the flow",
  p:"New Mule developers often paste credentials and production hosts straight into connector configurations, and skip error handlers because the demo works. The app then can't be promoted from dev to prod without editing XML, secrets end up in Git, and a failed backend call returns a raw stack trace to Salesforce.",
  badLab:"Anti-pattern: hard-coded config, no error handling",
  bad:`\u003c!-- credentials and hosts typed straight into the configuration -->
<salesforce:sfdc-config name="Salesforce_Config">
  <salesforce:basic-connection username="priya@company.com"
      password="Winter2026!" securityToken="aB3xY..." />
</salesforce:sfdc-config>
<http:request-config name="ERP_Config">
  <http:request-connection host="erp-prod.company.com" />
</http:request-config>
\u003c!-- ✗ secrets in Git  ✗ prod host in every environment
     ✗ no error handler: a failed ERP call returns a raw 500 -->`,
  goodLab:"Best practice: properties per environment, secure secrets, explicit errors",
  good:`\u003c!-- values come from config-dev.yaml / config-prod.yaml;
     secrets are encrypted and read with the secure:: prefix -->
<salesforce:sfdc-config name="Salesforce_Config">
  <salesforce:jwt-connection consumerKey="\${sf.consumerKey}"
      keyStorePath="\${sf.keystore}" storePassword="\${secure::sf.storePassword}"
      principal="\${sf.username}" />
</salesforce:sfdc-config>
<http:request-config name="ERP_Config">
  <http:request-connection host="\${erp.host}" />
</http:request-config>

<error-handler>
  <on-error-propagate type="HTTP:CONNECTIVITY">
    <set-variable variableName="httpStatus" value="503" />
    <set-payload value='{"error": "ERP unavailable, try again later"}' />
  </on-error-propagate>
</error-handler>`,lang:"xml",
  after:"configuration lives in per-environment property files, secrets are encrypted (Secure Configuration Properties), Salesforce connects with OAuth JWT for anything real, and every flow has an explicit error strategy. Exact connector attribute names vary by version, so generate configs from the UI and then parameterize them."},
 ex:{h:"Build the Course API on top of your Salesforce org",
  p:"<b>Goal:</b> a running API at <code>GET /api/courses</code> that reads Course__c from your Developer Edition org, returns clean JSON, handles failures, has a test, and is deployed to CloudHub 2.0.",
  steps:[
   ["Install the IDE.","Install the <b>Anypoint Extension Pack</b> in VS Code to get Anypoint Code Builder, or use the cloud IDE inside your trial. (Anypoint Studio, the older Eclipse-based IDE, still works and appears in many tutorials.) Log in to your Anypoint account from the IDE."],
   ["Scaffold from your spec.","Create a project by importing the Course API spec you published to Exchange in Chapter 24. APIkit generates one flow per resource and method, plus a router and standard error handling."],
   ["Connect Salesforce.","Add the Salesforce Connector from Exchange and create a configuration for your Developer Edition. For a quick lab, the connector's username + password + security token connection works; for anything real, use OAuth JWT with an External Client App and an integration user (Chapter 16). Put every value in <code>config.yaml</code>, never in the XML."],
   ["Implement GET /courses.","In the generated flow, add Salesforce <b>Query</b>, then <b>Transform Message</b>:",`<flow name="get:\\courses:course-api-config">
  <salesforce:query config-ref="Salesforce_Config">
    <salesforce:salesforce-query>SELECT Id, Name, Capacity__c, Seats_Left__c FROM Course__c WHERE Start_Date__c > TODAY</salesforce:salesforce-query>
  </salesforce:query>
  <ee:transform>
    <ee:message>
      <ee:set-payload><![CDATA[%dw 2.0
output application/json
---
payload map (c) -> {
  id: c.Id,
  name: c.Name,
  seatsLeft: (c.Seats_Left__c default 0) as Number,
  status: if ((c.Seats_Left__c default 0) > 0) "Open" else "Full"
}]]></ee:set-payload>
    </ee:message>
  </ee:transform>
</flow>`,"xml"],
   ["Practise DataWeave on its own.","Open the free <a href='https://dataweave.mulesoft.com/learn/playground' target='_blank' rel='noopener'>DataWeave Playground</a>, paste sample input, and try <code>map</code>, <code>filter</code>, <code>groupBy</code>, <code>reduce</code> and <code>default</code>:",`%dw 2.0
output application/json
---
{
  openCourses: payload filter ($.seatsLeft > 0) map $.name,
  totalSeatsLeft: sum(payload.seatsLeft),
  byStatus: payload groupBy $.status mapObject (rows, status) -> {
    (status): sizeOf(rows)
  }
}`,"text"],
   ["Handle errors.","Add an <b>On Error Propagate</b> for <code>SALESFORCE:CONNECTIVITY</code> that returns 503 with a JSON body, and let APIkit's handlers return 404 and 400 for bad routes and requests. Check what a caller sees when you break the password."],
   ["Write an MUnit test.","Create an MUnit test that <b>mocks</b> the Salesforce Query (so it runs without an org), calls the flow, and asserts the JSON shape and the Open/Full status logic. Run it from the IDE."],
   ["Deploy and call it.","Deploy to CloudHub 2.0 from the IDE or Runtime Manager, with the properties for that environment. Call it from Postman, then from Salesforce: a Named Credential pointing at the CloudHub URL and the RatesService-style Apex class from Chapter 17, pointed at <code>callout:Course_API/api/courses</code>."]]},
 radar:[
  ["Flows, subflows and private flows","Subflows share the caller's error handling and run synchronously; private flows have their own error handling. Use them to keep flows short."],
  ["Choice, Scatter-Gather, For Each","Route by condition, call several systems in parallel and merge results, or loop over a collection."],
  ["Object Store","Key-value storage inside Mule for caching, watermarks and idempotency (Chapter 26)."],
  ["Anypoint Studio vs Code Builder","Studio is the older Eclipse-based IDE with a big community; Code Builder is the newer VS Code-based IDE. Both build the same Mule 4 apps."],
  ["DataWeave modules","Reusable DataWeave functions in libraries (<code>import</code>), shared through Exchange."],
  ["Logging and correlation IDs","Log a correlation ID on every flow so one request can be traced across Experience, Process and System APIs."]],
 iq:[["What is a Mule event?","The object that travels through a flow: a message (payload plus attributes such as HTTP headers and query parameters) and variables set during processing."],
     ["What is DataWeave?","MuleSoft's functional transformation language. It reads and writes JSON, XML, CSV, Java and more; a script has a header with directives like <code>output application/json</code>, then <code>---</code>, then the body."],
     ["On Error Continue vs On Error Propagate?","Continue handles the error and lets the flow finish successfully (the caller gets a normal response). Propagate runs its steps and then rethrows, so the caller gets an error and any transaction rolls back."],
     ["What starts a flow?","An event source: an HTTP Listener, a Scheduler, a connector listener (Salesforce events, a new file, a queue message), or a call from another flow."],
     ["How do you test a Mule app?","With MUnit: mock connectors and processors, call the flow, and assert on payload, attributes and variables; run tests in the IDE and in CI."]],
 quiz:[
  {id:"c25q1",kind:"MuleSoft Developer style",scen:"An API call arrives as GET /api/courses?city=Pune. In the Mule event, where is the value \"Pune\"?",
   opts:["payload.city","attributes.queryParams.city","vars.city","It's lost after the listener"],ans:1,
   why:["<b>B is right.</b> The HTTP Listener puts request metadata (headers, query and URI parameters) in attributes; the body is the payload.","Variables only exist if you set them."]},
  {id:"c25q2",kind:"MuleSoft Developer style",scen:"A call to a non-critical recommendations API sometimes fails. The flow must log the failure and still return the main data with status 200. Which error handler fits?",
   opts:["On Error Propagate","On Error Continue around that call (for example inside a Try scope)","No error handler","Raise Error"],ans:1,
   why:["<b>B is right.</b> On Error Continue handles the error and lets processing continue, so the caller still gets a successful response; a Try scope limits it to that one call.","Propagate (<b>A</b>) and Raise Error (<b>D</b>) fail the request; no handler (<b>C</b>) returns an error too."]}],
 res:[["doc","Anypoint Code Builder documentation","https://docs.mulesoft.com/anypoint-code-builder/"],["doc","DataWeave documentation","https://docs.mulesoft.com/dataweave/latest/"],
      ["do","DataWeave Playground (free, in the browser)","https://dataweave.mulesoft.com/learn/playground"],["trail","Trailhead: Anypoint Platform Basics",TH+"modules/anypoint-platform-basics"]]
});

/* ---------- Chapter 26 · Salesforce + MuleSoft in production ---------- */
CH.push({n:26,opt:true,ph:"dev",part:"G",week:33,task:"mule-c26",mins:90,exams:"MuleSoft Developer",short:"Salesforce + MuleSoft",
 title:"MuleSoft 3: Salesforce and MuleSoft in production: events, sync, security and operations",
 blurb:"Salesforce Connector auth and operations, platform events and CDC listeners, batch, idempotency, API policies, monitoring.",
 lede:"Real projects connect Salesforce to an ERP or database both ways, at volume, without duplicates, and survive outages. This chapter combines what you learned in Chapters 16–18 with MuleSoft: how Mule listens to Salesforce events, writes back safely, moves millions of records, and is secured and operated.",
 watch:[["v","5yl-DC5wu1U","Connect your Salesforce org to MuleSoft Anypoint Platform","Salesforce Developers"],["v","EpqdcP_E7Wo","How to connect Salesforce to MuleSoft, step by step","CRM Tutorials Library"],
        ["v","gS_sPiIWO7w","MuleSoft Salesforce connector: query and operations","Tutorials Pedia"],["v","_GY38ZvP8fI","Anypoint Code Builder full CRUD tutorial (MySQL + Docker)","ProstDev · a database backend to sync with"]],
 an:{h:"Running a courier company",
  p:["Parcels leave Salesforce all day (<b>platform events</b> and <b>Change Data Capture</b>). Couriers wait at the door to pick each one up (<b>Mule listeners</b>), sort them at a depot (<b>Process API</b>) and deliver to the right address (<b>System API</b> → ERP). Big shipments go by lorry at night in crates (<b>Batch jobs</b> with the Bulk API).",
     "Every parcel has a tracking number, so if a courier is handed the same parcel twice it isn't delivered twice (<b>idempotency</b>). There's a guard at the depot gate checking who may send parcels and how many (<b>API policies</b>), a returns desk for parcels that can't be delivered (<b>error queue</b>), and a control room showing every van (<b>monitoring</b>)."],
  cols:["Courier company","Salesforce + MuleSoft","Tool"],
  map:[["Parcels leaving the shop","Business events and record changes","Platform events, Change Data Capture"],["Couriers at the door","Mule listeners that subscribe and resume from a replay id","Salesforce Connector"],
       ["Night lorries in crates","High-volume loads in chunks","Batch Job scope + Bulk API operations"],["Tracking numbers","Skip what was already processed","Idempotent Message Validator, Object Store, upserts on external IDs"],
       ["Where you left off","Watermark: the last change processed","Object Store, SystemModstamp"],["Gate guard","Who may call, how often","API Manager policies, Flex Gateway"],
       ["Returns desk","Failed messages kept for replay","Error queue (Anypoint MQ, a log object)"],["Control room","Health, latency, errors, alerts","Anypoint Monitoring, Runtime Manager"]]},
 fl:[{h:"A two-way Salesforce ↔ ERP sync",
  cap:"A won deal publishes an event; a Mule listener picks it up, the Process API maps and enriches it, and the ERP System API creates the order. The ERP's order number is upserted back to Salesforce on an external ID. Failures go to an error queue for replay; policies and monitoring wrap everything.",
  d:{w:760,h:280,
   n:{sf:[10,30,150,64,"Salesforce","Order_Placed__e","a"],ml:[200,30,170,64,"Mule listener","Salesforce Connector","2"],pa:[410,30,150,64,"Process API","DataWeave + rules","2"],
      sa:[600,30,150,64,"ERP System API","","2"],erp:[600,130,150,52,"ERP","order created","g"],up:[370,130,200,52,"Upsert to Salesforce","on ERP_Order_Id__c","2"],
      dl:[200,214,170,52,"Error queue","failures, replay later","r"],pol:[410,214,150,52,"API Manager","policies on every API","b"],mon:[600,214,150,52,"Monitoring","alerts, dashboards","b"]},
   e:[["sf","ml","event"],["ml","pa"],["pa","sa"],["sa","erp"],["erp","up","","","l","r"],["up","sf","","g","l","b",[[85,156]]],["ml","dl","","d"]]}},
  {h:"How a Batch Job moves big volumes",
   cap:"A Batch Job splits input records into blocks, runs each record through steps (transform, then write in bulk with an aggregator), keeps going past individual failures, and reports totals in On Complete.",
   d:{w:760,h:220,
    g:[[180,20,420,180,"BATCH JOB"]],
    n:{inp:[10,80,140,60,"Input","query or file|2 million rows","2"],s1:[200,56,180,56,"Step 1 · Transform","DataWeave per record","2"],s2:[400,56,180,56,"Step 2 · Write","aggregator → Bulk upsert","a"],
       fl:[200,130,380,52,"Failed records","collected, not stopping the job","r"],oc:[630,80,120,60,"On Complete","totals, alert","g"]},
    e:[["inp","s1"],["s1","s2"],["s2","oc","","g","r","l"],["s2","fl","","d"]]}}],
 gap:{h:"Polling every minute and pushing record by record",
  p:"The first sync most teams build is a Scheduler that queries \"everything changed today\" every minute and loops over the results, calling the ERP once per record. It burns API limits, re-sends the same rows, creates duplicates on retry, and misses changes that happen between polls.",
  badLab:"Anti-pattern: poll, loop, hope",
  bad:`Scheduler: every 1 minute
  Salesforce Query: SELECT ... FROM Account
                    WHERE LastModifiedDate = TODAY        ✗ re-reads the same rows all day
  For Each record                                          ✗ one ERP call per record
    HTTP Request: POST /erp/customers                     ✗ duplicates when retried
  (no error handler)                                       ✗ one failure stops the loop

→ API limits burned · duplicate ERP customers · changes missed between polls`,lang:"text",
  goodLab:"Best practice: events for real time, batch for volume, idempotent writes",
  good:`Real-time changes
  Salesforce listener: AccountChangeEvent (Change Data Capture),
                       resume from the last stored replay id
  Idempotent Message Validator: skip events already processed
  ERP System API: PUT /customers/{salesforceId}      ← upsert, safe to repeat

Initial load and nightly reconciliation
  Batch Job: query in blocks → transform → ERP bulk endpoint
  Watermark: store the last SystemModstamp processed; start from it next run

Errors
  Failed records → error queue with payload + reason → alert → replay`,
  after:"listen instead of polling, write with upserts keyed on stable IDs, process volume with Batch and the Bulk API, keep a watermark, and make every failure replayable."},
 ex:{h:"Sync Accounts between Salesforce and a database",
  p:"<b>Goal:</b> Account changes in Salesforce appear in a MySQL database within seconds, database-side updates flow back to Salesforce, a nightly batch reconciles everything, and nothing is duplicated. This is the core of project m2.",
  steps:[
   ["Prepare Salesforce.","An integration user and External Client App for the JWT flow (Chapter 16); a custom field <code>DB_Customer_Id__c</code> (External ID, Unique) on Account; Change Data Capture enabled for Account (Chapter 18)."],
   ["Run a database.","MySQL in Docker with a <code>customers</code> table (ProstDev's CRUD video shows the setup). Add the Database Connector and keep its URL and password in secure properties."],
   ["Listen to Account changes.","A flow whose source is the Salesforce Connector's channel listener for <code>/data/AccountChangeEvent</code>, storing the replay id so it resumes after a restart. Map the change with DataWeave:",`%dw 2.0
output application/java
var h = payload.ChangeEventHeader
---
{
  salesforceId: h.recordIds[0],
  changeType:   h.changeType,              // CREATE, UPDATE, DELETE, UNDELETE
  name:         payload.Name default null,
  phone:        payload.Phone default null,
  changed:      h.changedFields
}`,"text"],
   ["Write idempotently.","Put an <b>Idempotent Message Validator</b> before the database write (keyed on the event's replay id), and write with an upsert (<code>INSERT … ON DUPLICATE KEY UPDATE</code>) so a repeated event changes nothing."],
   ["Write back to Salesforce.","A second flow polls the database for rows changed since a stored watermark and calls the Salesforce Connector's <b>Upsert</b> on <code>DB_Customer_Id__c</code>. Skip changes made by the integration user on both sides to avoid an endless loop."],
   ["Reconcile nightly with Batch.","Scheduler → Database Select (all rows) → <b>Batch Job</b>: a step that transforms, then a step with a Batch Aggregator that upserts 200 records at a time; On Complete logs totals and failures."],
   ["Secure, deploy and monitor.","Deploy to CloudHub 2.0 with production properties; if you expose an inbound API, add Client ID Enforcement and Rate Limiting in API Manager; set an alert in Anypoint Monitoring when error counts rise."],
   ["Test.","MUnit tests with the Salesforce and Database connectors mocked: create, update, duplicate event, and database failure (the event must end in the error queue)."]]},
 radar:[
  ["Salesforce API limits from Mule","Mule calls count against your org's daily API allowance: use Bulk operations for volume, composite calls where possible, and avoid polling."],
  ["Deployment targets","CloudHub 2.0 (MuleSoft-hosted), Runtime Fabric (your own Kubernetes) or on-premises runtimes: architects choose by data residency and control."],
  ["Reliability patterns","Until Successful for retries, Anypoint MQ or a database table as a dead-letter queue, and transactions where the connector supports them."],
  ["Salesforce Connect + OData from Mule","Mule can expose an OData API that Salesforce Connect reads as external objects (data virtualization, Chapter 18)."],
  ["Agent actions over APIs","Process APIs make excellent Agentforce actions: the agent gets one governed, business-shaped operation instead of raw system access."],
  ["Interview story","Be ready to explain one sync end to end: trigger, mapping, idempotency, failure handling, monitoring, and how you'd scale it."]],
 iq:[["How does Mule authenticate to Salesforce?","Through the Salesforce Connector's connection configuration. For production use OAuth JWT bearer with an External Client App and a dedicated integration user; username, password and token connections are for quick labs only."],
     ["How can Mule react to changes in Salesforce in near real time?","Subscribe to platform events or Change Data Capture channels with the connector's listener, storing the replay id to resume after restarts, instead of polling with queries."],
     ["How do you move millions of records with Mule?","A Batch Job (records processed in blocks through steps, with aggregators for bulk writes) using the connector's Bulk API operations, plus a watermark so each run processes only what changed."],
     ["How do you avoid duplicates in an integration?","Idempotency: skip messages already processed (Idempotent Message Validator with Object Store) and write with upserts keyed on stable external IDs."],
     ["How do you operate a Mule integration in production?","Per-environment properties and secure secrets, API Manager policies, Anypoint Monitoring dashboards and alerts, correlation IDs in logs, and a replayable error queue."]],
 quiz:[
  {id:"c26q1",kind:"MuleSoft Developer style",scen:"The same platform event is sometimes delivered twice to a Mule app, creating duplicate ERP orders. What's the best fix?",
   opts:["Ask Salesforce to deliver each event once","Add an Idempotent Message Validator keyed on the event's id, and upsert in the ERP on a stable key","Slow the listener down","Catch the error and ignore it"],ans:1,
   why:["<b>B is right.</b> Delivery is at-least-once, so consumers must be idempotent: skip what was already processed and write with upserts.","Exactly-once delivery isn't guaranteed (<b>A</b>); throttling (<b>C</b>) and ignoring errors (<b>D</b>) don't prevent duplicates."]},
  {id:"c26q2",kind:"MuleSoft Developer style",scen:"Every night, 2 million rows from a database must be loaded into Salesforce. Which design fits?",
   opts:["For Each over all rows with a Salesforce Create per record","A Batch Job that aggregates records and uses the connector's Bulk API upsert, with a watermark","Publish 2 million platform events","An Apex REST endpoint called once per row"],ans:1,
   why:["<b>B is right.</b> Batch processing with Bulk API upserts uses a fraction of the API calls, survives individual failures, and the watermark limits each run to changes.","One call per record (<b>A</b>, <b>D</b>) exhausts API limits; events (<b>C</b>) aren't a bulk-load mechanism."]}],
 res:[["doc","Salesforce Connector documentation","https://docs.mulesoft.com/salesforce-connector/latest/"],["trail","Trailhead: Deploy and Manage APIs with Anypoint Platform",TH+"modules/anypoint-platform-deployment-and-management-of-apis"],
      ["cert","Salesforce Certified MuleSoft Developer","https://trailhead.salesforce.com/credentials/mulesoftdeveloperi"]]
});
