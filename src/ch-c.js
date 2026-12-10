
/* =====================================================================
   PART C · INTEGRATION · Chapters 15–18
   ===================================================================== */

/* ---------- Chapter 15 · APIs, HTTP & Postman ---------- */
CH.push({n:15,ph:"dev",part:"C",week:18,task:"w12-c15",mins:75,exams:"Interviews",short:"APIs & Postman",
 title:"Integration 1: how APIs work, and testing them in Postman",
 blurb:"HTTP methods, URLs, headers, JSON bodies, status codes; Postman collections, environments and tests.",
 lede:"Before Salesforce can talk to any other system, you need the language every system speaks: HTTP. This chapter is not Salesforce-specific, which is exactly why many Salesforce developers skip it and then struggle with every integration. Postman is your practice ground: prove an API works there before you write a line of Apex.",
 watch:[["v","WXsD0ZgxjRw","APIs for Beginners: how to use an API (full course)","freeCodeCamp · watch the first hour"],["v","JzpFsrZnNDo","Introduction to APIs, Postman and API testing in 25 minutes","Valentin Despa · GET vs POST",25],["v","VywxIQ2ZXw4","Postman Beginner's Course: API Testing","freeCodeCamp"],["v","36pDlqzHoFQ","Connect Postman to Salesforce for API testing","Tech Journey With Ankit"]],
 an:{h:"Ordering at a restaurant counter",
  p:["You don't walk into a restaurant's kitchen. You read the <b>menu</b> (the API documentation), tell the <b>waiter</b> your order (send an HTTP request), and the kitchen (the server) does the work out of sight. Your order slip says <i>what you want to do</i> (the method: look, order, change, cancel), <i>which dish</i> (the URL), <i>notes</i> like \"no nuts\" (headers) and <i>details</i> (the body).",
     "The waiter comes back with your food and a short note: \"here you go\" (200 OK), \"we made your new dish\" (201 Created), \"we don't have that\" (404), \"you need a membership card\" (401), \"members only, and you're not one\" (403), or \"the kitchen is on fire\" (500)."],
  cols:["At the restaurant","In HTTP","Example"],
  map:[["The menu","API documentation (often an OpenAPI spec)","Lists every endpoint, input and output"],["What you want to do","Method: GET, POST, PUT, PATCH, DELETE","<code>POST</code> = create"],
       ["Which dish","URL (endpoint)","<code>/services/data/v65.0/sobjects/Account</code>"],["Notes on the slip","Headers","<code>Authorization</code>, <code>Content-Type: application/json</code>"],
       ["Order details","Body (usually JSON)","<code>{\"Name\": \"Acme\"}</code>"],["Membership card","API key or OAuth access token","<code>Authorization: Bearer 00D…</code>"],["The waiter's note","Status code","200, 201, 204, 400, 401, 403, 404, 429, 500"]]},
 fl:[{h:"One request, one response",
  cap:"A client sends a method, URL, headers and an optional body; the server replies with a status code, headers and an optional body. Every integration in this part, inbound or outbound, is this loop.",
  d:{w:760,h:300,
   n:{cl:[16,105,150,80,"Client","Postman, Apex,|a browser, MuleSoft","2"],sv:[590,105,154,80,"Server","Salesforce, Stripe,|any API","2"],
      rq:[210,20,330,110,"Request","POST /services/data/v65.0/sobjects/Account|Authorization: Bearer 00D…|Content-Type: application/json|{ \"Name\": \"Acme\" }","a"],
      rs:[210,170,330,110,"Response","201 Created|Content-Type: application/json|{ \"id\": \"001…\", \"success\": true }","g"]},
   e:[["cl","rq","","","t","l"],["rq","sv","","","r","t"],["sv","rs","","","b","r"],["rs","cl","","","l","b"]]}},
  {h:"Status codes by family",
   cap:"The first digit tells you whose problem it is: 2xx it worked, 4xx your request needs fixing (don't just retry), 5xx the server had a problem (retrying later may work).",
   d:{w:760,h:264,
    n:{s2:[20,12,720,52,"2xx · it worked","200 OK · 201 Created · 204 No Content (success, nothing to return)","g"],
       s3:[20,74,720,52,"3xx · look elsewhere","301 / 302 redirect · 304 not modified","2"],
       s4:[20,136,720,52,"4xx · fix your request","400 bad body · 401 no or expired token · 403 not allowed · 404 not found · 429 too many requests","r"],
       s5:[20,198,720,52,"5xx · the server failed","500 server error · 502 bad gateway · 503 unavailable: retry later with backoff","b"]}}}],
 gap:{h:"Debugging an API from inside Apex",
  p:"A common two-year habit: read half the API docs, write the Apex callout, deploy, and debug by redeploying with more System.debug lines. Even worse, paste an API key into the code or a shared Postman collection \"just to test\". Postman gives you the answer in seconds and keeps secrets out of your code.",
  badLab:"Anti-pattern: debug by redeploying",
  bad:`1. Skim the API docs
2. Write 80 lines of Apex callout code
3. Deploy, run → "400 Bad Request"
4. Add System.debug, redeploy, run... (repeat 12 times)
5. Paste the API key into the class "to test quickly"   ✗
6. Share the Postman collection with the key inside     ✗`,lang:"text",
  goodLab:"Best practice: prove it in Postman first",
  good:`1. Postman environment "Payments · sandbox"
     baseUrl = https://sandbox.api.example.com
     apiKey  = (type: secret; current value only, never synced)
2. Request built from variables
     POST {{baseUrl}}/v1/charges
     x-api-key: {{apiKey}}
     Content-Type: application/json
     { "amount": 1999, "currency": "usd" }
3. A test on the response
     pm.test("created", () => pm.response.to.have.status(201));
4. Works? Postman's Code panel shows the raw HTTP.
   Now write the Apex, with the key in a Named Credential (Chapter 17).`,
  after:"never write integration code for an API you haven't called successfully by hand. Keep base URLs and secrets in environment variables, not in requests, code or shared collections."},
 ex:{h:"From your first GET to the Salesforce REST API",
  p:"<b>Goal:</b> get comfortable with requests, responses, variables and tests on a free public API, then use the same skills against your own org.",
  steps:[
   ["Install Postman.","Download the free app from <a href='https://www.postman.com/downloads/' target='_blank' rel='noopener'>postman.com</a> (or use the web version) and create a workspace called <i>Salesforce learning</i>."],
   ["Send your first GET.","New request → GET <code>https://jsonplaceholder.typicode.com/users/1</code> → Send. Look at three things: the status (200 OK), the response headers (Content-Type: application/json) and the JSON body."],
   ["Create something with POST.","POST <code>https://jsonplaceholder.typicode.com/posts</code>, Body → raw → JSON. You should get <b>201 Created</b> and an id back (this practice API doesn't really save it).",`{
  "title": "My first POST",
  "body": "Hello from Postman",
  "userId": 1
}`,"json"],
   ["Add tests and variables.","In the request's <i>Scripts → Post-response</i> tab. Tests turn \"it looked right\" into \"it is right\", and variables chain requests together:",`pm.test("status is 201", function () {
  pm.response.to.have.status(201);
});
const body = pm.response.json();
pm.test("returns a numeric id", function () {
  pm.expect(body.id).to.be.a("number");
});
pm.environment.set("postId", body.id);   // use {{postId}} in the next request`,"js"],
   ["Connect Postman to your org.","Fork the <a href='https://www.postman.com/salesforce-developers' target='_blank' rel='noopener'>Salesforce Platform APIs</a> collection and follow the Trailhead quick start below to authorize it with OAuth 2.0. Chapter 16 explains what OAuth is doing behind the scenes."],
   ["Call the Salesforce REST API.","Try these in order. Swap v65.0 for the newest version your org lists in the first call:",`GET    /services/data/                                   → list of API versions
GET    /services/data/v65.0/limits                       → your org's API usage
GET    /services/data/v65.0/query?q=SELECT+Id,Name+FROM+Account+LIMIT+5
POST   /services/data/v65.0/sobjects/Account             {"Name": "Postman Test"}  → 201 + id
PATCH  /services/data/v65.0/sobjects/Account/001...      {"Phone": "555-0100"}     → 204
DELETE /services/data/v65.0/sobjects/Account/001...                                → 204`,"http"],
   ["Run a sequence.","Put the create, update and delete requests in one collection folder and run it with the Collection Runner: create stores the new id in a variable, the next two use it. That's an automated integration test."],
   ["Try the command line too.","<code>curl</code> sends the same requests from a terminal, and Workbench's REST Explorer does it in the browser:",`curl -s https://jsonplaceholder.typicode.com/users/1`,"bash"]]},
 radar:[
  ["REST vs SOAP","REST uses URLs, HTTP methods and usually JSON. SOAP wraps XML in an envelope described by a WSDL contract; many ERPs and banks still use it, and Salesforce has a SOAP API too."],
  ["OpenAPI specs","Machine-readable API descriptions. Salesforce External Services turns an OpenAPI spec into Flow and Agentforce actions (Chapter 17)."],
  ["Idempotency","GET, PUT and DELETE can be repeated safely; POST can create duplicates, which is why payment APIs accept an Idempotency-Key header."],
  ["Rate limits and 429","APIs cap requests per minute or day. On 429 Too Many Requests, wait (often the Retry-After header says how long) and retry with backoff."],
  ["Pagination","Big results come in pages. Salesforce returns <code>nextRecordsUrl</code> on large query results; other APIs use cursors or page numbers."],
  ["Webhooks","Instead of you polling, the other system calls your endpoint when something happens. Receiving them safely is in Chapter 18."]],
 iq:[["GET vs POST vs PUT vs PATCH vs DELETE?","GET reads. POST creates (or triggers an action). PUT replaces a whole resource. PATCH updates some fields. DELETE removes. Salesforce's REST API uses PATCH for updates."],
     ["401 vs 403?","401 Unauthorized: you aren't authenticated (missing, invalid or expired token). 403 Forbidden: you're authenticated but not allowed to do this."],
     ["REST vs SOAP?","REST is resource-based over plain HTTP, usually JSON, lightweight. SOAP is a protocol with XML envelopes and a strict WSDL contract, with built-in standards for security and transactions."],
     ["What is an idempotent request?","One you can send several times with the same effect as sending it once (GET, PUT, DELETE). It matters for safe retries."],
     ["How do you test an API before integrating with it?","Call it by hand in Postman or curl using environment variables for URLs and secrets, add response tests, then automate the sequence with the Collection Runner."]],
 quiz:[
  {id:"c15q1",kind:"Integration interview style",scen:"An API call from Postman returns 401 Unauthorized. What's the most likely cause?",
   opts:["The record doesn't exist","The access token is missing, invalid or expired","The user is authenticated but lacks permission for this object","The server crashed"],ans:1,
   why:["<b>B is right.</b> 401 means the server doesn't know who you are: the Authorization header is missing, malformed or holds an expired token. Get a new token and retry.","<b>A</b> would be 404, <b>C</b> would be 403, and <b>D</b> would be a 5xx."]},
  {id:"c15q2",kind:"Integration interview style",scen:"Which request creates a new Account through the Salesforce REST API?",
   opts:["GET /services/data/vXX.X/sobjects/Account?Name=Acme","POST /services/data/vXX.X/sobjects/Account with the JSON body {\"Name\": \"Acme\"}","PATCH /services/data/vXX.X/query with the Account in the body","DELETE /services/data/vXX.X/sobjects/Account"],ans:1,
   why:["<b>B is right.</b> POST to the sObject's collection URL with a JSON body creates a record and returns 201 with the new id.","GET only reads (<b>A</b>), the query resource is read-only (<b>C</b>), and DELETE removes records (<b>D</b>)."]}],
 res:[["trail","Trailhead: API Basics",TH+"modules/api_basics"],["trail","Quick Start: Connect Postman to Salesforce",TH+"projects/quick-start-connect-postman-to-salesforce"],
      ["doc","REST API Developer Guide",DOC+"api_rest.meta/api_rest/intro_rest.htm"],["do","Postman: Salesforce Developers workspace","https://www.postman.com/salesforce-developers"],
      ["watch","Learn Postman for API testing, step by step",YT+"wEOLZq-7DYs","Automation Step by Step · variables, environments, scripts"]]
});

/* ---------- Chapter 16 · Inbound: Salesforce APIs, OAuth, Apex REST ---------- */
CH.push({n:16,ph:"dev",part:"C",week:19,task:"w12-c16",mins:90,exams:"PD (part) · Interviews",short:"Inbound APIs & OAuth",
 title:"Integration 2: letting other systems in: Salesforce APIs, OAuth 2.0 and Apex REST",
 blurb:"REST, Bulk, SOAP, Composite and Pub/Sub APIs; OAuth flows; External Client Apps; your own REST endpoint.",
 lede:"When an ERP, a website or a mobile app needs Salesforce data, two questions decide the design: which API should it use, and how should it prove who it is? Get the second one wrong and you've handed someone the keys to the org. Since Spring '26, new Connected Apps are off by default and External Client Apps replace them; interviewers still say \"Connected App\", so know both names.",
 watch:[["v","2myol9hI28c","Salesforce integration crash course (100 min)","SFDCFacts Academy",98],["v","vgS1S8W0KoA","External Client App setup + REST testing in Postman","AITECHONE"],["v","GzwbnQgmMRY","Client Credentials flow + Postman demo","Salesforce AI Champions"],["v","nc5u-ss4Bm0","Create a custom REST resource in Apex","Coding With The Force"]],
 an:{h:"A hotel front desk",
  p:["A hotel never gives guests the master key. The <b>front desk</b> checks who you are, then hands you a <b>key card</b> that opens only your room and the gym, and stops working at checkout. If it expires mid-stay, you get it re-activated at the desk without proving who you are all over again.",
     "That's OAuth 2.0: the app never sees your password. Salesforce's login (the authorization server) checks identity and consent, then issues an <b>access token</b> (the key card) with limited <b>scopes</b> (which doors) and a lifetime, plus an optional <b>refresh token</b> (re-activation). The hotel also has different entrances for different traffic: guests, a freight lift, a formal reception (the different APIs)."],
  cols:["At the hotel","In Salesforce","Notes"],
  map:[["The front desk","Authorization server: /services/oauth2/authorize and /token","Part of every org (My Domain URL)"],["Registering as a business partner","External Client App (formerly Connected App)","Holds client id, secret or certificate, scopes, policies"],
       ["Key card","Access token","Sent as <code>Authorization: Bearer …</code>"],["Re-activation at the desk","Refresh token","Gets a new access token without logging in again"],
       ["Which doors open","Scopes (api, refresh_token, …) + the user's permissions","The token can never do more than its user"],["Guest entrance","REST API","Records, queries, Composite"],["Freight lift","Bulk API 2.0","Millions of records, asynchronously"],["A door you build yourself","Apex REST (@RestResource)","Your own endpoint and JSON shape"]]},
 fl:[{h:"OAuth 2.0 web server flow (authorization code with PKCE)",
  cap:"The user signs in on Salesforce's own page, never in your app. Your app receives a one-time code, exchanges it (with its PKCE verifier and, for server apps, its secret) for tokens, then calls APIs with the access token.",
  d:{w:760,h:380,
   n:{hu:[30,14,160,40,"User + browser","","2"],ha:[300,14,160,40,"Your app","","a"],hs:[570,14,160,40,"Salesforce","","2"],
      bu:[110,372,0,0,"","","x"],ba:[380,372,0,0,"","","x"],bs:[650,372,0,0,"","","x"],
      m1a:[380,92,0,0,"","","x"],m1b:[110,92,0,0,"","","x"],m2a:[110,136,0,0,"","","x"],m2b:[650,136,0,0,"","","x"],
      m3a:[650,180,0,0,"","","x"],m3b:[380,180,0,0,"","","x"],m4a:[380,224,0,0,"","","x"],m4b:[650,224,0,0,"","","x"],
      m5a:[650,268,0,0,"","","x"],m5b:[380,268,0,0,"","","x"],m6a:[380,312,0,0,"","","x"],m6b:[650,312,0,0,"","","x"],
      m7a:[650,352,0,0,"","","x"],m7b:[380,352,0,0,"","","x"]},
   e:[["hu","bu","","dx"],["ha","ba","","dx"],["hs","bs","","dx"],
      ["m1a","m1b","1 · redirect to Salesforce login"],["m2a","m2b","2 · user logs in and clicks Allow"],["m3a","m3b","3 · back to callback URL ?code=…","d"],
      ["m4a","m4b","4 · POST /token: code + PKCE verifier","a"],["m5a","m5b","5 · access token + refresh token","d"],["m6a","m6b","6 · API call: Bearer access token","a"],["m7a","m7b","7 · JSON response","d"]]}},
  {h:"Which OAuth flow should the integration use?",
   cap:"If a person signs in, use the web server flow with PKCE. Server-to-server with no person: JWT bearer (certificate) or client credentials (secret), both running as a dedicated integration user. Avoid the username-password flow: it's off by default in newer orgs.",
   d:{w:760,h:290,
    n:{st:[20,20,190,56,"An app needs access","","q"],d1:[250,20,240,56,"Is a person signing in?","","2"],r1:[540,20,200,56,"Web server flow + PKCE","refresh token for later","g"],
       d2:[250,120,240,56,"Can the server sign a JWT?","certificate + private key","2"],r2:[540,120,200,56,"JWT bearer flow","CI/CD, middleware","g"],
       r3:[540,220,200,56,"Client credentials flow","runs as an integration user","g"],x:[20,220,190,56,"Username-password flow","avoid: off by default","r"]},
    e:[["st","d1"],["d1","r1","yes"],["d1","d2","no"],["d2","r2","yes"],["d2","r3","no"]]}}],
 gap:{h:"Integrating as a real person with admin rights",
  p:"The fastest way to get an integration working is to give the other system an admin's username, password and security token. It also means the integration breaks when that person leaves, every change is audited as them, and a breach of the other system is a full breach of Salesforce.",
  badLab:"Anti-pattern",
  bad:`Integration "user"   priya@company.com  (a real person, System Administrator)
Credentials          username + password + security token in the ERP's config file
OAuth flow           username-password (off by default in newer orgs)

Priya leaves         → account deactivated → integration dies at 2 a.m.   ✗
ERP gets breached    → attacker is a Salesforce admin                     ✗
Audit trail          → "Priya" changed 40,000 records overnight           ✗`,lang:"text",
  goodLab:"Best practice",
  good:`Integration user   erp.integration@company.com
  Licence          Salesforce Integration (API only)
  Access           "ERP Sync" permission set: only Account, Order, Product,
                   only the fields the ERP needs
External Client App "ERP Sync"
  Flow             Client Credentials (or JWT bearer with a certificate)
  Run as           erp.integration@company.com
  Scopes           api (+ refresh_token only if needed)
  Policies         ERP server IP ranges, token timeout
Secrets            client secret or private key in the ERP's secret vault`,
  after:"one dedicated, least-privilege integration user per external system, authenticated with JWT bearer or client credentials through an External Client App. Never a person's login."},
 ex:{h:"Expose a Course API and call it from Postman",
  p:"<b>Business case:</b> the company website must read course details and create new courses in Salesforce. You'll build a custom REST endpoint, test it in Apex, register an External Client App, and call it from Postman with OAuth.",
  steps:[
   ["Write the Apex REST class.","Your endpoint lives at <code>/services/apexrest/courses/</code>. Returning explicit status codes and error bodies is what separates a real API from a demo:",`@RestResource(urlMapping='/courses/*')
global with sharing class CourseApi {

  global class CourseDto {                // the JSON shape you promise callers
    public String name;
    public Integer capacity;
    public Date startDate;
  }

  // GET /services/apexrest/courses/a01...
  @HttpGet
  global static void getCourse() {
    RestResponse res = RestContext.response;
    res.addHeader('Content-Type', 'application/json');
    String courseId = RestContext.request.requestURI.substringAfterLast('/');
    List<Course__c> found = [SELECT Name, Capacity__c, Start_Date__c, Seats_Left__c
                             FROM Course__c WHERE Id = :courseId WITH USER_MODE];
    if (found.isEmpty()) {
      res.statusCode = 404;
      res.responseBody = Blob.valueOf('{"error": "Course not found"}');
      return;
    }
    res.statusCode = 200;
    res.responseBody = Blob.valueOf(JSON.serialize(found[0]));
  }

  // POST /services/apexrest/courses   {"name": "LWC 101", "capacity": 20, "startDate": "2027-03-01"}
  @HttpPost
  global static void createCourse() {
    RestResponse res = RestContext.response;
    res.addHeader('Content-Type', 'application/json');
    try {
      CourseDto dto = (CourseDto) JSON.deserialize(
          RestContext.request.requestBody.toString(), CourseDto.class);
      Course__c c = new Course__c(Name = dto.name, Capacity__c = dto.capacity,
                                  Start_Date__c = dto.startDate);
      insert as user c;
      res.statusCode = 201;
      res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, Object>{ 'id' => c.Id }));
    } catch (Exception e) {
      res.statusCode = 400;
      res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, Object>{ 'error' => e.getMessage() }));
    }
  }
}`],
   ["Test it without a network.","Fill RestContext yourself. A deleted record gives you a real Id that no longer exists:",`@isTest
private class CourseApiTest {
  @isTest
  static void returns404ForUnknownCourse() {
    Course__c gone = new Course__c(Name = 'Temp');
    insert gone;
    delete gone;

    RestRequest req = new RestRequest();
    req.requestURI = '/services/apexrest/courses/' + gone.Id;
    req.httpMethod = 'GET';
    RestContext.request = req;
    RestContext.response = new RestResponse();

    CourseApi.getCourse();
    Assert.areEqual(404, RestContext.response.statusCode);
  }
}`],
   ["Create an integration user and permission set.","A user with the Salesforce Integration licence (or a minimal profile in a Developer Edition org) and a permission set granting only Course access and Apex class access to <code>CourseApi</code>."],
   ["Register an External Client App.","Setup → External Client App Manager → New. Enable OAuth, callback URL <code>https://oauth.pstmn.io/v1/callback</code> (Postman's), scopes <i>api</i> and <i>refresh_token</i>. Enable the <b>Client Credentials Flow</b> and, in the app's policies, set the <i>Run As</i> user to your integration user. Copy the consumer key and secret."],
   ["Get a token.","In Postman: Authorization → OAuth 2.0 → Grant type Client Credentials → Access Token URL <code>https://&lt;your-domain&gt;.my.salesforce.com/services/oauth2/token</code>. Behind the scenes it sends:",`POST https://<your-domain>.my.salesforce.com/services/oauth2/token
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&client_id=3MVG9...&client_secret=****

HTTP/1.1 200 OK
{ "access_token": "00D...!AQ...", "instance_url": "https://<your-domain>.my.salesforce.com",
  "token_type": "Bearer", "issued_at": "...", "signature": "..." }`,"http"],
   ["Call your endpoint.","GET <code>{{instance_url}}/services/apexrest/courses/{{courseId}}</code> with the Bearer token. Then POST a JSON body and check the 201. Send bad JSON and check you get a 400 with a readable error."],
   ["Do several operations in one call with Composite.","Fewer round trips, and with allOrNone everything succeeds or nothing does:",`POST /services/data/v65.0/composite
{
  "allOrNone": true,
  "compositeRequest": [
    { "method": "POST", "url": "/services/data/v65.0/sobjects/Account",
      "referenceId": "acct", "body": { "Name": "Globex" } },
    { "method": "POST", "url": "/services/data/v65.0/sobjects/Contact",
      "referenceId": "con", "body": { "LastName": "Rao", "AccountId": "@{acct.id}" } }
  ]
}`,"json"]]},
 radar:[
  ["Bulk API 2.0","For loads in the hundreds of thousands to millions: upload CSV, Salesforce processes it asynchronously, you download results."],
  ["Pub/Sub API","gRPC-based API for subscribing to platform events and Change Data Capture from outside Salesforce (Chapter 18)."],
  ["GraphQL API","Fetch exactly the fields you need from several related objects in one request; popular with mobile and web front ends."],
  ["API limits","Orgs have a 24-hour API request allowance based on edition and licences. Check it with the <code>/limits</code> resource and Setup → System Overview."],
  ["Apex SOAP web services","<code>webservice static</code> methods in a global class generate a WSDL, for partners that only speak SOAP."],
  ["Connected App → External Client App","Existing Connected Apps keep working; new integrations should use External Client Apps, which are packageable and separate developer settings from admin policies."]],
 iq:[["Which Salesforce API would you use for…?","Single records or small batches from an app: REST (or Composite). Millions of records: Bulk API 2.0. Legacy enterprise systems that need a WSDL: SOAP API. Listening to events: Pub/Sub API. A custom contract or business logic: Apex REST."],
     ["Authentication vs authorization?","Authentication proves who you are (logging in). Authorization decides what you may do (scopes, permissions). OAuth is an authorization framework that relies on the identity provider for authentication."],
     ["Access token vs refresh token?","The access token is short-lived and sent with every API call. The refresh token is long-lived, stored securely, and used only to get a new access token without the user logging in again."],
     ["When would you build Apex REST instead of using the standard REST API?","When callers need one call that performs business logic across several objects, a stable contract that hides your data model, or custom validation and error messages."],
     ["Why a dedicated integration user?","Least privilege, a clear audit trail, and an integration that doesn't break when a person leaves or changes role."]],
 quiz:[
  {id:"c16q1",kind:"Integration interview style",scen:"A nightly job on another server must push data into Salesforce with no person involved. Which approach is best?",
   opts:["The username-password flow with an admin's credentials","Client credentials or JWT bearer flow through an External Client App that runs as a dedicated integration user","The web server flow, with someone logging in every night","A session Id copied from a browser"],ans:1,
   why:["<b>B is right.</b> Both flows are designed for server-to-server access with no user present, and running as a least-privilege integration user keeps access minimal and auditable.","<b>A</b> exposes a person's password and admin rights and is off by default in newer orgs. <b>C</b> needs a human. <b>D</b> is fragile and insecure."]},
  {id:"c16q2",kind:"Integration interview style",scen:"An ERP sends 5 million records to Salesforce every night. Which API fits best?",
   opts:["REST API, one record per call","Bulk API 2.0","An Apex REST endpoint called once per record","SOAP API, one record per call"],ans:1,
   why:["<b>B is right.</b> Bulk API 2.0 processes very large data sets asynchronously in batches and uses far fewer API calls.","One call per record (<b>A</b>, <b>C</b>, <b>D</b>) would take millions of API requests and blow through the daily limit."]}],
 res:[["trail","Trailhead: API Basics",TH+"modules/api_basics"],["trail","Trailhead: External Client App Basics",TH+"modules/external-client-app-basics"],
      ["trail","Trailhead: Apex Integration Services",TH+"modules/apex_integration_services","Includes Apex REST and SOAP web services"],["super","Superbadge: Apex Web Services",TH+"superbadges/superbadge-custom-api-sbu"],
      ["doc","OAuth authorization flows","https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5"]]
});

/* ---------- Chapter 17 · Outbound callouts & third-party APIs ---------- */
CH.push({n:17,ph:"dev",part:"C",week:20,task:"w12-c17",mins:85,exams:"PD · Interviews",short:"Callouts & 3rd-party APIs",
 title:"Integration 3: calling third-party APIs: callouts, Named Credentials and error handling",
 blurb:"HttpRequest, Named and External Credentials, timeouts, retries, idempotency, async callouts, mocks, no-code options.",
 lede:"Payment gateways, shipping, tax, SMS, ERPs, AI services: sooner or later your Salesforce logic must call someone else's API. Doing it safely means three things: secrets never live in code, the save never waits on someone else's server, and every failure has a plan.",
 watch:[["v","DLwB4MEZ6yI","Apex: basic REST callouts","Salesforce Developers · Quick Takes"],["v","VGLp6g5VRBo","Apex callouts with improved Named Credentials","Salesforce Developers · Mini Hacks"],["v","IeBSjssR51M","Named Credentials and External Credentials in outbound integration","Salesforce & Interviews"],["v","WuEZJtHrX0g","How to make HTTP callouts from Salesforce without code","Firstly Inc · Flow's HTTP Callout"]],
 an:{h:"Phoning a supplier from your shop",
  p:["Your shop orders stock by phone. The number and the account password aren't written on a sticky note by the till; they're in the manager's locked directory (<b>Named Credential</b>: where to call; <b>External Credential</b>: how to prove who you are). Staff are allowed to use the directory, but never see the password (<b>permission set access</b> to the credential).",
     "Good staff don't keep a customer waiting at the till while the supplier is on hold: they take a note and call back (<b>async callout</b>). If the line is dead, they try again later (<b>retry</b>), and they quote an order number so a repeated call doesn't send two deliveries (<b>idempotency key</b>). New staff practise with a role-play supplier (<b>mock</b>)."],
  cols:["At the shop","In Salesforce","Why"],
  map:[["The supplier's number","Named Credential (URL)","Code says <code>callout:Payments/v1/charges</code>; the URL can differ per sandbox"],["The account password in the safe","External Credential + principal","Secrets stored encrypted, never in code or Git"],
       ["\"You may use the safe\"","Permission set → External Credential Principal Access","Only authorised users and processes can call"],["Calling back later","Queueable with Database.AllowsCallouts","The save never waits on a third party"],
       ["Order number on every call","Idempotency-Key header","Retries don't double-charge"],["Role-play supplier","HttpCalloutMock","Tests can't make real callouts"]]},
 fl:[{h:"What happens on callout:Payments/…",
  cap:"Apex or Flow names a Named Credential. It supplies the URL and points to an External Credential, which supplies the authentication (OAuth, JWT, AWS signature, or custom headers such as an API key). A permission set decides who may use it. In tests, a mock stands in for the API.",
  d:{w:760,h:224,
   n:{ap:[16,40,150,56,"Apex or Flow","callout:Payments/…","a"],nc:[210,40,170,56,"Named Credential","URL + which auth","2"],ec:[420,40,170,56,"External Credential","protocol + principal","2"],
      api:[630,40,120,56,"External API","Stripe, ERP, …","g"],ps:[420,150,170,56,"Permission set","grants the principal","2"],mk:[16,150,150,56,"HttpCalloutMock","in tests","b"]},
   e:[["ap","nc"],["nc","ec"],["ec","api","","g"],["ps","ec","allows"],["mk","ap","stands in","d"]]}},
  {h:"Calling out safely from a save",
   cap:"The save hands work to a Queueable. The callout's result decides what happens next: success updates the record, a 4xx needs a human (retrying won't help), and a 5xx or timeout is retried with backoff, a limited number of times.",
   d:{w:760,h:276,
    n:{tr:[10,100,130,60,"Record saved","trigger or flow","2"],q:[200,100,140,60,"Queueable","AllowsCallouts","a"],cl:[374,100,130,60,"Callout","timeout 10–120 s","2"],
       ok:[560,16,190,52,"2xx → update record","","g"],c4:[560,100,190,52,"4xx → log, alert a human","don't retry","r"],c5:[560,184,190,52,"5xx / timeout → retry","re-enqueue with backoff","b"]},
    e:[["tr","q","enqueue"],["q","cl"],["cl","ok","","g","r","l"],["cl","c4","","r","r","l"],["cl","c5","","","r","l"],["c5","q","retry if attempts < 3","d","b","b"]]}}],
 gap:{h:"Hard-coded endpoints, secrets in code, and no plan for failure",
  p:"Most first callouts look like the left panel. The secret ends up in Git forever, the URL is wrong in every sandbox, the default 10-second timeout fires on a slow day, and a non-200 response is treated as success. Interviewers love asking \"what happens when the API is down?\"",
  badLab:"Anti-pattern",
  bad:`public class PaymentService {
  public static String charge(Decimal amount) {
    HttpRequest req = new HttpRequest();
    req.setEndpoint('https://api.payments.example.com/v1/charges'); // ✗ hard-coded URL
    req.setHeader('Authorization', 'Bearer sk_live_51Hx...');        // ✗ secret in code + Git
    req.setMethod('POST');
    req.setBody('{"amount":' + amount + '}');                        // ✗ hand-built JSON
    HttpResponse res = new Http().send(req);                         // ✗ default timeout, no retry
    return res.getBody();                                            // ✗ status code ignored
  }
}`,
  goodLab:"Best practice",
  good:`public with sharing class PaymentService {
  public class ChargeResult { public String id; public String status; }
  public class PaymentException extends Exception {}

  public static ChargeResult charge(Decimal amount, String idempotencyKey) {
    HttpRequest req = new HttpRequest();
    req.setEndpoint('callout:Payments/v1/charges');   // URL + auth live in Setup
    req.setMethod('POST');
    req.setTimeout(20000);                             // ms, max 120,000
    req.setHeader('Content-Type', 'application/json');
    req.setHeader('Idempotency-Key', idempotencyKey);  // a retry can't double-charge
    req.setBody(JSON.serialize(new Map<String, Object>{
      'amount' => (amount * 100).intValue(), 'currency' => 'usd' }));

    HttpResponse res = new Http().send(req);
    Integer code = res.getStatusCode();
    if (code >= 200 && code < 300) {
      return (ChargeResult) JSON.deserialize(res.getBody(), ChargeResult.class);
    }
    // 4xx: our request is wrong, don't retry. 5xx: their side, retry later.
    throw new PaymentException('Payments API ' + code + ': ' + res.getBody());
  }
}`,lang:"apex",
  after:"secrets in External Credentials, URLs in Named Credentials, callouts in async jobs, an explicit timeout, a check on every status code, and an idempotency key on anything that creates or charges."},
 ex:{h:"Show course fees in the student's currency",
  p:"<b>Business case:</b> courses are priced in US dollars; international students want to see the fee in their own currency. You'll call a free exchange-rate API, first by hand, then from Apex through a Named Credential, with a test.",
  steps:[
   ["Prove the API in Postman.","GET <code>https://open.er-api.com/v6/latest/USD</code> (free, no key). Note the shape: a <code>rates</code> object with one number per currency code."],
   ["Create the External Credential.","Setup → Named Credentials → External Credentials → New. Label <i>Rates</i>, protocol <b>Custom</b>, and one Named Principal. This free API needs no header; for a keyed API you'd add a principal parameter <code>apiKey</code> and a custom header such as <code>x-api-key: {!$Credential.Rates.apiKey}</code>, so the key never appears in code."],
   ["Create the Named Credential.","Named Credentials → New: label <i>Rates</i>, URL <code>https://open.er-api.com</code>, External Credential <i>Rates</i>. (Tick <i>Allow formulas in HTTP header</i> when you use a header formula.)"],
   ["Grant access.","Create a permission set <i>Rates API</i> → External Credential Principal Access → add <i>Rates</i>. Assign it to yourself and to any user whose actions trigger the callout."],
   ["Write the service.","",`public with sharing class RatesService {
  public class RatesResponse { public Map<String, Decimal> rates; }
  public class RatesException extends Exception {}

  public static Decimal convert(Decimal amountUsd, String currencyCode) {
    HttpRequest req = new HttpRequest();
    req.setEndpoint('callout:Rates/v6/latest/USD');   // the Named Credential
    req.setMethod('GET');
    req.setTimeout(10000);
    HttpResponse res = new Http().send(req);
    if (res.getStatusCode() != 200) {
      throw new RatesException('Rates API returned ' + res.getStatusCode());
    }
    // deserialize ignores fields the class doesn't declare
    RatesResponse body = (RatesResponse) JSON.deserialize(res.getBody(), RatesResponse.class);
    Decimal rate = body.rates.get(currencyCode);
    if (rate == null) throw new RatesException('Unknown currency ' + currencyCode);
    return (amountUsd * rate).setScale(2);
  }
}`],
   ["Try it.","Execute Anonymous: <code>System.debug(RatesService.convert(400, 'INR'));</code>. Then look at the debug log's <code>CALLOUT_REQUEST</code> and <code>CALLOUT_RESPONSE</code> lines."],
   ["Test it with a mock.","Reuse <code>RatesMock</code> from Chapter 12, which returns a rate of 83.2 for INR:",`@isTest
private class RatesServiceTest {
  @isTest
  static void convertsUsingTheRate() {
    Test.setMock(HttpCalloutMock.class, new RatesMock());
    Test.startTest();
    Decimal inr = RatesService.convert(100, 'INR');
    Test.stopTest();
    Assert.areEqual(8320.00, inr);
  }
}`],
   ["Know the no-code options.","Flow Builder can create an <b>HTTP Callout</b> action from a Named Credential and a sample response, and <b>External Services</b> imports an OpenAPI spec and turns each operation into an action usable in Flow and by Agentforce agents. For slow APIs called from an LWC, an Apex <b>Continuation</b> avoids tying up a server thread."]]},
 radar:[
  ["Named vs per-user principals","A named principal uses one shared identity for everyone; per-user principals make each Salesforce user authenticate to the external system as themselves."],
  ["OAuth for outbound calls","External Credentials can run OAuth client credentials or JWT flows against the other system and refresh tokens for you."],
  ["Callout limits","100 callouts per transaction and 120 seconds of total callout time; no callout after uncommitted DML in the same transaction."],
  ["Remote Site Settings","The legacy way to allow an endpoint. Named Credentials don't need one, which is one more reason to use them."],
  ["Logging","Write a custom Integration_Log__c (or use an open-source logger) for every failure, with the request id and status, so support can answer \"did it send?\""],
  ["Mutual TLS and certificates","Banks and governments may require client certificates; upload them in Certificate and Key Management and reference them from the credential."]],
 iq:[["What is a Named Credential and why use it?","Setup metadata holding an endpoint URL and a link to an External Credential with the authentication. Code uses callout:Name, so there are no secrets in code, URLs can differ per org, and token handling is automatic."],
     ["Named Credential vs External Credential?","The Named Credential is where to call (URL, callout options). The External Credential is how to authenticate (protocol, principals, secrets), and permission sets grant access to its principals."],
     ["What does \"You have uncommitted work pending\" mean?","You made DML and then attempted a callout in the same transaction. Make callouts before DML, or move the callout into an async job."],
     ["How do you call an API from a trigger?","Enqueue a Queueable that implements Database.AllowsCallouts (or a future method with callout=true), pass record Ids, query inside the job, and make one callout per batch where the API allows it."],
     ["How do you make retries safe?","Retry only on 5xx and timeouts, with a capped number of attempts and increasing delays, and send an idempotency key so a repeated request doesn't repeat the side effect."]],
 quiz:[
  {id:"c17q1",kind:"Platform Developer style",scen:"A trigger must send new Orders to an external fulfilment API. What's the correct design?",
   opts:["Make the callout directly in the trigger","Enqueue a Queueable that implements Database.AllowsCallouts and sends the orders in one request","Use a before trigger so the callout runs before the save","Set the HTTP timeout to 0 so it doesn't block"],ans:1,
   why:["<b>B is right.</b> Synchronous callouts aren't allowed in triggers. A Queueable with Database.AllowsCallouts runs after the save in its own transaction and can batch the orders into one request.","<b>A</b> and <b>C</b> throw a CalloutException. <b>D</b> isn't a valid way around the rule."]},
  {id:"c17q2",kind:"Platform Developer style",scen:"Apex inserts a log record, then makes a callout, and fails with \"You have uncommitted work pending\". What's the fix?",
   opts:["Make the callout before the DML, or move the callout into an async job","Declare the class without sharing","Increase the callout timeout","Wrap the callout in try/catch"],ans:0,
   why:["<b>A is right.</b> A callout can't follow uncommitted DML in the same transaction. Reorder (callout first, then DML) or put the callout in a Queueable or future method.","Sharing (<b>B</b>), timeouts (<b>C</b>) and try/catch (<b>D</b>) don't change the rule."]}],
 res:[["trail","Trailhead: Apex Integration Services",TH+"modules/apex_integration_services","REST and SOAP callouts, mocks"],["trail","Trailhead: External Services",TH+"modules/external-services"],
      ["super","Superbadge: Apex Callouts",TH+"superbadges/superbadge-apex-callouts-sbu"],["watch","Zero-code HTTP POST from Flow's HTTP Callout",YT+"Pa8TE3-U-7Y","Firstly Inc"]]
});

/* ---------- Chapter 18 · Events, middleware & Slack ---------- */
CH.push({n:18,ph:"dev",part:"C",week:22,task:"w14-c18",mins:90,exams:"Interviews · AFS (Slack)",short:"Events, MuleSoft & Slack",
 title:"Integration 4: events, middleware and Slack: plugging other platforms into your business process",
 blurb:"The six integration patterns, Platform Events, Change Data Capture, MuleSoft, Salesforce Connect, webhooks and Slack.",
 lede:"Real businesses run on many systems: an ERP for invoices, a payment provider, a learning platform, Slack for people. Point-to-point calls between all of them turn into spaghetti. This chapter shows how architects connect them so each system can change, fail or be added without breaking the others.",
 watch:[["v","JO511z7vu0s","Platform Events vs Change Data Capture, fully explained","SFDC with DC"],["v","TIJh8eRxcEo","Get started with Slack actions in Salesforce Flow","Salesforce Developers · Mini Hacks"],["v","2SJKEd0UXKg","Integrating Slack with Salesforce using Apex, Flows & webhooks","Salesforce Hunt"],["p","PLb61lESgk6hhqwnhkIlyhbgra4kPZKc9x","MuleSoft from Start: a beginner's guide","ProstDev · Session 2 explains API-led connectivity"],["v","Qcm_b2Y5sh4","Salesforce Connect: external objects","Salesforce Explorer"]],
 an:{h:"Phone calls vs a radio station",
  p:["Point-to-point integration is phone calls: when an order is placed, Salesforce rings the ERP, waits, then rings the warehouse, waits, then rings Slack. If the ERP doesn't answer, nobody else hears the news, and every new system means another call to add.",
     "Event-driven integration is a <b>radio station</b>. Salesforce announces \"Order placed!\" once (a <b>Platform Event</b>). Anyone tuned in reacts at their own pace, and a listener that was briefly offline can catch up (replay). <b>Change Data Capture</b> is a newsreader who announces every change to chosen records automatically. <b>MuleSoft</b> is the switchboard and translator between many systems, and <b>Salesforce Connect</b> is a window into another building's storeroom: you see the stock without moving it."],
  cols:["Everyday version","Salesforce tool","Pattern"],
  map:[["Calling and waiting for an answer","Apex callout, External Services","Request and reply"],["A radio announcement","Platform Events","Fire and forget"],["The newsreader for every change","Change Data Capture (CDC)","UI update / data sync"],
       ["Nightly delivery truck","Bulk API, ETL, Data Loader CLI","Batch data synchronization"],["Visitors entering your building","REST, Bulk and Apex REST APIs","Remote call-in"],["A window into the storeroom next door","Salesforce Connect (external objects), Data 360 zero copy","Data virtualization"],
       ["The switchboard and translator","MuleSoft Anypoint Platform","Middleware for many systems"],["The office chat room","Slack + Salesforce","People and agents in the loop"]]},
 fl:[{h:"The six integration patterns",
  cap:"Salesforce's integration patterns grouped by who starts the conversation. Pick the pattern first, then the tool.",
  d:{w:760,h:316,
   g:[[8,8,244,300,"SALESFORCE CALLS OUT"],[258,8,244,300,"OTHERS CALL IN"],[508,8,244,300,"DATA STAYS PUT"]],
   n:{p1:[22,44,216,72,"Request & reply","wait for the answer|callout from an LWC or flow","2"],p2:[22,130,216,72,"Fire & forget","send and move on|Platform Event, Queueable","a"],p3:[22,216,216,72,"Batch sync","nightly bulk export|ETL, Bulk API","2"],
      p4:[272,44,216,72,"Remote call-in","they create or update records|REST, Bulk, Apex REST","a"],p5:[272,130,216,72,"UI update on change","screens refresh themselves|CDC, Pub/Sub, empApi","2"],
      p6:[522,44,216,72,"Data virtualization","see it, don't copy it|Salesforce Connect, zero copy","2"]}}},
  {h:"One business process, five platforms",
   cap:"A won deal publishes one Platform Event. MuleSoft turns it into an ERP invoice, a flow posts to Slack, and an Apex subscriber queues the learning-platform provisioning. The payment provider's webhook comes back through MuleSoft, which updates Salesforce over the REST API.",
   d:{w:760,h:230,
    n:{op:[16,40,160,56,"Opportunity won","in Salesforce","a"],pe:[226,40,160,56,"Platform Event","Order_Placed__e","b"],mu:[440,40,150,56,"MuleSoft","process API","2"],
       er:[640,40,110,56,"ERP","invoice","2"],sl:[16,150,160,56,"Flow → Slack","#deals channel","2"],lm:[440,150,150,56,"Apex subscriber","→ LMS seats","2"],pay:[624,150,126,56,"Payments","provider webhook","2"]},
    e:[["op","pe","publish"],["pe","mu","subscribe"],["mu","er","System API"],["pe","sl","","","b","r"],["pe","lm","","","b","l"],["pay","mu","webhook","d"],["mu","op","REST: payment status","d","t","t"]]}}],
 gap:{h:"One class that calls every system in turn",
  p:"The first integration usually calls the ERP. The second adds Slack to the same method, the third adds the LMS. Now one slow or failing system blocks the rest, every new system means editing and redeploying the class, and nobody can tell which call failed.",
  badLab:"Anti-pattern: point-to-point chain",
  bad:`// After a deal is won, one Queueable calls everyone
public void execute(QueueableContext ctx) {
  callErp(orderIds);     // ✗ ERP down → Slack and LMS never run
  callSlack(orderIds);   // ✗ each new system = edit + redeploy this class
  callLms(orderIds);     // ✗ retries and errors for 3 systems tangled together
}`,
  goodLab:"Best practice: publish one event",
  good:`// Salesforce announces the fact ONCE; each system subscribes on its own.
List<Order_Placed__e> events = new List<Order_Placed__e>();
for (Opportunity o : wonDeals) {                 // queried earlier with Account.Name
  events.add(new Order_Placed__e(
    Opportunity_Id__c = o.Id,
    Amount__c         = o.Amount,
    Account_Name__c   = o.Account.Name));
}
List<Database.SaveResult> results = EventBus.publish(events);

// Independent subscribers:
//  • MuleSoft (Pub/Sub API)          → ERP invoice
//  • platform event–triggered flow   → Slack #deals message
//  • Apex trigger on Order_Placed__e → provisioning request for the LMS
// Add a fourth system tomorrow without touching this code.`,lang:"apex",
  after:"announce business facts as events and let each system subscribe. Reserve direct request-and-reply calls for cases where the user must wait for the answer."},
 ex:{h:"Build the order process with an event, a subscriber, CDC and Slack",
  p:"<b>Business case:</b> when a course deal is won, the ERP, the learning platform and the sales team on Slack all need to know, and the ERP wants every Account change in near real time.",
  steps:[
   ["Define the event.","Setup → Platform Events → New: <i>Order Placed</i> (<code>Order_Placed__e</code>), Publish Behavior <b>Publish After Commit</b> (subscribers only hear about saves that really happened). Fields: <code>Opportunity_Id__c</code> (Text 18), <code>Amount__c</code> (Number), <code>Account_Name__c</code> (Text)."],
   ["Publish it.","Either a record-triggered flow on Opportunity (Stage = Closed Won, only when changed) with a Create Records element on Order Placed, or the Apex in the gap check above."],
   ["Subscribe with Apex.","Platform-event triggers run after the event is published, as the Automated Process user. Keep them fast: record what needs doing and let a job do slow work:",`trigger OrderPlacedSubscriber on Order_Placed__e (after insert) {
  List<Provisioning_Request__c> reqs = new List<Provisioning_Request__c>();
  for (Order_Placed__e e : Trigger.new) {
    reqs.add(new Provisioning_Request__c(
      Opportunity_Id__c = e.Opportunity_Id__c, Status__c = 'Pending'));
  }
  insert reqs;   // a Queueable picks these up and calls the LMS (Chapter 17)
}`],
   ["Test publishing and delivery.","<code>Test.getEventBus().deliver()</code> delivers events immediately so the subscriber runs inside the test:",`@isTest
private class OrderPlacedTest {
  @isTest
  static void subscriberCreatesProvisioningRequest() {
    Test.startTest();
    EventBus.publish(new Order_Placed__e(Opportunity_Id__c = '006000000000001', Amount__c = 500));
    Test.getEventBus().deliver();
    Test.stopTest();
    Assert.areEqual(1, [SELECT COUNT() FROM Provisioning_Request__c WHERE Status__c = 'Pending']);
  }
}`],
   ["Tell Slack.","Connect your org to Slack (Setup → Slack integration setup), then build a <b>platform event–triggered flow</b> on Order Placed with a Slack action that sends a message to <code>#deals</code>, using the event's fields in the text. Without Slack connected, practise with a Create Task element instead."],
   ["Stream Account changes with Change Data Capture.","Setup → Change Data Capture → add Account. Every create, update, delete and undelete now publishes an <code>AccountChangeEvent</code>, which MuleSoft or any Pub/Sub API client can subscribe to. You can also react in Apex:",`trigger AccountChangeListener on AccountChangeEvent (after insert) {
  for (AccountChangeEvent e : Trigger.new) {
    EventBus.ChangeEventHeader h = e.ChangeEventHeader;
    System.debug(h.changeType + ' ' + h.recordIds + ' changed: ' + h.changedFields);
  }
}`],
   ["Pick the right Slack integration.","<div class='tablewrap'><table class='map'><thead><tr><th>Need</th><th>Use</th></tr></thead><tbody><tr><td>Notify a channel when something happens</td><td>Slack actions in Flow (needs the org connected to Slack)</td></tr><tr><td>See and update records from Slack</td><td>Salesforce's apps for Slack (record previews, alerts)</td></tr><tr><td>A custom message format from code</td><td>Apex callout to Slack's Web API (<code>chat.postMessage</code>) through a Named Credential holding a bot token</td></tr><tr><td>Automation that starts in Slack</td><td>Slack Workflow Builder with Salesforce steps</td></tr><tr><td>AI help where people work</td><td>Agentforce in Slack (Chapter 21)</td></tr></tbody></table></div>"],
   ["Know when to bring in MuleSoft.","Use middleware when many systems are involved, formats need translating, or you need central retries and monitoring. MuleSoft's <b>API-led connectivity</b> stacks three layers: <i>System APIs</i> unlock each backend (ERP, Salesforce), <i>Process APIs</i> orchestrate a business process (place order), and <i>Experience APIs</i> shape data for each channel (mobile app, partner portal). MuleSoft Composer covers simple flows without code."]]},
 radar:[
  ["Pub/Sub API and replay","External subscribers use the gRPC Pub/Sub API. Events are retained for 72 hours, and a replay id lets a subscriber resume where it stopped."],
  ["Publish After Commit vs Immediately","After Commit for business facts (only if the save succeeds); Immediately for things like logging that must survive a rollback."],
  ["Event allocations","Orgs have hourly and daily limits on event publishing and delivery. High-volume designs need capacity planning."],
  ["Receiving webhooks safely","Expose an Apex REST endpoint on a Salesforce Site only with a minimal guest profile and verify the sender's signature (HMAC), or let MuleSoft receive the webhook and call Salesforce with OAuth."],
  ["Outbound Messages","The legacy no-code SOAP notification; still callable from Flow and still found in older integrations."],
  ["Event Relay","Forwards platform events and change events to Amazon EventBridge for AWS-based systems."]],
 iq:[["Platform Events vs Change Data Capture?","Platform Events carry a business message you design and publish yourself (Order Placed). CDC publishes record changes (create, update, delete, undelete) automatically for objects you select, with no publishing code."],
     ["When do you need middleware like MuleSoft?","Many systems, data transformation between formats, orchestration across steps, central monitoring and retries, or reusable APIs for several consumers. For one simple callout, Apex or Flow is enough."],
     ["Name the integration patterns.","Request and reply, fire and forget, batch data synchronization, remote call-in, UI update based on data changes, and data virtualization."],
     ["How do you show external data without copying it?","Salesforce Connect with external objects (OData or a custom adapter) for CRM screens and reports, or Data 360 zero copy for analytics, segments and AI grounding."],
     ["How would you integrate Slack with Salesforce?","Flow's Slack actions for notifications, Salesforce's apps for Slack for working records in Slack, Apex calling Slack's Web API for custom messages, and Agentforce in Slack for AI assistance."]],
 quiz:[
  {id:"c18q1",kind:"Integration interview style",scen:"An ERP must receive every change to Account records in near real time, and the team doesn't want to write publishing code in Salesforce. What should they use?",
   opts:["Change Data Capture on Account, with the ERP subscribing through the Pub/Sub API","A nightly Data Loader export","A custom Platform Event published from an Account trigger","A scheduled Apex job that emails changes"],ans:0,
   why:["<b>A is right.</b> CDC publishes change events for selected objects automatically, including which fields changed, and external systems subscribe via the Pub/Sub API.","<b>B</b> isn't real time. <b>C</b> works but needs custom code to build and maintain. <b>D</b> isn't an integration."]},
  {id:"c18q2",kind:"Integration interview style",scen:"Service agents must see millions of order lines that live in the ERP, inside Salesforce screens, without copying them into Salesforce. What should the architect use?",
   opts:["A nightly batch import into a custom object","Salesforce Connect with external objects","The Data Import Wizard","Platform Events"],ans:1,
   why:["<b>B is right.</b> Salesforce Connect exposes external data as external objects that appear in record pages, related lists and reports, queried live from the source.","<b>A</b> and <b>C</b> copy the data. <b>D</b> sends notifications; it doesn't let users browse data."]}],
 res:[["trail","Trailhead: Platform Events Basics",TH+"modules/platform_events_basics"],["trail","Trailhead: Change Data Capture Basics",TH+"modules/change-data-capture"],["trail","Trailhead: Slack Basics",TH+"modules/slack-basics"],
      ["doc","Integration Patterns and Practices",DOC+"integration_patterns_and_practices.meta/integration_patterns_and_practices/integ_pat_intro_overview.htm"],["doc","Platform Events Developer Guide",DOC+"platform_events.meta/platform_events/platform_events_intro.htm"],
      ["watch","Create an external data source and external objects",YT+"YBfCxUohzx0","Quick Start: Salesforce Connect"]]
});
