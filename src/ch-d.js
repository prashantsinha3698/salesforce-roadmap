
/* =====================================================================
   PART D · DATA 360 & REVENUE CLOUD · Chapters 19–20
   PART E · AGENTFORCE & AI · Chapters 21–22
   PART F · OMNISTUDIO & THE WIDER PLATFORM · Chapter 23
   ===================================================================== */

/* ---------- Chapter 19 · Data 360 ---------- */
CH.push({n:19,ph:"clouds",part:"D",week:23,task:"w14-c19",mins:75,exams:"AFS (20%)",short:"Data 360",
 title:"Data 360: ingest, harmonize, unify, activate",
 blurb:"Data streams, DLOs and DMOs, identity resolution, calculated insights, segments, zero copy, AI grounding.",
 lede:"Data 360 (called Data Cloud until October 2025) is 20% of the Agentforce Specialist exam, because agents are only as good as the data they can see. It pulls customer data from everywhere, works out who is who, and serves that unified picture to CRM screens, marketing and AI.",
 watch:[["v","fx7C8KAjVqE","Data streams, DLOs & DMOs in Data 360","Peoplewoo Skills · continue with their Data 360 playlist"],["v","wvYTibJllvs","Data Cloud crash course: identity resolution & insights","Salesforce AI Champions"],["v","89_srdV0pwo","Unify, understand and act on customer data","Salesforce Explained · the business view"]],
 an:{h:"The records office of a hospital network",
  p:["A hospital network has clinics, a pharmacy, a lab and an app, each keeping its own patient files in its own format. The central records office receives copies from all of them (<b>ingest</b>), copies each onto one standard form (<b>harmonize</b>), and works out that \"A. Rao, born 1990\" at the lab and \"Asha Rao\" at the clinic are the same person (<b>identity resolution</b>), creating one master file (<b>unified profile</b>).",
     "Then it works out useful numbers, like visits per year (<b>calculated insights</b>), builds lists such as \"diabetic patients due a check-up\" (<b>segments</b>), and sends them where they're needed: reminders, doctors' screens, and the AI assistant answering patients (<b>activation</b> and <b>grounding</b>). For one partner's huge archive, it reads in place instead of copying (<b>zero copy</b>)."],
  cols:["Records office","Data 360","Notes"],
  map:[["Deliveries from each clinic","Data streams","Connectors: Salesforce CRM, Marketing Cloud, cloud storage, web and mobile SDKs, Ingestion API"],["The raw inbox tray","Data Lake Objects (DLO)","Source-shaped data; API names end in <code>__dll</code>"],
       ["The standard form","Data Model Objects (DMO)","A common model (Individual, Contact Point Email…); API names end in <code>__dlm</code>"],["\"Same person?\"","Identity resolution: match + reconciliation rules","Produces Unified Individual profiles"],
       ["Useful numbers","Calculated insights (SQL), streaming insights","Lifetime value, churn risk, last purchase"],["Outreach lists","Segments and activations","To Marketing Cloud, ad platforms, flows"],
       ["Reading a partner's archive in place","Zero copy data federation","Snowflake, Databricks, BigQuery, Redshift"],["The AI assistant's library","Unstructured data → search index → retriever","Grounds Agentforce answers (RAG)"]]},
 fl:[{h:"The Data 360 pipeline",
  cap:"Sources stream into Data Lake Objects, are mapped onto the standard Data Model Objects, unified into profiles by identity resolution, enriched with insights and segments, then activated to CRM, marketing, flows and AI agents.",
  d:{w:760,h:412,
   n:{c1:[16,16,130,44,"Salesforce CRM","","2"],c2:[166,16,130,44,"Snowflake","zero copy","2"],c3:[316,16,130,44,"Web / mobile SDK","","2"],c4:[466,16,130,44,"Cloud storage","S3, GCS, Azure","2"],c5:[616,16,128,44,"Ingestion API","","2"],
      s1:[170,90,420,46,"1 · Ingest","data streams land in Data Lake Objects (DLO)","2"],s2:[170,152,420,46,"2 · Harmonize","map DLO fields onto Data Model Objects (DMO)","2"],
      s3:[170,214,420,46,"3 · Unify","identity resolution → Unified Individual profiles","a"],s4:[170,276,420,46,"4 · Analyze","calculated insights, segments","2"],
      o1:[16,352,170,52,"Activation","Marketing Cloud, ads","g"],o2:[206,352,170,52,"CRM enrichment","related lists on Contact","g"],o3:[396,352,170,52,"Agent grounding","retrievers, prompts","g"],o4:[586,352,158,52,"Data actions","trigger flows, webhooks","g"]},
   e:[["c1","s1","","","b","t"],["c2","s1","","d","b","t"],["c3","s1","","","b","t"],["c4","s1","","","b","t"],["c5","s1","","","b","t"],["s1","s2"],["s2","s3"],["s3","s4"],
      ["s4","o1","","g","b","t"],["s4","o2","","g","b","t"],["s4","o3","","g","b","t"],["s4","o4","","g","b","t"]]}},
  {h:"Identity resolution, one customer at a time",
   cap:"Three source records disagree on name and contact details. Match rules decide they're the same person (here: same email, or fuzzy name plus same phone); reconciliation rules decide which value wins for each field.",
   d:{w:760,h:270,
    n:{r1:[16,26,210,64,"CRM Contact","Asha Rao · asha@ex.com|+91 98200 00001","2"],r2:[16,104,210,64,"Web shop customer","A. Rao · asha@ex.com","2"],r3:[16,182,210,64,"Support chat user","Asha R. · +91 98200 00001","2"],
       ru:[290,96,200,84,"Match rules","exact email, or|fuzzy name + exact phone","b"],un:[556,96,190,84,"Unified Individual","1 profile, 3 sources|LTV, last order, open cases","a"]},
    e:[["r1","ru","","","r","l"],["r2","ru","","","r","l"],["r3","ru","","","r","l"],["ru","un","match","a"]]}}],
 gap:{h:"Hand-written Apex matching instead of identity resolution",
  p:"Before Data 360, teams copied external customers into CRM objects and wrote nightly Apex to match them, usually on email alone. It misses people whose email changed, fills CRM storage with copies, and needs new code for every new source.",
  badLab:"Anti-pattern: DIY matching in Apex",
  bad:`// Nightly job: merge web-shop customers into Contacts
for (WebCustomer__c w : [SELECT Name, Email__c, Phone__c FROM WebCustomer__c]) {
  List<Contact> m = [SELECT Id FROM Contact WHERE Email = :w.Email__c];  // ✗ query per row
  if (m.isEmpty()) insert new Contact(LastName = w.Name, Email = w.Email__c);
  // ✗ misses "A. Rao" with a new email but the same phone
  // ✗ copies millions of web rows into CRM storage
  // ✗ every new source = more matching code
}`,lang:"apex",
  goodLab:"Best practice: declarative unification",
  good:`Data 360 setup, no code:
1. Data streams   Salesforce CRM (Contact) + web shop (cloud storage, daily)
2. Mapping        both → Individual, Contact Point Email, Contact Point Phone
3. Identity resolution ruleset "Customer"
     Match rule A    Email (exact, normalized)
     Match rule B    First name (fuzzy) + Last name (exact) + Phone (exact)
     Reconciliation  most recent Phone wins; CRM wins for Name
4. Result         Unified Individual, linked to every source record
5. Use it         insight "Lifetime value", segment "High-value learners",
                  a related list on Contact, grounding for an agent`,glang:"text",
  after:"unify identities in Data 360 with match and reconciliation rules, leave source systems as they are, and read the unified profile wherever you need it."},
 ex:{h:"Unify course customers and use them in CRM and AI",
  p:"<b>Business case:</b> learners appear in the CRM, the web shop and the support chat. The company wants one profile per learner, a lifetime-value number, a list of high-value learners, and an agent that knows a learner's history.",
  steps:[
   ["Get an org with Data 360.","Recent Developer Edition orgs include Data 360 and Agentforce with limited usage. If yours doesn't, use the special org the Data 360 Trailhead modules give you."],
   ["Create data streams.","Data 360 Setup → Data Streams → New → Salesforce CRM → the Contact bundle. Add a second source (the Trailhead module provides sample data). Each stream lands in a DLO."],
   ["Map to the data model.","Open each DLO's mapping and connect fields to standard DMOs: Individual (name), Contact Point Email, Contact Point Phone, and Sales Order for purchases. Mapping to the standard model is what lets identity resolution and every Salesforce app understand the data."],
   ["Resolve identities.","Identity Resolution → New ruleset. Add the two match rules from the gap check and reconciliation rules per field. Run it and open a Unified Individual to see which source records it links."],
   ["Calculate an insight.","Calculated insights are written in SQL over DMOs. The exact object and field names depend on your mappings, so treat this as the shape, not copy-paste:",`-- Lifetime value per unified customer (illustrative names)
SELECT
  UnifiedIndividual__dlm.ssot__Id__c   AS customer_id__c,
  SUM(SalesOrder__dlm.GrandTotal__c)    AS lifetime_value__c
FROM SalesOrder__dlm
JOIN UnifiedIndividual__dlm
  ON SalesOrder__dlm.SoldToCustomer__c = UnifiedIndividual__dlm.ssot__Id__c
GROUP BY customer_id__c`,"sql"],
   ["Segment and activate.","Segments → New: lifetime value greater than 1,000 and a course completed in the last year. Activate it to a target (Marketing Cloud, or a flow that creates tasks for advisors)."],
   ["Ground an agent.","Upload course handbooks to an <b>Agentforce Data Library</b>: Data 360 chunks and indexes them and creates a retriever. Chapter 22 uses that retriever, and the unified profile, to ground answers in real data."]]},
 radar:[
  ["Data spaces","Partition data, metadata and permissions inside one Data 360 instance, for example by brand or region."],
  ["Consumption pricing","Data 360 is metered in credits per operation (ingestion, unification, queries), so pipeline design affects cost."],
  ["Data graphs","Pre-joined, low-latency views of a profile and its related data, built for real-time use by agents and apps."],
  ["Streaming insights and data actions","Near real-time calculations that can fire flows or webhooks the moment a condition is met."],
  ["Zero copy both ways","Federate data in from Snowflake, Databricks, BigQuery or Redshift, and share Data 360 data out to them, without ETL copies."],
  ["Bring your own model","Einstein Studio connects your own or third-party AI models to Data 360 data."]],
 iq:[["DLO vs DMO?","A Data Lake Object holds ingested data in its source shape. A Data Model Object is the harmonized, standard shape that DLOs are mapped onto, which identity resolution, insights and apps use."],
     ["What does identity resolution do?","It applies match rules (exact, fuzzy, normalized) to decide which source records belong to the same person, and reconciliation rules to choose each field's winning value, producing Unified Individual profiles."],
     ["What's a calculated insight?","A metric defined in SQL over DMOs (lifetime value, number of cases, days since last order), computed per profile and usable in segments, CRM and AI."],
     ["What is zero copy?","Querying data where it lives (Snowflake, Databricks and others) through federation instead of copying it into Data 360."],
     ["Why does Agentforce care about Data 360?","Agents need trustworthy, unified context and searchable knowledge. Data 360 provides unified profiles, insights and the search indexes and retrievers used for grounding."]],
 quiz:[
  {id:"c19q1",kind:"Agentforce Specialist style",scen:"What does identity resolution produce in Data 360?",
   opts:["A backup copy of every source system","Unified profiles that link source records believed to be the same person, using match and reconciliation rules","Duplicate rules for the CRM","A list of users allowed to log in"],ans:1,
   why:["<b>B is right.</b> Identity resolution builds Unified Individual profiles from records across sources, with links back to each source record.","It doesn't back up data (<b>A</b>), configure CRM duplicate rules (<b>C</b>) or manage logins (<b>D</b>)."]},
  {id:"c19q2",kind:"Agentforce Specialist style",scen:"A retailer keeps years of purchase history in Snowflake and doesn't want to copy it, but wants it in Data 360 segments and agent grounding. What should they use?",
   opts:["Data Loader into custom objects","Zero copy data federation from Snowflake","Salesforce Connect external objects in the CRM","A nightly CSV export to the Ingestion API"],ans:1,
   why:["<b>B is right.</b> Zero copy federation lets Data 360 query Snowflake in place and use the data in segments, insights and grounding.","<b>A</b> and <b>D</b> copy data. <b>C</b> shows external data in CRM screens but doesn't make it available to Data 360 features."]}],
 res:[["trail","Trailhead: Data 360-Powered Experiences",TH+"modules/data-cloud-powered-experiences"],["trail","Trailhead: Data and Identity in Data 360",TH+"modules/data-and-identity-in-salesforce-cdp"],
      ["trail","Trailhead: Data 360 with Zero Copy",TH+"modules/data-cloud-with-zero-copy"],["trail","Trailhead: Agentforce Data Library Basics",TH+"modules/agentforce-data-library-basics"],
      ["read","Data Cloud renamed Data 360",BEN+"salesforce-data-cloud-renamed-to-data-360-as-part-of-agentforce-360/","Salesforce Ben"]]
});

/* ---------- Chapter 20 · Revenue Cloud ---------- */
CH.push({n:20,ph:"clouds",part:"D",week:24,task:"w14-c20",mins:60,exams:"Interviews",short:"Revenue Cloud & CPQ",
 title:"Revenue Cloud vs Salesforce CPQ: from quote to cash",
 blurb:"Product catalog, configurator, pricing, quotes, orders, fulfilment orchestration and billing, old and new.",
 lede:"Selling a simple product needs Opportunities and Quotes (Chapter 6). Selling bundles, subscriptions, tiered pricing and usage needs a quote-to-cash product. Salesforce CPQ is the older managed package; Revenue Cloud is the newer product built natively on the platform. Expect both in interviews, and lots of older orgs running CPQ.",
 watch:[["v","kNL-9njYHk4","Introduction to Revenue Cloud: CPQ & DRO","Salesforce Apex Hours"],["v","bdO2q8JAzog","Revenue Cloud Advanced vs Salesforce CPQ","Redtag"],["v","8KDYIkZy7pQ","Revenue Lifecycle Management: product catalog","Salesforce Apex Hours"],["v","REDFovC5kdo","Introduction to Salesforce CPQ (EP1)","Salesforce Apex Hours"]],
 an:{h:"Ordering a custom-built laptop",
  p:["On a laptop maker's website you pick a model from the <b>catalogue</b>, then <b>configure</b> it: processor, memory, warranty. Rules stop impossible combinations (this charger needs that battery). The <b>price</b> drops in visible steps: list price, a volume discount, your company's negotiated rate, a promo code. You get a <b>quote</b>, then an <b>order</b>.",
     "Behind the scenes, the order is split into jobs in the right sequence: build the hardware, install software, ship, start the software subscription (<b>fulfilment orchestration</b>). Then <b>billing</b> takes over: one invoice for the laptop, monthly invoices for the subscription, and charges for cloud storage you actually used (<b>usage</b>)."],
  cols:["Laptop shop","Quote to cash","Salesforce CPQ → Revenue Cloud"],
  map:[["The catalogue","Products, bundles and attributes","Products and options → Product Catalog Management"],["\"This charger needs that battery\"","Configuration rules","Product rules → constraint-based Product Configurator"],
       ["Price drops in steps","Price waterfall","Price rules, discount schedules, QCP → pricing procedures with decision tables"],["The written offer","Quote and quote lines","SBQQ__Quote__c → native Quote with transaction management"],
       ["Splitting the work","Fulfilment orchestration","(custom) → Dynamic Revenue Orchestrator (DRO)"],["Monthly invoices","Billing, invoices, usage rating","Salesforce Billing package → native billing and usage"]]},
 fl:[{h:"Two products, the same journey",
  cap:"Salesforce CPQ is a managed package (objects start with SBQQ__) layered on Sales Cloud. Revenue Cloud is built natively on the core platform, from catalog through configuration, pricing procedures and quotes to orchestrated fulfilment, assets and billing.",
  d:{w:760,h:296,
   g:[[8,8,744,128,"SALESFORCE CPQ · MANAGED PACKAGE (SBQQ__)"],[8,150,744,138,"REVENUE CLOUD · NATIVE ON THE PLATFORM"]],
   n:{c1:[20,48,130,64,"Product bundles","options, product rules","2"],c2:[166,48,130,64,"CPQ Quote","quote lines","2"],c3:[312,48,130,64,"Price rules","waterfall, QCP","2"],c4:[458,48,130,64,"Order / Contract","","2"],c5:[604,48,136,64,"Subscriptions","amend and renew","2"],
      r1:[20,192,130,64,"Product catalog","attributes, bundles","a"],r2:[166,192,130,64,"Configurator","constraint rules","a"],r3:[312,192,130,64,"Pricing procedure","decision tables","a"],r4:[458,192,130,64,"Quote → Order","transactions","a"],r5:[604,192,136,64,"Orchestration","DRO, assets, billing","a"]},
   e:[["c1","c2"],["c2","c3"],["c3","c4"],["c4","c5"],["r1","r2"],["r2","r3"],["r3","r4"],["r4","r5"]]}},
  {h:"A price waterfall",
   cap:"Every adjustment from list price to net price is an explicit, auditable step, so sales ops can explain (and change) any price without reading code.",
   d:{w:760,h:150,
    n:{w1:[10,44,130,64,"List price","1,000","2"],w2:[158,44,130,64,"Volume tier","−10% → 900","2"],w3:[306,44,130,64,"Contracted","−5% → 855","2"],w4:[454,44,130,64,"Manual","−20 → 835","2"],w5:[602,44,148,64,"Net unit price","835 × quantity","g"]},
    e:[["w1","w2"],["w2","w3"],["w3","w4"],["w4","w5","","g"]]}}],
 gap:{h:"Pricing rules hard-coded in Apex",
  p:"When standard Quotes aren't enough, developers often bolt pricing tiers onto a trigger. Every promotion becomes a deployment, sales ops can't see or change the rules, and hard-coded Ids break between orgs.",
  badLab:"Anti-pattern: discount tiers in a trigger",
  bad:`trigger QuoteLinePricing on QuoteLineItem (before insert, before update) {
  for (QuoteLineItem l : Trigger.new) {
    if (l.Quantity >= 100)      l.Discount = 15;   // ✗ tiers hard-coded
    else if (l.Quantity >= 50)  l.Discount = 10;   // ✗ sales ops can't change them
    else if (l.Quantity >= 10)  l.Discount = 5;    // ✗ every promotion = a deployment
    if (UserInfo.getUserRoleId() == '00E5g000000AbcD') {
      l.Discount += 5;                              // ✗ hard-coded Id (Chapter 1)
    }
  }
}`,lang:"apex",
  goodLab:"Best practice: pricing as configuration",
  good:`Revenue Cloud
  Pricing procedure "Standard pricing"
    1. List price        from the price book
    2. Volume tier       decision table: 10–49 → 5%, 50–99 → 10%, 100+ → 15%
    3. Contracted price  the account's negotiated price, if any
    4. Manual discount   approval required above 20%
  Sales ops edit decision-table rows in Setup. No deployment.

Salesforce CPQ (older orgs)
  Discount schedule (volume tiers) + price rules + approval rules`,glang:"text",
  after:"pricing belongs to the business. Keep it in pricing configuration (decision tables, discount schedules, price rules) and keep Apex for genuine integration or edge cases."},
 ex:{h:"Quote a course bundle for Acme, end to end",
  p:"<b>Business case:</b> Acme buys an <i>Admin Bootcamp Bundle</i>: 20 course seats, 20 exam vouchers and a 12-month practice-exam subscription billed monthly, at volume pricing.",
  steps:[
   ["Pick the product.","Existing CPQ customer? Stay on CPQ and follow its objects (SBQQ__). New implementation? Revenue Cloud. Many companies run CPQ today while planning a move."],
   ["Model the catalog.","A bundle product with three components: Course Seat (one-time), Exam Voucher (one-time), Practice Exams (subscription, monthly). Attributes such as delivery mode (online or classroom)."],
   ["Add a configuration rule.","\"Exam Voucher requires Course Seat\" and \"voucher quantity can't exceed seat quantity\", so reps can't build an invalid quote."],
   ["Set up pricing.","A volume decision table on Course Seat (the gap check's tiers) and a contracted price for Acme on Practice Exams."],
   ["Quote and approve.","Create the quote from the opportunity, configure the bundle, let pricing run, and submit for approval because the manual discount is over 20%. Generate the quote document."],
   ["Order and orchestrate.","Accepting the quote creates an order. Dynamic Revenue Orchestrator splits it into a fulfilment plan: provision LMS seats (a callout, Chapter 17), email vouchers, start the subscription. Each step can wait for the previous one."],
   ["Bill it.","An invoice for the one-time items and a monthly billing schedule for the subscription; usage-based products would be rated from usage records."],
   ["The developer's view in a CPQ org.","Reporting and integrations often read CPQ quotes directly (works only where the CPQ package is installed):",`SELECT Name, SBQQ__NetAmount__c,
       (SELECT SBQQ__Product__r.Name, SBQQ__Quantity__c, SBQQ__NetPrice__c
        FROM SBQQ__LineItems__r)
FROM SBQQ__Quote__c
WHERE SBQQ__Opportunity2__c = :oppId`]]},
 radar:[
  ["Amendments and renewals","Changing a live contract mid-term (prorated) and renewing at the end; the hardest part of subscription selling."],
  ["Quote Calculator Plugin","CPQ's JavaScript hook for custom pricing logic; powerful, but a frequent source of slow, hard-to-maintain quotes."],
  ["Business Rules Engine","Expression sets and decision matrices power Revenue Cloud pricing and are shared with Industries and OmniStudio (Chapter 23)."],
  ["APIs for headless quoting","Revenue Cloud exposes APIs to place quotes and orders from websites, partner portals or agents."],
  ["Names keep changing","Revenue Lifecycle Management (RLM), Revenue Cloud Advanced, Agentforce Revenue Management and Revenue Cloud refer to the same native product line over time."],
  ["Billing and revenue recognition","Invoices, payments, credit notes and revenue schedules connect quote-to-cash to finance systems."]],
 iq:[["CPQ vs Revenue Cloud?","Salesforce CPQ is a managed package (SBQQ namespace) on top of Sales Cloud, with product rules, price rules and the Quote Calculator Plugin. Revenue Cloud is native to the core platform, with a product catalog, constraint-based configurator, pricing procedures and decision tables, fulfilment orchestration and billing."],
     ["What is a price waterfall?","The ordered list of adjustments from list price to net price (volume, contracted, partner, manual discounts), visible and auditable on each line."],
     ["What's a bundle?","A parent product sold with configurable components (options), often with rules about which options go together."],
     ["What does Dynamic Revenue Orchestrator do?","Decomposes a sold order into fulfilment steps with dependencies (ship, provision, activate, bill) and tracks them to completion."],
     ["Amendment vs renewal?","An amendment changes an active contract before it ends (add seats mid-term). A renewal creates the next term's contract and quote when it ends."]],
 quiz:[
  {id:"c20q1",kind:"Revenue Cloud interview style",scen:"Which product is built natively on the core Salesforce platform rather than installed as a managed package?",
   opts:["Salesforce CPQ (SBQQ)","Revenue Cloud","Both are managed packages","Neither: both run outside Salesforce"],ans:1,
   why:["<b>B is right.</b> Revenue Cloud is built on the core platform with standard objects and services.","Salesforce CPQ is the managed package whose objects and fields start with SBQQ__."]},
  {id:"c20q2",kind:"Revenue Cloud interview style",scen:"A sold order must become separate steps: ship hardware, provision software licences, then start billing, in that order. Which Revenue Cloud capability handles this?",
   opts:["Product Configurator","Dynamic Revenue Orchestrator (fulfilment orchestration)","The price waterfall","Quote templates"],ans:1,
   why:["<b>B is right.</b> DRO decomposes orders into fulfilment plans with ordered, dependent steps and tracks their status.","The configurator (<b>A</b>) works before the quote, the waterfall (<b>C</b>) is pricing, and templates (<b>D</b>) format documents."]}],
 res:[["trail","Trailhead: Revenue Cloud foundations",TH+"modules/revenue-lifecycle-management-foundations"],["watch","Salesforce CPQ playlist","https://www.youtube.com/playlist?list=PLaGX-30v1lh1ze_DWRkHBlATk7MW5jkS3","Salesforce Apex Hours"]]
});

/* ---------- Chapter 21 · Agentforce ---------- */
CH.push({n:21,ph:"ai",part:"E",week:25,task:"w15-c21",mins:90,exams:"AFS (35%) · Admin (8%)",short:"Agentforce",
 title:"Agentforce: agents, subagents, instructions and actions",
 blurb:"The reasoning loop, subagents (formerly topics), Flow and Apex actions, Agent Script, the Trust Layer.",
 lede:"AI Agents is the biggest section of the Agentforce Specialist exam (35%). One naming change first: since April 2026 Salesforce calls <b>topics</b> \"<b>subagents</b>\" (same thing, new name), so you'll see both in docs, videos and possibly the exam. The core skill: knowing which parts an AI decides and which parts you must make deterministic.",
 watch:[["v","SngMdYfZ3TU","Your complete guide to creating an agent","Salesforce Ben"],["v","vNkYskZ0F4E","Introduction to Agent Script: the new Agentforce Builder","Salesforce Dev"],["v","6uwqMLePaP8","Agentforce agents: concepts, use cases and demo","Pratima"],["v","UlM8pilzqig","Building deterministic agents with Agent Script","Code With Sally"],["v","LEqw0mvu4qk","Create your first Agentforce Service Agent","Pratima"]],
 an:{h:"Hiring a new employee",
  p:["An agent is a new hire. Their <b>job description</b> says who they are and who they serve (the agent's role and description). They belong to a few <b>teams</b>, each with a clear remit, like \"refunds\" or \"order status\" (<b>subagents</b>, formerly topics). Each team has <b>training notes</b> (instructions) and a desk of <b>tools</b>: forms to fill, systems to look things up in (actions: flows, Apex, prompt templates).",
     "Their <b>judgement</b> decides which team a request belongs to and which tool to use (the reasoning engine). For some tasks the company insists on a strict checklist, every time (<b>Agent Script</b>). A compliance officer reads every message going out, removes private details and blocks anything toxic (the <b>Einstein Trust Layer</b>). And their badge only opens the doors their job needs (the agent's user and permissions)."],
  cols:["New employee","Agentforce","Where you set it"],
  map:[["Job description","Agent: role, description, channels","Agentforce Builder"],["Teams with a remit","Subagents (formerly topics): classification description + scope","Agentforce Builder"],
       ["Training notes","Instructions","Per subagent, in plain language"],["Tools on the desk","Actions: autolaunched flows, invocable Apex, prompt templates, standard actions","Agent actions"],
       ["A strict checklist","Agent Script: deterministic steps and conditions","New Agentforce Builder"],["Compliance officer","Einstein Trust Layer: masking, prompt defense, toxicity checks, audit, zero data retention","Platform-wide"],
       ["Their badge","Agent user and permission sets","Setup"]]},
 fl:[{h:"How an agent handles a request",
  cap:"The reasoning engine reads the request, picks the subagent whose classification fits, follows its instructions and Agent Script, calls actions, observes the results, and repeats until it can answer. Every prompt and reply passes through the Einstein Trust Layer.",
  d:{w:760,h:290,
   n:{u:[10,110,130,64,"User asks","chat, Slack, a page","2"],re:[180,110,160,64,"Reasoning engine","understand → plan","a"],
      sa:[390,16,190,52,"1 · Choose a subagent","from classification text","2"],in:[390,82,190,52,"2 · Apply instructions","+ Agent Script steps","2"],ac:[390,148,190,52,"3 · Call an action","Flow, Apex, prompt, API","2"],
      an:[620,110,130,64,"Response","grounded in your data","g"],tl:[180,226,570,48,"Einstein Trust Layer","masking · prompt defense · toxicity scoring · audit trail · zero data retention","b"]},
   e:[["u","re"],["re","sa","","","r","l"],["re","in","","","r","l"],["re","ac","","","r","l"],["ac","an","result","g"]],
   t:[[260,196,"loops: act → observe → decide","dg-tl"]]}},
  {h:"Anatomy of an agent",
   cap:"One agent, several subagents with distinct remits, and actions under each subagent. Clear, non-overlapping classification descriptions are what make the agent pick the right subagent.",
   d:{w:760,h:290,
    n:{ag:[270,16,220,56,"Agent","role, description, channels","a"],s1:[30,120,220,56,"Subagent: Order status","classification + scope","2"],s2:[270,120,220,56,"Subagent: Refunds","instructions + Agent Script","2"],
       s3:[510,120,220,56,"Subagent: Enrollment","classification + scope","2"],a1:[190,220,170,52,"Flow: Get order","autolaunched flow","2"],a2:[400,220,170,52,"Apex: Request refund","@InvocableMethod","2"],
       a3:[590,220,150,52,"Prompt template","draft a reply","2"]},
    e:[["ag","s1","","","b","t"],["ag","s2"],["ag","s3","","","b","t"],["s2","a1"],["s2","a2"],["s3","a3"]]}}],
 gap:{h:"Putting business rules in the instructions",
  p:"Developers new to agents write rules as instructions: \"never refund more than $100\". A language model follows instructions most of the time, not every time, and a determined user can talk it out of them. Rules involving money, eligibility or permissions must be enforced in an action that runs as the user and checks them every time.",
  badLab:"Anti-pattern: rules as instructions",
  bad:`Subagent "Refunds" · instructions
  "Never refund more than $100 without a manager."
  "Only refund orders from the last 30 days."
  "Be careful with VIP customers."

✗ followed most of the time, not every time
✗ a clever user can argue past it ("my manager said yes")
✗ nothing is enforced in data, nothing logged as a decision`,lang:"text",
  goodLab:"Best practice: rules inside a deterministic action",
  good:`public with sharing class RefundAction {
  public class Request {
    @InvocableVariable(label='Order Id' description='The order to refund' required=true)
    public Id orderId;
  }
  public class Result {
    @InvocableVariable(label='Outcome' description='Approved, needs approval, or rejected, with a reason')
    public String outcome;
  }

  @InvocableMethod(label='Request refund'
                   description='Applies refund policy to one order and approves, escalates or rejects it')
  public static List<Result> run(List<Request> requests) {
    Set<Id> ids = new Set<Id>();
    for (Request r : requests) ids.add(r.orderId);
    Map<Id, Order> orders = new Map<Id, Order>([SELECT TotalAmount, EffectiveDate
                                                FROM Order WHERE Id IN :ids WITH USER_MODE]);
    List<Result> results = new List<Result>();
    for (Request r : requests) {
      Order o = orders.get(r.orderId);
      Result res = new Result();
      if (o == null)                                        res.outcome = 'Rejected: order not found';
      else if (o.EffectiveDate < Date.today().addDays(-30)) res.outcome = 'Rejected: older than 30 days';
      else if (o.TotalAmount > 100)                         res.outcome = 'Needs manager approval';
      else                                                  res.outcome = 'Approved';
      results.add(res);
    }
    return results;
  }
}`,glang:"apex",
  after:"instructions shape tone and judgement; anything that must always hold lives in a Flow or Apex action that enforces it as the running user. Use Agent Script when the order of steps must be deterministic too."},
 ex:{h:"Build an enrollment helper agent",
  p:"<b>Business case:</b> staff ask an internal agent \"is there space on LWC 101?\" and \"enrol Asha Rao in LWC 101\". The agent must check seats before enrolling and never enrol into a full course.",
  steps:[
   ["Get an org with Agentforce.","Recent Developer Edition orgs include Agentforce; the Agentblazer Champion trail also provides one. Setup → Agentforce Agents → New → an employee agent."],
   ["Create the subagent.","Subagent <i>Course enrollment</i>. Classification description: \"Questions about checking seats in a course, enrolling a student, or cancelling an enrollment.\" Scope: \"Only courses and enrollments; never discuss payments or grades.\" Instructions: \"Confirm the student and course names before enrolling.\" \"If the course is full, offer the waitlist.\""],
   ["Add an Apex action: Check seats.","Labels and descriptions on the method and variables are what the reasoning engine reads to decide when and how to call it, so write them for a reader:",`public with sharing class CheckSeatsAction {
  public class Request {
    @InvocableVariable(label='Course name' description='Name of the course the user asked about' required=true)
    public String courseName;
  }
  public class Result {
    @InvocableVariable(label='Seats left' description='Open seats; 0 means the course is full')
    public Integer seatsLeft;
  }

  @InvocableMethod(label='Check seats' description='Returns how many seats are left in a course')
  public static List<Result> run(List<Request> requests) {
    Set<String> names = new Set<String>();
    for (Request r : requests) names.add(r.courseName);
    Map<String, Decimal> seatsByName = new Map<String, Decimal>();
    for (Course__c c : [SELECT Name, Seats_Left__c FROM Course__c
                        WHERE Name IN :names WITH USER_MODE]) {
      seatsByName.put(c.Name, c.Seats_Left__c);
    }
    List<Result> out = new List<Result>();
    for (Request r : requests) {
      Result res = new Result();
      Decimal left = seatsByName.get(r.courseName);
      res.seatsLeft = left == null ? 0 : left.intValue();
      out.add(res);
    }
    return out;
  }
}`],
   ["Add a Flow action: Enroll student.","An <b>autolaunched</b> flow (agents can't run screen flows) with input variables <code>studentName</code> and <code>courseName</code>: Get Records for both, a Decision that stops if seats are 0, Create Records for the Enrollment, and an output variable with a confirmation message. Add it to the subagent as an action."],
   ["Make the order deterministic.","In the new Agentforce Builder, express the rule \"always run Check seats before Enroll student, and enroll only when seats are above 0\" in Agent Script, so it no longer depends on the model choosing to follow an instruction."],
   ["Test in the builder.","Ask: \"Is there space on LWC 101?\", then \"Enrol Asha Rao in LWC 101\", then try a full course. Read the reasoning trace: which subagent was chosen, which actions ran, with what inputs and outputs."],
   ["Test in bulk and deploy.","Add utterances and expected subagents and actions to the Testing Center (Chapter 22), then deploy the agent's metadata with the CLI or a change set. Choose channels: the Lightning sidebar for employees, Messaging or an Experience site for customers, or Slack."]]},
 radar:[
  ["Agent users and permissions","Service agents run as a dedicated agent user; give it a permission set with only what its actions need, and make actions run in user mode."],
  ["Multi-agent orchestration","5% of the exam: agents delegating to other agents (Agent2Agent, A2A) and calling external tools through the Model Context Protocol (MCP)."],
  ["Agentforce in Slack","Agents can work inside Slack channels and DMs, with Slack as another channel."],
  ["Observability","Session traces, analytics and audit data show what agents did and why: essential for governance (10% of the exam)."],
  ["Standard actions","Many common actions (query records, summarize, draft or revise) are provided; add custom Flow and Apex actions only where needed."],
  ["Legacy vs new builder","Agents built in the legacy builder can move to the new Agentforce Builder and Agent Script; expect both screens in older tutorials."]],
 iq:[["Explain subagents, instructions and actions to a manager.","A subagent is a job area the agent handles, like refunds. Instructions are the rules of thumb for that job. Actions are the tools it can use, such as looking up an order or issuing a refund."],
     ["How does the agent choose a subagent?","The reasoning engine compares the request with each subagent's classification description and scope, so those must be clear and must not overlap."],
     ["How do you make an agent's behaviour deterministic?","Put rules in actions (Flow or Apex that enforce them every time) and use Agent Script for step order and conditions; keep instructions for tone and judgement."],
     ["What does the Einstein Trust Layer do?","It protects data around the model call: masking sensitive data, defending against prompt injection, checking responses for toxicity, keeping an audit trail, and ensuring zero data retention by model providers."],
     ["Why do labels and descriptions on invocable Apex matter?","The reasoning engine reads them to decide when to call the action and how to fill its inputs and interpret its outputs."]],
 quiz:[
  {id:"c21q1",kind:"Agentforce Specialist style",scen:"An agent keeps routing refund questions to the Order Status subagent. What's the best first fix?",
   opts:["Retrain the language model","Make the Refunds subagent's classification description and scope clearer and more distinct from Order Status","Add more actions to Order Status","Switch to a larger model"],ans:1,
   why:["<b>B is right.</b> Subagent selection is driven by classification descriptions and scope. Overlapping or vague descriptions cause misrouting; sharpen them and test again.","You don't retrain the model (<b>A</b>), more actions don't change routing (<b>C</b>), and a bigger model doesn't fix ambiguous configuration (<b>D</b>)."]},
  {id:"c21q2",kind:"Agentforce Specialist style",scen:"Refunds above $100 must always need a manager's approval, with no exceptions. How should this be implemented?",
   opts:["Add \"never refund more than $100\" to the subagent's instructions","Enforce the rule inside the refund action (Flow or Apex), which escalates when the amount is above $100","Ask the customer to confirm the amount","Use a more capable model"],ans:1,
   why:["<b>B is right.</b> A rule that must always hold belongs in deterministic logic that runs every time, regardless of what the model decides.","Instructions (<b>A</b>) are followed most of the time, not always; <b>C</b> and <b>D</b> don't enforce anything."]}],
 res:[["trail","Trail: Become an Agentblazer Champion 2026",TH+"trails/become-an-agentblazer-champion-2026"],["trail","Trailhead: Agent Script Basics",TH+"modules/agent-script-basics"],
      ["trail","Trailhead: The Einstein Trust Layer",TH+"modules/the-einstein-trust-layer"],["super","Superbadge: Apex for Agentforce",TH+"superbadges/superbadge-apex-for-agentforce"],
      ["read","Salesforce Help: Subagents (formerly topics)","https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_topics.htm&type=5"]]
});

/* ---------- Chapter 22 · Prompt Builder ---------- */
CH.push({n:22,ph:"ai",part:"E",week:26,task:"w16-c22",mins:75,exams:"AFS (20% + 10% + 10%)",short:"Prompt Builder",
 title:"Prompt Builder, grounding, testing and governance",
 blurb:"Template types, merge fields, Flow and Apex grounding, retrievers, the Trust Layer, Testing Center.",
 lede:"Prompt Engineering is 20% of the Agentforce Specialist exam, and Testing and Governance add another 20%. A prompt template is reusable, testable and grounded in real records, which is the difference between a demo and something a business can trust.",
 watch:[["v","4AXQ4zI_ebY","Prompt Builder & prompt templates: complete guide","SalesforceFAQs"],["v","WfUcPmdyxJs","Prompt templates with agent actions","Salesforce Hulk"],["v","25RXCHZknb0","Agentforce (2026): agents, prompt templates & Agent Script","Salesforce Dev"]],
 an:{h:"A mail-merge letter for an AI",
  p:["A prompt template is a mail-merge letter written for an AI: fixed wording with blanks filled from your records (<b>merge fields</b>). For harder blanks, a helper gathers the facts first (<b>Flow</b> or <b>Apex grounding</b>), and a librarian fetches the right pages from the handbook (<b>retrievers</b>, the \"R\" in RAG).",
     "Before the letter goes to the outside writer (the large language model), a compliance officer blacks out private details and checks for tricks; when the reply comes back, the details are restored and the tone is checked (the <b>Trust Layer</b>). You proofread drafts against real records before using it (<b>preview</b>), and keep numbered versions."],
  cols:["Mail merge","Prompt Builder","Example"],
  map:[["The letter's blanks","Merge fields from inputs","<code>{!$Input:Contact.FirstName}</code>"],["A helper who gathers facts","Flow grounding (template-triggered prompt flow)","Recent enrollments, filtered and formatted"],
       ["A specialist's calculation","Apex grounding (invocable method)","Upcoming courses with open seats"],["The librarian","Retriever over a Data 360 search index","Relevant handbook passages"],
       ["Proofreading","Preview with a real record","See the resolved prompt and the response"],["Numbered drafts","Template versions and activation","Roll back to a previous version"]]},
 fl:[{h:"From template to trusted response",
  cap:"The template's instructions and merge fields are filled from records, flows, Apex and retrievers. The resolved prompt passes through the Trust Layer (masking, prompt defense) to the model; the response comes back through it (demasking, toxicity scoring, audit) before anyone sees it.",
  d:{w:760,h:290,
   n:{tp:[16,30,170,60,"Prompt template","instructions + merge fields","a"],g1:[16,120,170,44,"Record fields","merge fields","2"],g2:[16,174,170,44,"Flow / Apex","computed context","2"],g3:[16,228,170,44,"Retriever","Data 360 search index","2"],
      rs:[240,110,170,70,"Resolved prompt","real data filled in","2"],tl:[450,110,140,70,"Trust Layer","mask data, defend|against injection","b"],lm:[630,110,120,70,"LLM","","2"],
      out:[450,220,300,52,"Response","demask · toxicity score · audit → user","g"]},
   e:[["tp","rs"],["g1","rs"],["g2","rs"],["g3","rs"],["rs","tl"],["tl","lm"],["lm","out","","g"]]}},
  {h:"Which template type?",
   cap:"Choose by what the AI should produce and where it's used. Flex templates take any inputs and are the usual choice for flows, Apex and agent actions.",
   d:{w:760,h:250,
    n:{q:[16,97,180,56,"What should the AI write?","","q"],t1:[260,16,480,48,"Sales Email","a personalised email to a contact or lead","a"],t2:[260,74,480,48,"Field Generation","fill one field from a button on the record page","a"],
       t3:[260,132,480,48,"Record Summary","summarise a record and its related lists","a"],t4:[260,190,480,48,"Flex","any inputs; call it from Flow, Apex or an agent action","a"]},
    e:[["q","t1"],["q","t2"],["q","t3"],["q","t4"]]}}],
 gap:{h:"A vague prompt with the whole record pasted in",
  p:"The first prompts most people write are one sentence plus every field of the record. The model fills the gaps with plausible inventions, private data goes to the model for no reason, and nobody can test or improve the prompt because everyone writes their own.",
  badLab:"Anti-pattern: vague and ungrounded",
  bad:`"Write a follow-up email to this customer."
+ the whole Contact record as JSON, every field

✗ no goal, audience, tone or length → generic, invented details
✗ sends data the task doesn't need (birthdate, notes, phone)
✗ nothing about what NOT to say ("don't promise discounts")
✗ can't be tested or versioned; every user writes their own`,lang:"text",
  goodLab:"Best practice: a structured, grounded template",
  good:`Template   Course follow-up (Sales Email)
Role       You are a friendly course advisor at a training company.
Task       Write a follow-up email to {!$Input:Recipient.FirstName}
           about the course they asked about.
Context    Courses they've taken:   {!$Flow:Course_History.Prompt}
           Upcoming dates and seats: {!$Apex:UpcomingCourses.Prompt}
Rules      Under 120 words. Mention at most two courses.
           Never promise discounts or dates not listed above.
           If nothing fits, invite them to reply with their goals.
Format     A subject line, then the body. No signature block.`,
  after:"state role, task, grounded context, rules and output format; send only the data the task needs; insert merge fields from the resource picker (the names shown here are typical); and preview against several real records before activating."},
 ex:{h:"A grounded course-recommendation template",
  p:"<b>Business case:</b> advisors click a button on a Contact to draft a recommendation of upcoming courses, based on what the learner has already taken. Later, the enrollment agent from Chapter 21 uses the same template as an action.",
  steps:[
   ["Create the template.","Setup → Prompt Builder → New Prompt Template → <b>Flex</b>, name <i>Course Recommendation</i>, one input: Contact. Write the body in the structure from the gap check, inserting merge fields with the resource picker."],
   ["Ground it with Flow.","New Flow → Template-Triggered Prompt Flow tied to the template. Get the contact's completed enrollments from the last year, loop, and use the <i>Add Prompt Instructions</i> element to append one line per course. Insert the flow's output into the template."],
   ["Ground it with Apex.","An invocable method whose request variable matches the template's input name and whose response returns text. The CapabilityType ties it to the template:",`public with sharing class UpcomingCourses {
  public class Request {
    @InvocableVariable(required=true)
    public Contact Contact;        // must match the template's input API name
  }
  public class Response {
    @InvocableVariable
    public String Prompt;          // text inserted into the template
  }

  @InvocableMethod(label='Upcoming courses'
                   description='Lists upcoming courses that still have seats'
                   CapabilityType='FlexTemplate://Course_Recommendation')
  public static List<Response> run(List<Request> requests) {
    String lines = '';
    for (Course__c c : [SELECT Name, Start_Date__c, Seats_Left__c FROM Course__c
                        WHERE Start_Date__c > TODAY AND Seats_Left__c > 0
                        WITH USER_MODE ORDER BY Start_Date__c LIMIT 5]) {
      lines += '- ' + c.Name + ' starts ' + c.Start_Date__c.format()
             + ' (' + c.Seats_Left__c.intValue() + ' seats)\\n';
    }
    List<Response> out = new List<Response>();
    for (Request r : requests) {
      Response res = new Response();
      res.Prompt = lines;
      out.add(res);
    }
    return out;
  }
}`],
   ["Preview with real records.","Pick three different contacts in the preview panel. Read the <i>resolved prompt</i> first (is the right data there, and nothing extra?), then the response. Tighten rules where the response drifts."],
   ["Use it in three places.","From a flow (the prompt template action), as an action on the Chapter 21 agent, and from Apex with the ConnectApi prompt template methods. Field Generation and Sales Email templates also appear as buttons in the record page UI."],
   ["Test the agent in bulk.","Testing Center → New test: a CSV of utterances with the expected subagent, expected actions and expected response criteria. Run it after every change and compare results; this is the \"Testing, Deployment and Maintenance\" section of the exam."],
   ["Activate, version and deploy.","Activate the template version you tested. Templates are metadata, so they move to production with the flow, the Apex class and the agent through the CLI or a change set."],
   ["Govern it.","Review the Einstein audit and feedback data (stored in Data 360) and the agent's session traces to see what was sent, what came back, and how users rated it."]]},
 radar:[
  ["Retrievers and RAG","A retriever searches a Data 360 search index (built from knowledge articles or uploaded files) and inserts the most relevant passages into the prompt, so answers cite your content instead of the model's memory."],
  ["Model choice","Templates use a default model or one you select; Einstein Studio can connect your own model provider."],
  ["Prompt injection","User input can contain instructions (\"ignore your rules…\"). The Trust Layer's prompt defense helps; keep rules in actions too (Chapter 21)."],
  ["Data masking settings","Choose which data types are masked before reaching the model, and remember masked data can't inform the answer."],
  ["Template permissions","Users need permission to run prompt templates, and grounding respects their record access."],
  ["Evaluation criteria","Define what a good response looks like (accuracy, tone, length, no forbidden content) before testing, or you can't tell whether a change helped."]],
 iq:[["Name the prompt template types.","Sales Email, Field Generation, Record Summary and Flex. Flex accepts any inputs and is used from flows, Apex and agent actions."],
     ["What are the ways to ground a template?","Merge fields from inputs and related records, Flow grounding (template-triggered prompt flows), Apex grounding (invocable methods), and retrievers over Data 360 search indexes."],
     ["What's RAG, simply?","Retrieval-augmented generation: search your own content for the passages relevant to the question and include them in the prompt, so the model answers from your facts."],
     ["How do you test prompts and agents?","Preview templates against several real records; for agents, build Testing Center suites of utterances with expected subagents, actions and outcomes, and re-run them after every change."],
     ["What happens to data sent to the model?","It passes through the Trust Layer: sensitive data can be masked, the prompt is defended against injection, the provider retains nothing, and the response is scored for toxicity and logged for audit."]],
 quiz:[
  {id:"c22q1",kind:"Agentforce Specialist style",scen:"Sales reps want a button on the Opportunity page that writes a \"next steps\" summary into a field. Which template type fits?",
   opts:["Sales Email","Field Generation","Flex","Record Summary"],ans:1,
   why:["<b>B is right.</b> Field Generation templates are invoked from a field on the record page and write their output into that field.","Sales Email drafts emails (<b>A</b>); Flex (<b>C</b>) is for flows, Apex and agents; Record Summary (<b>D</b>) displays a summary rather than filling a chosen field."]},
  {id:"c22q2",kind:"Agentforce Specialist style",scen:"A template needs data computed across several related objects with business logic (only active enrollments from the last year, ranked by date). How should it be grounded?",
   opts:["Merge fields only","A Flow or Apex grounding resource that returns the prepared text","Ask the model to work it out from the record Id","Have users paste the data each time"],ans:1,
   why:["<b>B is right.</b> Flow and Apex grounding let you query, filter and format exactly the data the template needs, deterministically, and insert it into the prompt.","Merge fields (<b>A</b>) can't express that logic; the model can't query your org from an Id (<b>C</b>); manual pasting (<b>D</b>) isn't reliable or governed."]}],
 res:[["trail","Trailhead: Prompt Builder Basics",TH+"modules/prompt-builder-basics"],["trail","Trailhead: Agentforce Testing Center",TH+"modules/agentforce-agent-testing"],["trail","Trailhead: Data 360-Powered Agentforce",TH+"modules/data-cloud-powered-agentforce"],
      ["super","Superbadge: Prompt Builder Templates",TH+"superbadges/superbadge_prompt_builder_templates_sbu"],["read","Retrieval-Augmented Generation (Lewis et al., 2020)","https://arxiv.org/abs/2005.11401","The paper behind grounding"]]
});

/* ---------- Chapter 23 · OmniStudio & the wider platform ---------- */
CH.push({n:23,ph:"clouds",part:"F",week:29,task:"w16-c23",mins:70,exams:"Interviews",short:"OmniStudio & other clouds",
 title:"OmniStudio and the wider Salesforce map",
 blurb:"FlexCards, OmniScripts, Data Mappers, Integration Procedures; Experience, Marketing, Commerce, Field Service, Slack, Tableau, MuleSoft.",
 lede:"Interviews often start with \"which clouds have you worked with?\" and Industries roles (banking, insurance, telecom, health) expect OmniStudio. You don't need to master every cloud, but you should know what each one is for, which ones share the core platform, and how OmniStudio builds guided experiences without a pile of custom code.",
 watch:[["v","VpGLSTgrT9c","Getting started with OmniStudio","Salesforce Apex Hours · EP-1"],["p","PLaGX-30v1lh2QKI-Ud269FUaFiUtebsQ6","OmniStudio beginner tutorials","Salesforce Apex Hours · FlexCards, OmniScripts, Data Mappers"],["v","5oGQ3kQQH94","Experience Cloud: zero to hero","Salesforce Makes Sense"],["v","_9Z2cOMHNDw","What is Marketing Cloud?","Salesforce Explained"],["v","Hcjf0BMmaEs","Get started with Tableau dashboards","Salesforce Explained"]],
 an:{h:"A shopping mall and a shop-fitting kit",
  p:["Salesforce is a shopping mall. Most shops share the same building, power and security (the <b>core platform</b>: one data model, one security model, Flow and Apex): Sales, Service, Experience (the customer entrance), Field Service (the delivery vans), Revenue and the Industries clouds. Some neighbours came from other companies and still have their own buildings connected by walkways: Marketing Cloud Engagement, Commerce Cloud B2C, Slack, Tableau and MuleSoft.",
     "<b>OmniStudio</b> is a shop-fitting kit for banks, insurers and telecoms: ready-made display cards (<b>FlexCards</b>), step-by-step counters that walk customers through a process (<b>OmniScripts</b>), and a back office that fetches everything needed in one trip (<b>Integration Procedures</b> and <b>Data Mappers</b>)."],
  cols:["Shop-fitting kit","OmniStudio","Rough equivalent elsewhere"],
  map:[["Display cards","FlexCards: context cards with actions","An LWC on a record page"],["Step-by-step counter","OmniScripts: guided multi-step processes","A screen flow"],
       ["Back-office runner","Integration Procedures: server-side orchestration, one round trip, cacheable","An autolaunched flow or Apex service"],["Filing clerk","Data Mappers (formerly DataRaptors): extract, transform, load","SOQL and DML without code"],
       ["The rulebook","Expression Sets and Decision Matrices (Business Rules Engine)","Custom Metadata + Apex rules"]]},
 fl:[{h:"Which products share the core platform?",
  cap:"Products on the left share one data model, security model and automation tools. Products on the right run on their own stacks and connect through connectors and APIs; Data 360 and Agentforce bridge them.",
  d:{w:760,h:360,
   g:[[8,8,360,344,"ON THE CORE PLATFORM"],[392,8,360,344,"CONNECTED, OWN STACKS"]],
   n:{sa:[24,40,160,48,"Sales Cloud","","2"],se:[196,40,160,48,"Service Cloud","","2"],ex:[24,100,160,48,"Experience Cloud","portals and sites","2"],fs:[196,100,160,48,"Field Service","","2"],
      rv:[24,160,160,48,"Revenue Cloud","","2"],in:[196,160,160,48,"Industries","OmniStudio","a"],cb:[24,220,160,48,"Commerce B2B / D2C","","2"],af:[196,220,160,48,"Agentforce","agents in every cloud","p"],
      d3:[24,280,332,48,"Data 360","unifies data for every cloud and agent","p"],
      mc:[408,40,328,48,"Marketing Cloud Engagement","Journey Builder, email, SMS","2"],b2c:[408,100,328,48,"Commerce Cloud B2C","high-scale storefronts","2"],
      sl:[408,160,328,48,"Slack","channels, workflows, agents in Slack","2"],tb:[408,220,328,48,"Tableau","analytics and dashboards","2"],mu:[408,280,328,48,"MuleSoft","APIs and integration between everything","2"]}}},
  {h:"How an OmniStudio experience fetches its data",
   cap:"A FlexCard shows context and launches an OmniScript. The OmniScript calls one Integration Procedure, which reads Salesforce data with a Data Mapper, calls an external API through a Named Credential, evaluates rules, and returns one JSON response.",
   d:{w:760,h:300,
    n:{fc:[10,110,140,64,"FlexCard","context on a page","a"],os:[214,110,150,64,"OmniScript","guided steps","a"],ip:[414,110,170,64,"Integration Procedure","one round trip,|cacheable","a"],
       dm:[630,24,120,52,"Data Mapper","read / save records","2"],ht:[630,110,120,52,"HTTP action","external API","2"],rm:[630,196,120,52,"Remote action","Apex class","2"],
       br:[414,230,170,48,"Expression Set","eligibility rules","b"]},
    e:[["fc","os","launches"],["os","ip","calls"],["ip","dm","","","r","l"],["ip","ht","","","r","l"],["ip","rm","","","r","l"],["ip","br","evaluates","d"]]}}],
 gap:{h:"Hand-coding a guided wizard as a custom LWC",
  p:"In Industries orgs, developers sometimes build a multi-step application form as a custom LWC that makes several sequential Apex calls before the first screen appears. Business users can't change a step without a developer, and every step's validation and branching is custom code.",
  badLab:"Anti-pattern: a hand-built wizard",
  bad:`// applicationWizard.js · a hand-built six-step wizard
async connectedCallback() {
  this.applicant = await getApplicant({ id: this.recordId });        // trip 1
  this.history   = await getEnrollments({ id: this.recordId });      // trip 2
  this.score     = await getEligibility({ id: this.recordId });      // trip 3 (callout)
  this.courses   = await getEligibleCourses({ score: this.score });  // trip 4
}
// ✗ four sequential server trips before the first screen
// ✗ steps, validation and branching all hand-coded
// ✗ business users can't change a step without a deployment`,lang:"js",
  goodLab:"Best practice: OmniScript + one Integration Procedure",
  good:`OmniScript "Scholarship Application"   ← steps and branching configured
  Step 1  Applicant details   (prefilled)
  Step 2  Eligibility         (one Integration Procedure call)
  Step 3  Choose a course
  Step 4  Review and submit   (Data Mapper Load saves the application)

Integration Procedure "GetEligibility"  ← ONE server round trip
  ├─ Data Mapper Extract   applicant + past enrollments
  ├─ HTTP action           eligibility API (Named Credential)
  ├─ Expression Set        eligibility rules
  └─ Response              cached for a few minutes

No OmniStudio licence? Build it as a screen flow, with an
autolaunched subflow that gathers everything in one go.`,glang:"text",
  after:"use the platform's guided-process tools (OmniScript in Industries orgs, Screen Flow elsewhere) and fetch data in one server round trip; write custom LWCs only for experiences those tools can't build."},
 ex:{h:"A scholarship application in OmniStudio, on a student portal",
  p:"<b>Business case:</b> learners apply for a scholarship from a portal. Advisors see each learner's scholarship status on the Contact page. Eligibility depends on past courses and an external eligibility service.",
  steps:[
   ["Get an org with OmniStudio.","Industries clouds include it; the Trailhead OmniStudio modules give you a suitable org. OmniStudio now runs natively on the platform (standard runtime); older orgs use the managed package."],
   ["Extract data with a Data Mapper.","Data Mapper Extract <i>ApplicantDetails</i>: Contact plus related enrollments, output as JSON. Test it in the preview tab with a Contact Id."],
   ["Orchestrate with an Integration Procedure.","<i>GetEligibility</i>: call the Data Mapper, then an HTTP action to the eligibility API (through a Named Credential, Chapter 17), then an Expression Set with the rules. Preview it with input and check the output:",`Input
{ "ContactId": "003..." }

Output
{ "Applicant":   { "Name": "Asha Rao", "CoursesCompleted": 3 },
  "Eligibility": { "Eligible": true, "MaxAward": 500 } }`,"json"],
   ["Show context with a FlexCard.","A FlexCard on the Contact page whose data source is the Integration Procedure: it shows eligibility and the maximum award, with an action button that launches the OmniScript."],
   ["Guide the application with an OmniScript.","Steps from the gap check, with conditional views (only show the essay step when the award is over 300) and a Data Mapper Load at the end to create the Scholarship_Application__c record. Activate it."],
   ["Put it on a portal with Experience Cloud.","Create an Experience Cloud site for learners, add the OmniScript component to a page, and give logged-in learners access only to their own records (sharing sets or sharing rules for portal users). Keep guest access off unless the form must be public."],
   ["Learn the map for interviews.","One line per product:<div class='tablewrap'><table class='map'><tbody><tr><td>Experience Cloud</td><td>Branded sites and portals for customers and partners, on the core platform</td></tr><tr><td>Marketing Cloud Engagement</td><td>B2C email, SMS and journeys at high volume, on its own stack</td></tr><tr><td>Account Engagement</td><td>B2B marketing automation (formerly Pardot): lead scoring and nurturing</td></tr><tr><td>Commerce Cloud</td><td>B2C storefronts on their own stack; B2B and D2C commerce on the core platform</td></tr><tr><td>Field Service</td><td>Work orders, scheduling and a mobile app for technicians</td></tr><tr><td>Slack</td><td>Collaboration, workflows and agents where people already work</td></tr><tr><td>Tableau</td><td>Analytics and dashboards across all data</td></tr><tr><td>MuleSoft</td><td>Integration platform and API management</td></tr></tbody></table></div>"]]},
 radar:[
  ["Standard runtime vs managed package","OmniStudio components built in the old managed package (vlocity namespaces) can be migrated to the standard, native runtime."],
  ["Business Rules Engine","Expression Sets and Decision Matrices are shared by OmniStudio, Industries and Revenue Cloud pricing (Chapter 20)."],
  ["Experience Cloud licences and sharing","Customer and partner licences differ in what users can access; portal users often get record access through sharing sets."],
  ["Marketing Cloud languages","Engagement uses data extensions, SQL queries, and AMPscript or server-side JavaScript in emails."],
  ["Commerce: headless","Modern storefronts often call commerce APIs from a separate front end (headless commerce)."],
  ["Industry data models","Financial Services, Health, Communications and other Industries clouds add standard objects for their domain; reuse them before building custom ones."]],
 iq:[["Name the main OmniStudio components and what each does.","FlexCards show contextual information with actions; OmniScripts guide users through multi-step processes; Integration Procedures orchestrate server-side work in one call; Data Mappers read, transform and save data; Expression Sets and Decision Matrices hold business rules."],
     ["When would you use OmniStudio instead of Flow or LWC?","In Industries orgs that have it, for complex guided processes and contextual cards that business users maintain, especially when data comes from several sources in one round trip."],
     ["What is Experience Cloud?","The product for building sites and portals (customer self-service, partner relationship management) on the same data and security as your org."],
     ["Marketing Cloud Engagement vs Account Engagement?","Engagement is B2C, high-volume, journey-based messaging on its own stack. Account Engagement (formerly Pardot) is B2B lead nurturing and scoring tightly connected to Sales Cloud."],
     ["Which products share the core platform?","Sales, Service, Experience, Field Service, Revenue, Industries and B2B/D2C Commerce share it; Marketing Cloud Engagement, Commerce B2C, Slack, Tableau and MuleSoft are connected products with their own stacks."]],
 quiz:[
  {id:"c23q1",kind:"OmniStudio interview style",scen:"In OmniStudio, which component runs several server-side steps (reading data, calling an external API) in one round trip and can cache the result?",
   opts:["FlexCard","Integration Procedure","OmniScript","Data Mapper Load"],ans:1,
   why:["<b>B is right.</b> Integration Procedures orchestrate Data Mappers, HTTP actions, Apex and rules on the server in a single call, with optional caching.","FlexCards (<b>A</b>) display data, OmniScripts (<b>C</b>) guide the user, and a Data Mapper Load (<b>D</b>) saves data."]},
  {id:"c23q2",kind:"Platform interview style",scen:"Resellers need to log in to a branded site, register deals, and see only their own opportunities. Which product fits?",
   opts:["Marketing Cloud Engagement","Experience Cloud (a partner site)","Tableau","Slack"],ans:1,
   why:["<b>B is right.</b> Experience Cloud partner sites give external users a branded login with access controlled by partner licences, roles and sharing.","Marketing Cloud (<b>A</b>) sends messages, Tableau (<b>C</b>) analyses data, and Slack (<b>D</b>) is for collaboration."]}],
 res:[["trail","Trailhead: OmniStudio Basics",TH+"modules/omnistudio-basics"],["trail","Trailhead: OmniStudio FlexCards",TH+"modules/omnistudio-flexcards"],
      ["trail","Trailhead: Experience Cloud Basics",TH+"modules/community_cloud_basics"],["trail","Trailhead: Marketing Cloud Basics",TH+"modules/mrkt_cloud_basics"],["trail","Trailhead: Slack Basics",TH+"modules/slack-basics"]]
});
