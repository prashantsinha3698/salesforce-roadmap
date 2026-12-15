/* =====================================================================
   CHAPTER 0 · The Salesforce map (interactive)
   Has its own page builder (html) and behaviour (init) instead of the
   standard chapter layout. Data first, then html, then init.
   Product names checked against salesforce.com in December 2026.
   ===================================================================== */
var M0_KEY="sf-mastery-roadmap.ch0";
/* id: [symbol, name, zone, what it's for, main records, how you build on it, don't confuse it with, chapter] */
var M0={
 af:["Af","Agentforce","agent","AI agents that answer questions and do tasks: check an order, book a visit, qualify a lead. They work through the Flows, Apex and data you already have.","Agents, subagents, actions","Agentforce Builder, plus Flow, Apex and prompt templates as actions","A chatbot with fixed replies. An agent decides which of its allowed actions fits the question.",21],
 sa:["Sa","Sales Cloud","core","Find buyers and close deals: leads, accounts, the pipeline, forecasts.","Lead, Account, Contact, Opportunity","Flow, Apex, LWC","The whole of Salesforce. It's one set of features inside your org.",6],
 sv:["Sv","Service Cloud","core","Fix customers' problems after the sale: cases from email, phone, web and chat, sent to the right person in time.","Case, Entitlement, Knowledge","Flow, Apex, LWC, Omni-Channel","Field Service, which sends a technician to the customer.",7],
 rv:["Rv","Revenue Cloud","core","Deals too complex for a simple quote: configure the product, price it, quote, contract, order, then bill and renew.","Quote, Order, Contract, Asset","Flow, Apex, pricing procedures","Salesforce CPQ, the older product that did the quoting part.",20],
 cp:["Cp","Salesforce CPQ","core","The older configure-price-quote package. New customers haven't been able to buy it since March 2025, but many companies still run it, so job ads still ask for it.","SBQQ__Quote__c, SBQQ__Subscription__c","Price rules, product rules, the quote calculator plugin","Revenue Cloud, its newer replacement, which uses different objects.",20],
 ex:["Ex","Experience Cloud","core","Websites and portals where customers or partners log in and see their own records.","Your existing records, shared carefully","Experience Builder, LWC, sharing sets","A public marketing website. Its strength is showing CRM data to people outside the company.",23],
 fs:["Fs","Field Service","core","Send the right technician to the right place: visits, schedules, parts and a mobile app.","WorkOrder, ServiceAppointment, ServiceResource","Flow, Apex, the mobile app builder","Service Cloud, which handles the problem before anyone needs to travel.",23],
 om:["Om","OmniStudio","core","A toolkit for guided, multi-step screens. Common in banking, insurance, telecom and health.","OmniScripts, FlexCards, Integration Procedures, Data Mappers","Mostly configuration, with LWC for extras","Screen Flow, which does similar jobs in orgs without an Industries licence.",23],
 cb:["Cm","Commerce B2B / D2C","core","Online stores built inside your org, for business buyers or direct to shoppers.","WebStore, WebCart, Order","Experience Builder, LWC, Apex","B2C Commerce, a separate product that runs outside your org.",23],
 pl:["Pl","Salesforce Platform","base","The ground every app in your org stands on: objects, security, Flow, Apex and Lightning. If you can build here, you can build for all of those apps.","Any standard or custom object","Object Manager, Flow, Apex, LWC","Sales Cloud. You can use the platform for custom apps with no sales features at all.",1],
 d3:["D3","Data 360","base","Gathers customer data from many systems and works out which rows are the same person, so agents, reports and journeys see one customer.","Data streams, data model objects, unified profiles","Mappings, identity rules, calculated insights","A backup or a reporting tool. You set it up from your org, but it keeps its data in its own large-scale store, not in normal object records.",19],
 mc:["Me","Marketing Cloud Engagement","own","Email, SMS and push at large scale, sent as journeys that react to what people do.","Data extensions, journeys, sends","Journey Builder, AMPscript, SQL","Account Engagement (once Pardot), which nurtures business leads, and Marketing Cloud Next, the newer product built on Data 360.",23],
 b2:["B2","B2C Commerce","own","High-traffic online shops for big retail brands.","Basket, order, catalogue, all in its own system","Its own tools and JavaScript","Commerce B2B / D2C, which lives inside your org.",23],
 mu:["Mu","MuleSoft","own","Connects Salesforce to everything that isn't Salesforce: finance systems, warehouses, databases, partner APIs.","None in your org. It moves data between systems.","Anypoint Platform, DataWeave","Data 360. MuleSoft moves and transforms data; Data 360 unifies it and makes sense of it.",24],
 tb:["Tb","Tableau","own","Explore and chart data from almost anywhere, including outside Salesforce.","Workbooks, data sources, dashboards","Tableau Desktop or Cloud","Salesforce reports and dashboards, which only show data in your org.",23],
 sl:["Sl","Slack","own","Where teams talk, with Salesforce records, approvals and agents inside the conversation.","Channels, messages, apps","Workflow Builder, the Slack API, Flow's Slack actions","Chatter, the older feed inside Salesforce records.",18]
};
var M0_ZONES=[
 ["agent","Works across everything",["af"]],
 ["core","Apps inside your org",["sa","sv","rv","cp","ex","fs","om","cb"]],
 ["base","What they stand on",["pl","d3"]],
 ["own","Neighbours: separate products",["mc","b2","mu","tb","sl"]]
];
var M0_WHERE={agent:"Built inside your org, works across products",core:"Inside your org",base:"The foundation",own:"Separate product, connected"};

/* lifecycles: steps = [name, API name, who, what happens, [[field, value]...], how it connects] */
var M0_LIFE={
 sales:{n:"Sales",sym:"sa",ch:6,lead:"ZipDrop Couriers wants 20 e-bikes from Volt Bikes. Follow the deal.",s:[
  ["Lead","Lead","Website form","Maya fills in a form. Volt Bikes knows almost nothing about her yet, so she goes in the \"maybe\" pile.",[["Name","Maya Rao"],["Company","ZipDrop Couriers"],["Status","New"]],"Connected to nothing yet. A lead stands alone on purpose."],
  ["Convert","Database.convertLead","Sales rep","The rep calls, Maya is serious, and one click on Convert splits the lead into proper records.",[["IsConverted","true"],["ConvertedAccountId","001…"],["ConvertedOpportunityId","006…"]],"The lead isn't deleted. It stays as a read-only record that points to what it became."],
  ["Account + Contact","Account, Contact","Created by Convert","The company becomes an Account. The person becomes a Contact.",[["Account","ZipDrop Couriers"],["Contact","Maya Rao"],["Contact.AccountId","→ ZipDrop Couriers"]],"Contact looks up to Account. Almost everything later hangs off the Account."],
  ["Opportunity","Opportunity","Sales rep","The deal itself, with a stage, an amount and an expected close date. This is what a sales pipeline is made of.",[["StageName","Proposal"],["CloseDate","30 Jan"],["AccountId","→ ZipDrop Couriers"]],"Looks up to Account."],
  ["Opportunity Products","OpportunityLineItem","Sales rep","What they're buying. Each line picks its price from a price book.",[["Product","Volt Cargo e-bike"],["Quantity","20"],["TotalPrice","$24,000"]],"Master-detail to Opportunity: delete the deal and the lines go too."],
  ["Quote","Quote, QuoteLineItem","Sales rep","A formal offer Maya can sign. One deal can have several quotes, but only one can sync with it.",[["Status","Accepted"],["OpportunityId","→ ZipDrop 20 bikes"],["GrandTotal","$24,000"]],"Belongs to the Opportunity."],
  ["Order","Order","Sales ops","The promise to deliver. Selling ends here and fulfilling begins.",[["AccountId","→ ZipDrop (required)"],["OpportunityId","→ optional"],["Status","Draft → Activated"]],"The surprise: an Order must have an Account. Its link to the Opportunity is optional."],
  ["Order Products","OrderItem","Copied from the quote","The lines to pick, pack and ship.",[["Product","Volt Cargo e-bike"],["Quantity","20"],["OrderId","→ Order 00000142"]],"Can't exist without its Order."],
  ["Invoice","not in Sales Cloud","Finance","Asking for the money. Sales Cloud has no invoice. It comes from Salesforce's billing product or from the company's finance system.",[["Where","Revenue Cloud Billing"],["or","An external finance system"],["Connected by","Often MuleSoft"]],"This is where many real integration projects begin."]]},
 service:{n:"Service",sym:"sv",ch:7,lead:"Three of the bikes have a faulty brake. Maya needs help.",s:[
  ["Question arrives","Email, web, phone or chat","Customer","Maya emails support. Salesforce turns the email into a record on its own.",[["Channel","Email-to-Case"],["From","Maya Rao"],["Subject","Brakes slipping"]],"Matched to Maya's Contact by her email address."],
  ["Case","Case","Created automatically","One problem, one record. Everything about it lives here.",[["Status","New"],["Priority","High"],["ContactId","→ Maya Rao"]],"Looks up to Contact and Account."],
  ["Queue","Group (type Queue)","Assignment rule","Rules choose a team, or Omni-Channel hands the case to whoever is free.",[["Owner","Bike Repairs queue"],["Routed by","Omni-Channel"],["Skill","Brakes"]],"The Case owner is a queue first, then a person."],
  ["Timer","Entitlement, CaseMilestone","The clock","The support contract promises a reply in four hours. A milestone counts down and warns people before it's late.",[["Entitlement","Gold support"],["Milestone","First response"],["Time left","2h 14m"]],"The Entitlement says what the customer is owed."],
  ["Visit","WorkOrder, ServiceAppointment","Field Service","If email can't fix it, a technician goes out.",[["WorkOrder","Replace 3 brakes"],["Appointment","Tue 10:00"],["Technician","Dev"]],"The Work Order can link back to the Case."],
  ["Closed","Case","Support agent","The brakes are fixed. How long it took feeds the team's reports.",[["Status","Closed"],["Reason","Faulty part"],["Open for","2 days"]],"A closed case is still useful data. Keep it."],
  ["Knowledge","Knowledge__kav","Support agent","The fix becomes an article, so the next person, or an Agentforce agent, can answer in seconds.",[["Title","Brakes slipping"],["Visible to","Customers and agents"],["Status","Published"]],"Good articles here make good agents later."]]},
 revenue:{n:"CPQ / Revenue",sym:"rv",ch:20,lead:"ZipDrop now wants bikes, insurance and servicing on a yearly plan. A simple quote won't cope.",s:[
  ["Configure","Product2, bundles","Sales rep","Choose the parts that fit together. The system blocks impossible combinations.",[["Bundle","Fleet Plan"],["Includes","Bike, insurance, service"],["Rule","Cargo rack needs Cargo bike"]],"This is the C in CPQ."],
  ["Price","Price rules or pricing procedures","The engine","Volume discounts, contract prices and yearly terms are worked out in order.",[["List price","$30,000"],["Volume discount","10%"],["Net price","$27,000"]],"This is the P."],
  ["Quote","Quote or SBQQ__Quote__c","Sales rep","A document ready to sign. Big discounts go for approval first.",[["Revenue Cloud","Quote (standard)"],["Salesforce CPQ","SBQQ__Quote__c"],["Approval","Needed over 15%"]],"This is the Q. The object name tells you which product you're looking at."],
  ["Contract","Contract","Legal","Agreed terms, start date and end date.",[["Term","12 months"],["Start","1 Feb"],["AccountId","→ ZipDrop Couriers"]],"Belongs to the Account."],
  ["Order","Order, OrderItem","Sales ops","The signed quote becomes work to do.",[["Status","Activated"],["Lines","3"],["QuoteId","→ Fleet Plan quote"]],"The same standard Order you saw in the Sales lifecycle."],
  ["What they own","Asset or SBQQ__Subscription__c","The system","A running record of what the customer has now. Changes mid-year are made against this.",[["Asset","Fleet Plan × 20"],["Status","Active"],["Ends","31 Jan"]],"Revenue Cloud uses Assets. CPQ uses Subscriptions."],
  ["Invoice","Invoice","Billing","Bills go out monthly, yearly or by usage.",[["Product","Revenue Cloud Billing"],["Amount","$2,250"],["Due","30 days"]],"Often sent on to a finance system."],
  ["Renew","Opportunity, Quote","Sales rep","Before the year ends, a renewal deal is created and the loop starts again.",[["Type","Renewal"],["Close date","31 Jan"],["Starts from","What they own"]],"That's why it's called a lifecycle and not a line."]]},
 commerce:{n:"Commerce",sym:"cb",ch:23,lead:"A cyclist buys one bike from the Volt Bikes web shop. No salesperson involved.",s:[
  ["Browse","WebStore, Product2","Shopper","The shop shows the same products the sales team sells.",[["Store","Volt Bikes Direct"],["Product","Volt City e-bike"],["Price","$1,400"]],"B2B / D2C stores share your org's products and price books."],
  ["Cart","WebCart, CartItem","Shopper","Items wait here while the shopper decides.",[["Items","1"],["Status","Active"],["Total","$1,400"]],"CartItem belongs to its WebCart."],
  ["Checkout","CartCheckoutSession","Shopper","Address, delivery, tax and payment, one after another.",[["Delivery","Standard"],["Tax","Calculated"],["Payment","Authorised"]],"Tax and payment usually come from outside services."],
  ["Order","Order, OrderSummary","The system","Payment goes through and the cart becomes an order.",[["OrderSummary","OS-2291"],["Status","Created"],["Channel","Web store"]],"The same Order object again. It turns up everywhere."],
  ["Fulfil","FulfillmentOrder, Shipment","Warehouse","Pick, pack and ship. One order can leave in several boxes.",[["Location","Pune warehouse"],["Shipment","1 of 1"],["Tracking","Sent to shopper"]],"Handled by Order Management."],
  ["Return","ReturnOrder","Shopper","Wrong size. The return and refund are tracked against the original order.",[["Reason","Wrong size"],["Refund","$1,400"],["Status","Received"]],"B2C Commerce follows the same steps, but with its own records outside your org."]]},
 marketing:{n:"Marketing",sym:"mc",ch:23,lead:"Volt Bikes wants past buyers to know about the new model.",s:[
  ["Audience","Data extension","Marketer","Choose who to talk to: bought a bike, over a year ago, said yes to email.",[["People","18,400"],["Filter","Bought 12+ months ago"],["Consent","Yes"]],"A data extension is a table inside Marketing Cloud Engagement, not a Salesforce object."],
  ["Journey","Journey Builder","Marketer","A flowchart for messages: send, wait three days, check, choose a path.",[["Entry","New audience"],["Wait","3 days"],["Split","Opened or not"]],"Looks like Flow, but it's a different tool in a different product."],
  ["Send","Email, SMS, push","The journey","Each person gets their own version.",[["Channel","Email"],["Subject","Your next ride"],["Sent","18,400"]],"Built for very large volumes, which is why it runs on its own stack."],
  ["React","Opens, clicks","Customer","Clicked the link? Take the keen path. No reaction? Try a text.",[["Clicked","1,150"],["No reaction","14,900"],["Unsubscribed","60"]],"Unsubscribes must be respected everywhere, not just here."],
  ["Hand over","Lead or CampaignMember","Marketing Cloud Connect","Interested people arrive in Sales Cloud, and the sales lifecycle begins.",[["Creates","Lead"],["Source","New model email"],["Goes to","Sales rep"]],"And you're back at step 1 of Sales. The map is a loop."]]}
};

/* the agent replay: [who speaks (""=behind the scenes), line, products lit, what's happening] */
var M0_AGENT=[
 ["maya","Hi, 3 of my 20 bikes haven't arrived. Where are they?",["ex"],"Maya is logged in to the Volt Bikes customer portal. Experience Cloud is the door she came through."],
 ["","Choosing a subagent: Order status",["af"],"Agentforce reads the question and picks the subagent whose description fits. It can only use the actions you gave that subagent."],
 ["","Who is this? Maya Rao, ZipDrop Couriers",["af","d3"],"Data 360 has already matched her web visits, emails and purchases into one profile, so the agent knows which customer this is."],
 ["","Running action: Get Order Status",["af","pl","sa"],"The action is an ordinary Flow or Apex method. It reads the Order and its Order Products. This is your normal developer work, reused by an agent."],
 ["","Asking the courier's system",["mu"],"The live location isn't in Salesforce. MuleSoft asks the courier company and returns a clean answer."],
 ["agent","Found them. Your last 3 bikes left our warehouse yesterday and should arrive on Thursday.",["af"],"The Einstein Trust Layer sits between your data and the AI model: it can mask private data on the way out and checks the reply on the way back."],
 ["maya","That's a week late. I want money back.",["ex"],"The agent isn't allowed to give refunds. Knowing when to stop is part of good design."],
 ["agent","I understand. I'm passing this to Priya on our team, with everything we've covered so far.",["af","sv"],"Service Cloud opens a Case and routes it to a person, with the whole conversation attached. Maya doesn't repeat herself."],
 ["","Priya asks the delivery team in Slack",["sl"],"People sort out the exception together, with the case linked in the channel."],
 ["","Monday: late deliveries are up 12%",["tb"],"A manager spots the pattern in Tableau, which combines Salesforce and courier data. One question became an improvement."]
];

/* match game: [request, right id, [other ids], why] */
var M0_GAME=[
 ["Every new order must reach our finance system, which isn't a Salesforce product.","mu",["d3","tb","om"],"Moving data between different systems is MuleSoft's job. Data 360 unifies customer data; it isn't there to push orders into finance."],
 ["Customers should log in and see only their own cases.","ex",["sv","sl","mc"],"Experience Cloud gives outsiders a login and a page. The cases themselves still live in Service Cloud."],
 ["The same shopper shows up as three different people in our web, shop and email data.","d3",["mu","sa","tb"],"Working out that three rows are one person is identity resolution, the heart of Data 360."],
 ["Bank staff need a guided account-opening form with eligibility checks along the way.","om",["cb","sl","fs"],"Guided steps plus rules, in banking: OmniStudio. Without that licence, you'd use Screen Flow."],
 ["Answer order questions at 2 am, and hand over to a person when stuck.","af",["sl","mc","ex"],"Understanding a question, choosing an action and knowing when to hand over describes an Agentforce agent."],
 ["Reps sell bundles with yearly terms, discounts that need approval, and renewals.","rv",["sa","cb","fs"],"Standard Sales Cloud quotes can't handle bundles and renewals. That's Revenue Cloud, or CPQ in older orgs."],
 ["Send 2 million shoppers a birthday offer, then follow up with the ones who click.","mc",["sa","tb","sv"],"Huge sends and paths that react are what Marketing Cloud Engagement is built for."],
 ["Directors want one dashboard that mixes Salesforce, warehouse and spreadsheet data.","tb",["sl","pl","ex"],"Salesforce reports only see your org. Tableau connects to all three."],
 ["An engineer must visit the customer with the right part, on the best route.","fs",["sv","mu","cb"],"Visits, parts and routes belong to Field Service. Service Cloud handles the case before and after."]
];
var M0_NAMES=[
 ["Data Cloud, Customer Data Platform (CDP), Genie","Data 360","Renamed October 2025"],
 ["Agentforce Sales","Sales Cloud","Used for about a year; the old name returned in September 2026"],
 ["Agentforce Service","Service Cloud","Same story: back to its old name in September 2026"],
 ["Agentforce Revenue Management, Revenue Lifecycle Management (RLM), Revenue Cloud Advanced","Revenue Cloud","One product, four names. Help pages may still say Revenue Management"],
 ["SteelBrick","Salesforce CPQ","Not the same product as Revenue Cloud"],
 ["ExactTarget","Marketing Cloud Engagement","The large-scale email product"],
 ["Pardot","Marketing Cloud Account Engagement","For nurturing business leads"],
 ["Demandware","B2C Commerce","The separate, high-traffic store product"],
 ["Community Cloud","Experience Cloud","\"Communities\" still appears in code and setup pages"],
 ["Vlocity","OmniStudio and the industry clouds","DataRaptors are now Data Mappers"],
 ["Einstein Copilot","Agentforce","Topics are now called subagents"],
 ["AppExchange","AgentExchange","The marketplace for apps, components and agents"]
];

CH.push({n:0,ph:"orient",part:"A",week:0,task:"w0-0",mins:45,exams:"Foundations",short:"The Salesforce map",
 title:"The Salesforce map: every product and how they connect",
 blurb:"An interactive tour: tap through every product, play a deal from lead to invoice, and watch an agent at work.",
 lede:"Sales Cloud, Data 360, MuleSoft, OmniStudio, Agentforce: the names pile up before anyone explains how they fit together. This chapter is the map you keep in your pocket. Tap everything. You can't break it.",
 radar:[
  ["A \"cloud\" is mostly a licence","Sales Cloud and Service Cloud aren't two databases. Buying one unlocks objects and features in the org you already have, so one Account serves both."],
  ["Editions set your limits","Enterprise, Unlimited and Developer Edition differ in API calls, storage and features. Always ask which edition before you promise something."],
  ["Standard objects first","Before creating a custom object, check that Salesforce doesn't already have one. Order, Asset, Entitlement and WorkOrder are the ones people forget."],
  ["Customer 360 isn't a product","It's the name for the idea of every team seeing the same customer. You can't install it."],
  ["Names to recognise, not to study yet","Headless Toolkit (using Salesforce from outside its screens), AIforce and Claudeforce (Salesforce inside AI tools such as Claude), Informatica (data quality), Heroku (custom apps in any language)."]],
 iq:[["Which Salesforce products run on the core platform, and why does it matter?","Sales, Service, Revenue, Experience, Field Service, OmniStudio and B2B/D2C Commerce do. They share one database, one security model, Flow and Apex, so you can query across them directly. Marketing Cloud Engagement, B2C Commerce, MuleSoft, Tableau and Slack are separate products that connect through connectors or APIs."],
     ["Walk me through the lifecycle from lead to order.","A lead is qualified and converted into an Account, a Contact and usually an Opportunity. Opportunity Products are added from a price book, a Quote is sent and accepted, and an Order with Order Products is created and activated. Invoicing happens in a billing product or an external finance system."],
     ["Is an Order a child of an Opportunity?","No. An Order requires an Account. Its OpportunityId, QuoteId and ContractId fields are optional lookups. Opportunity Products, by contrast, are in a master-detail relationship with the Opportunity."],
     ["What's the difference between MuleSoft and Data 360?","MuleSoft moves and transforms data between systems through APIs. Data 360 collects customer data, matches records that belong to the same person, and makes the unified profile available to agents, segments and reports. Companies often use both."],
     ["How does Agentforce relate to Flow and Apex?","An agent understands the request and decides what to do; Flow, Apex and prompt templates are the actions it can run. The logic and security you build still apply, which is why solid platform skills matter for agent work."]],
 quiz:[
  {id:"c0q1",kind:"Foundations",scen:"A new developer wants to delete an old, lost Opportunity. It has three Opportunity Products and is linked to an Order that was created by mistake. What happens to those records when the Opportunity is deleted?",
   opts:["All of them are deleted, because everything below an Opportunity is master-detail","The Opportunity Products are deleted with it; the Order isn't its child, it belongs to the Account","Nothing is deleted, because Opportunity Products belong to the price book","The Order is deleted, but the Opportunity Products stay on the Account"],ans:1,
   why:["<b>B is right.</b> Opportunity Products are in a master-detail relationship with the Opportunity, so they go with it. An Order requires an Account and only optionally looks up to an Opportunity, so it isn't a child that gets deleted along with it.","<b>A</b> treats the Order as a detail record. <b>C</b> confuses where the price comes from with who the parent is. <b>D</b> has it backwards."]},
  {id:"c0q2",kind:"Foundations",scen:"A company uses Sales Cloud and Service Cloud in one org. A developer is asked to show open Cases on the Account page. What's the simplest way to get the data?",
   opts:["Build a MuleSoft API between Sales Cloud and Service Cloud","Send the Cases to Data 360, then read them back","Query the Cases directly, because both clouds share the same org and database","Make an HTTP callout from Sales Cloud to the Service Cloud REST API"],ans:2,
   why:["<b>C is right.</b> In one org, Sales Cloud and Service Cloud are features on the same database. A related list, a Flow or one SOQL query on Case is enough.","<b>A</b> and <b>D</b> build a bridge to the room you're already standing in. <b>B</b> is for unifying data from many systems. Integration becomes the right answer when the data really lives somewhere else, such as Marketing Cloud Engagement or a second org."]}],
 res:[["trail","Trailhead: Sales Cloud Basics",TH+"modules/sales-cloud-platform-quick-look","A guided look at the first lifecycle"],
      ["trail","Trailhead: Salesforce Platform Basics",TH+"modules/starting_force_com","What all the apps stand on"],
      ["doc","All Salesforce products","https://www.salesforce.com/products/","The official list, worth a look twice a year because names change"]],
 toc:[["city","The idea"],["map","Product map"],["life","Lifecycles"],["funnel","Funnel"],["agent","Agent replay"],["gap","Gap check"],["game","Game"],["names","Name decoder"],["radar","Radar"],["interview","Interview"],["quiz","Quiz"]],
 html:ch0HTML,init:ch0Init});

/* ---------- page ---------- */
function m0Tile(id,cls){var p=M0[id];return '<span class="el z-'+p[2]+(cls?" "+cls:"")+'" aria-hidden="true">'+p[0]+'</span>';}
function m0Head(t,tag){return '<div class="pnh"><span class="pnt"><i></i>'+t+'</span>'+(tag||"")+'</div>';}
function ch0HTML(c){
  var sec=function(k,id,lab,title,body){return '<div class="lesson-sec" id="ch-0-'+id+'">'+secHead(k,lab,title)+body+'</div>';};
  var h='<div class="stack"><div class="row"><span class="pill phase ph-orient">Chapter 0 · Week 0</span><span class="pill">Start here</span><span class="pill num">≈ '+c.mins+' min</span><span class="pill">Interactive</span></div><h1>'+esc(c.title)+'</h1><p class="muted lede">'+c.lede+'</p>'+
    '<nav class="chips" aria-label="On this page">'+c.toc.map(function(x){return '<a class="chip" href="#ch-0-'+x[0]+'">'+x[1]+'</a>';}).join("")+'</nav></div>';

  h+=sec("1","city","THE IDEA","Salesforce is a city, not a shop",
    '<p>Your <b>org</b> is the city centre. Sales, Service and the other apps are buildings on the same streets, sharing one water supply (the database), one police force (security) and one set of builders (Flow and Apex). Walk between them freely.</p>'+
    '<p>Around it are <b>neighbouring towns</b> such as MuleSoft, Tableau, Slack and Marketing Cloud Engagement. Salesforce owns them, but each has its own streets. To get there you need a road: a connector or an API.</p>'+
    '<div class="note ph-orient"><b>The one question to keep asking:</b> is this inside my org, or a neighbour? It tells you whether you\'ll write a query or build an integration.</div>');

  h+=sec("2","map","PRODUCT MAP","Tap every tile",
    '<div class="pn" id="m0map">'+m0Head("THE SALESFORCE MAP",'<span class="pntag" id="m0seen"></span>')+
    '<div class="seg" role="group" aria-label="Highlight products"><button type="button" data-f="all" aria-pressed="true">Everything</button><button type="button" data-f="in" aria-pressed="false">Inside my org</button><button type="button" data-f="own" aria-pressed="false">Neighbours</button></div>'+
    '<div class="mapgrid"><div class="zones">'+M0_ZONES.map(function(z){return '<div class="zone z-'+z[0]+'"><span class="zl">'+z[1]+'</span><div class="tiles">'+z[2].map(function(id){
      return '<button type="button" class="tile z-'+z[0]+'" data-p="'+id+'" aria-pressed="false"><b>'+M0[id][0]+'</b><span>'+esc(M0[id][1])+'</span></button>';}).join("")+'</div></div>';}).join("")+
    '</div><div class="pdet" id="m0det" aria-live="polite"></div></div></div>');

  h+=sec("3","life","LIFECYCLES","Press play and follow the records",
    '<p>Every cloud is really a chain of records, each created from the one before it. Learn the chain and the product stops being mysterious.</p>'+
    '<div class="pn" id="m0life">'+m0Head("RECORD LIFECYCLE",'<span class="pntag" id="m0pos"></span>')+
    '<div class="seg" role="group" aria-label="Choose a lifecycle">'+Object.keys(M0_LIFE).map(function(k){return '<button type="button" data-l="'+k+'" aria-pressed="false">'+M0_LIFE[k].n+'</button>';}).join("")+'</div>'+
    '<p class="lfl" id="m0lead"></p><div class="lfr" id="m0rail"></div><div class="lfd" id="m0step" aria-live="polite"></div>'+
    '<div class="pnf"><button type="button" class="btn" id="m0play">Play</button><button type="button" class="btn ghost" id="m0prev">Back</button><button type="button" class="btn ghost" id="m0next">Next</button><a class="pnlink" id="m0deep" href="#ch-6"></a></div></div>'+
    '<h3>Who can\'t live without whom?</h3>'+
    figure({p:"The same sales records, drawn by how tightly they're tied together. This is the part interviewers like to poke at.",
      cap:"Solid red arrows are master-detail: delete the parent and the child goes too. Dashed arrows are lookups: looser links. An Order is tied to the Account, not to the deal that led to it.",
      d:{w:760,h:318,
       n:{con:[20,24,160,54,"Contact","the person","2"],acc:[300,24,160,54,"Account","the company","a"],cas:[20,132,160,54,"Case","a problem","2"],
          opp:[300,132,160,54,"Opportunity","the deal","2"],ord:[580,132,160,54,"Order","the promise","2"],
          oli:[300,240,160,54,"Opportunity Product","what's in the deal","2"],oi:[580,240,160,54,"Order Product","what's in the order","2"]},
       e:[["con","acc","lookup","d","r","l"],["cas","con","lookup","d","t","b"],["opp","acc","lookup","d","t","b"],["ord","acc","required","d","t","r"],["ord","opp","optional","d","l","r"],["oli","opp","master-detail","a","t","b"],["oi","ord","master-detail","a","t","b"]]}},"d0x0"));

  h+=sec("4","funnel","PLAY WITH THE NUMBERS","Why companies care about the chain",
    '<p>Records are money moving. Drag the sliders and see which change helps Volt Bikes most.</p>'+
    '<div class="pn" id="m0fun">'+m0Head("SALES FUNNEL",'<span class="pntag">Pretend numbers</span>')+'<div class="fung"><div class="funs">'+
      [["leads","New leads a month",100,2000,50,1000,""],["conv","Become opportunities",5,60,1,20,"%"],["win","Opportunities won",5,60,1,25,"%"],["deal","Average deal",1000,20000,500,5000,"$"]].map(function(s){
        return '<label class="sl"><span>'+s[1]+'<output id="m0o-'+s[0]+'"></output></span><input type="range" id="m0s-'+s[0]+'" min="'+s[2]+'" max="'+s[3]+'" step="'+s[4]+'" value="'+s[5]+'"></label>';}).join("")+
      '</div><div class="funo"><div class="bars" id="m0bars"></div><p class="funb"><b class="num" id="m0rev"></b><span>won this month</span></p></div></div><p class="funi" id="m0tip" aria-live="polite"></p></div>');

  h+=sec("5","agent","WHERE AGENTFORCE FITS","One question, nearly every product",
    '<p>Agentforce isn\'t a replacement for the other clouds. It\'s a new kind of worker who uses them. Step through one conversation and watch which products light up.</p>'+
    '<div class="pn" id="m0ag">'+m0Head("AGENT REPLAY",'<span class="pntag" id="m0agn"></span>')+
    '<div class="agg"><div class="chat" id="m0chat" role="log" aria-live="polite" tabindex="0" aria-label="Conversation"></div><div class="agr"><div class="lit" id="m0lit">'+["ex","af","d3","pl","sa","mu","sv","sl","tb"].map(function(id){return '<div data-a="'+id+'">'+m0Tile(id)+'<span>'+esc(M0[id][1])+'</span></div>';}).join("")+'</div><p class="agw" id="m0why"></p></div></div>'+
    '<div class="pnf"><button type="button" class="btn" id="m0agnext">Next step</button><button type="button" class="btn ghost" id="m0agre">Start over</button><a class="pnlink" href="#ch-21">Go deeper: Chapter 21 →</a></div></div>');

  h+=sec("6","gap","2-YEAR DEVELOPER GAP CHECK","Building a bridge to the room you're in",
    '<p>It\'s easy to hear "Sales Cloud" and "Service Cloud" and picture two systems. Then someone asks for Cases on an Account page, and a developer builds an integration between two halves of the same database.</p>'+
    '<div class="vs"><div class="bad"><span class="lab">✗ Calling yourself</span><pre class="code">'+hl("// Sales Cloud needs Cases from Service Cloud...\nHttpRequest req = new HttpRequest();\nreq.setEndpoint('callout:ServiceCloud'\n  + '/services/data/v66.0/query?q=...');\nHttpResponse res = new Http().send(req);\n// ✗ an API call to your own org\n// ✗ slow, uses limits, can fail","apex")+'</pre></div>'+
    '<div class="good"><span class="lab">✓ Just asking</span><pre class="code">'+hl("// Same org, same database\nList<Case> openCases = [\n  SELECT Id, Subject, Priority\n  FROM Case\n  WHERE AccountId = :accountId\n    AND IsClosed = false\n  WITH USER_MODE\n  LIMIT 50\n];","apex")+'</pre></div></div>'+
    '<div class="note ph-orient"><b>Rule of thumb:</b> inside the org, query it. Outside the org, integrate with it. Check the map before you write a callout.</div>');

  h+=sec("7","game","MATCH GAME","Which product would you reach for?",
    '<div class="pn" id="m0game">'+m0Head("MATCH GAME",'<span class="pntag" id="m0best"></span>')+'<div class="gm" id="m0gm"></div></div>'+
    '<h3>And which ones do employers ask for?</h3><p>Share of 50 Salesforce developer job ads (December 2026) that name each product. Knowing the map helps you choose what to study deeper.</p>'+
    '<div class="jobs">'+[["Sales Cloud","Sales Cloud",6],["Service Cloud","Service Cloud",7],["Experience Cloud","Experience Cloud",23],["MuleSoft","MuleSoft",24],["Agentforce","Agentforce",21],["Salesforce CPQ","Salesforce CPQ",20],["Marketing Cloud","Marketing Cloud",23],["Data Cloud (Data 360)","Data 360",19]].map(function(j){
      var r=JOB_SKILLS.filter(function(x){return x[1]===j[0];})[0],v=r?r[2]:0;
      return '<a href="#ch-'+j[2]+'" title="'+esc(j[1])+': '+v+'% of ads. Open Chapter '+j[2]+'"><span class="jn">'+esc(j[1])+'</span><span class="jt"><i style="width:'+v+'%"></i></span><span class="jv num">'+v+'%</span></a>';}).join("")+'</div>');

  h+=sec("8","names","NAME DECODER","Salesforce renames things. A lot.",
    '<p>In October 2025 many products gained an "Agentforce" prefix. In September 2026 most got their old names back. Job ads, Trailhead and older orgs still mix them all. Type a name you\'ve seen.</p>'+
    '<div class="pn" id="m0nm">'+m0Head("NAME DECODER",'<span class="pntag" id="m0nc"></span>')+'<div class="nmq"><input type="search" id="m0q" placeholder="Try Pardot, CDP or RLM" aria-label="Search old and new product names" autocomplete="off"></div><ul class="nms" id="m0list"></ul></div>');

  h+=radarHTML(c,"9")+iqHTML(c,"10");
  h+='<div class="lesson-sec" id="ch-0-quiz">'+secHead("11","MINI-QUIZ","Two scenario questions")+'<p class="muted">Pick an answer and lock it in before you see the explanation. Answers are saved.</p><div class="quiz" data-quiz="0"></div></div>';
  return h+resHTML(c)+footHTML(c);
}

/* ---------- behaviour ---------- */
function ch0Init(root){
  var q=function(s){return root.querySelector(s);},qa=function(s){return Array.prototype.slice.call(root.querySelectorAll(s));};
  var store={seen:[],best:0};try{var raw=JSON.parse(localStorage.getItem(M0_KEY)||"{}");if(Array.isArray(raw.seen))store.seen=raw.seen.filter(function(x){return M0.hasOwnProperty(x);});store.best=Math.min(M0_GAME.length,+raw.best||0);}catch(e){}
  function save(){try{localStorage.setItem(M0_KEY,JSON.stringify(store));}catch(e){}}
  function press(list,on){list.forEach(function(b){b.setAttribute("aria-pressed",b===on?"true":"false");});}
  var total=Object.keys(M0).length;

  /* map */
  var tiles=qa(".tile"),cur="pl";
  /* narrow screens: the details open under the group you tapped; wide screens: beside the map */
  function place(){var d=q("#m0det"),home=window.innerWidth<860?q('[data-p="'+cur+'"]').closest(".zone"):q(".mapgrid");if(d.parentNode!==home)home.appendChild(d);}
  window.addEventListener("resize",place);
  function seen(){tiles.forEach(function(t){t.classList.toggle("seen",store.seen.indexOf(t.getAttribute("data-p"))>=0);});
    q("#m0seen").textContent=store.seen.length>=total?"All "+total+" explored":store.seen.length+" / "+total+" explored";q("#m0seen").classList.toggle("ok",store.seen.length>=total);}
  function show(id,user){
    var p=M0[id],d=q("#m0det");cur=id;place();press(tiles,tiles.filter(function(t){return t.getAttribute("data-p")===id;})[0]);
    d.innerHTML='<div class="pdh">'+m0Tile(id,"big")+'<div><h3>'+esc(p[1])+'</h3><span class="where z-'+p[2]+'">'+M0_WHERE[p[2]]+'</span></div></div><p>'+esc(p[3])+'</p><dl><dt>Main records</dt><dd>'+esc(p[4])+'</dd><dt>You build with</dt><dd>'+esc(p[5])+'</dd><dt>Don\'t confuse with</dt><dd>'+esc(p[6])+'</dd></dl><a class="pnlink" href="#ch-'+p[7]+'">Full story in Chapter '+p[7]+' →</a>';
    if(user){if(store.seen.indexOf(id)<0){store.seen.push(id);save();}seen();
      if(window.innerWidth<860)d.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"});}
  }
  function calm(){return window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;}
  tiles.forEach(function(t){t.addEventListener("click",function(){show(t.getAttribute("data-p"),true);});});
  var fl=qa("#m0map .seg button");fl.forEach(function(b){b.addEventListener("click",function(){press(fl,b);var f=b.getAttribute("data-f");
    tiles.forEach(function(t){var own=t.classList.contains("z-own");t.classList.toggle("dim",f==="in"?own:f==="own"?!own:false);});});});
  seen();show("pl",false);

  /* lifecycles */
  var lk="sales",li=0,timer=null,tabs=qa("#m0life .seg button");
  function stop(){if(timer){clearInterval(timer);timer=null;}q("#m0play").textContent=li>=M0_LIFE[lk].s.length-1?"Replay":"Play";}
  function drawLife(){
    var L=M0_LIFE[lk],s=L.s[li],rail=q("#m0rail");
    q("#m0lead").textContent=L.lead;q("#m0pos").textContent="Step "+(li+1)+" / "+L.s.length;
    if(rail.getAttribute("data-k")!==lk){rail.setAttribute("data-k",lk);rail.innerHTML=L.s.map(function(x,i){return '<button type="button" data-i="'+i+'"><i>'+(i+1)+'</i><span>'+esc(x[0])+'</span></button>';}).join("");rail.scrollLeft=0;}
    Array.prototype.forEach.call(rail.children,function(b,i){b.className=i<li?"past":i===li?"now":"";if(i===li){b.setAttribute("aria-current","step");rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.offsetWidth/2,behavior:calm()?"auto":"smooth"});}else b.removeAttribute("aria-current");});
    q("#m0step").innerHTML='<div class="lft"><span class="lfw">'+esc(s[2])+'</span><h3>'+esc(s[0])+'</h3><p>'+esc(s[3])+'</p><p class="lfc">'+esc(s[5])+'</p></div><div class="rec"><span class="rech">'+esc(s[1])+'</span>'+s[4].map(function(f){return '<div><span>'+esc(f[0])+'</span><b>'+esc(f[1])+'</b></div>';}).join("")+'</div>';
    q("#m0prev").disabled=li===0;q("#m0next").disabled=li===L.s.length-1;
    q("#m0deep").textContent="Go deeper: Chapter "+L.ch+" →";q("#m0deep").href="#ch-"+L.ch;
    q("#m0play").textContent=timer?"Pause":li===L.s.length-1?"Replay":"Play";
  }
  tabs.forEach(function(b){b.addEventListener("click",function(){lk=b.getAttribute("data-l");li=0;stop();press(tabs,b);drawLife();});});
  q("#m0rail").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;stop();li=+b.getAttribute("data-i");drawLife();});
  q("#m0prev").addEventListener("click",function(){stop();if(li>0)li--;drawLife();});
  q("#m0next").addEventListener("click",function(){stop();if(li<M0_LIFE[lk].s.length-1)li++;drawLife();});
  q("#m0play").addEventListener("click",function(){
    if(timer){stop();return;}
    if(li>=M0_LIFE[lk].s.length-1)li=0;
    timer=setInterval(function(){if(root.hidden){stop();return;}li++;if(li>=M0_LIFE[lk].s.length-1){li=M0_LIFE[lk].s.length-1;stop();}drawLife();},4200);drawLife();});
  press(tabs,tabs[0]);drawLife();

  /* funnel */
  var ids=["leads","conv","win","deal"],fmt=function(n){return Math.round(n).toLocaleString("en-US");};
  function fun(){
    var v={};ids.forEach(function(i){v[i]=+q("#m0s-"+i).value;});
    q("#m0o-leads").textContent=fmt(v.leads);q("#m0o-conv").textContent=v.conv+"%";q("#m0o-win").textContent=v.win+"%";q("#m0o-deal").textContent="$"+fmt(v.deal);
    var opp=v.leads*v.conv/100,won=opp*v.win/100,rev=won*v.deal;
    q("#m0bars").innerHTML=[["Leads",v.leads],["Opportunities",opp],["Orders",won]].map(function(b){return '<div><span>'+b[0]+'</span><span class="jt"><i style="width:'+Math.max(.6,b[1]/v.leads*100)+'%"></i></span><b class="num">'+fmt(b[1])+'</b></div>';}).join("");
    q("#m0rev").textContent="$"+fmt(rev);
    var up=Math.min(5,100-v.win),gain=opp*up/100*v.deal,more=v.leads*up/v.win;
    q("#m0tip").innerHTML="Winning <b>"+up+" more in every 100</b> opportunities would add <b>$"+fmt(gain)+"</b>. To earn that from new leads alone, you'd need <b>"+fmt(more)+" more</b> a month. That's why teams automate the middle of the funnel, not just the top.";
  }
  ids.forEach(function(i){q("#m0s-"+i).addEventListener("input",fun);});fun();

  /* agent replay */
  var ai=0;
  function drawAgent(){
    var chat=q("#m0chat"),s=M0_AGENT[ai];
    chat.innerHTML=M0_AGENT.slice(0,ai+1).map(function(x,i){return x[0]?'<div class="msg '+x[0]+(i===ai?" new":"")+'"><span>'+(x[0]==="maya"?"Maya":"Agent")+'</span>'+esc(x[1])+'</div>':'<div class="sysm'+(i===ai?" new":"")+'">&gt; '+esc(x[1])+'</div>';}).join("");
    chat.scrollTop=chat.scrollHeight;
    qa("#m0lit > div").forEach(function(d){d.classList.toggle("on",s[2].indexOf(d.getAttribute("data-a"))>=0);});
    q("#m0why").textContent=s[3];q("#m0agn").textContent="Step "+(ai+1)+" / "+M0_AGENT.length;
    q("#m0agnext").disabled=ai===M0_AGENT.length-1;
  }
  q("#m0agnext").addEventListener("click",function(){if(ai<M0_AGENT.length-1)ai++;drawAgent();});
  q("#m0agre").addEventListener("click",function(){ai=0;drawAgent();});
  drawAgent();

  /* game */
  var order=[],gi=0,score=0,marks=[];
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function best(){q("#m0best").textContent=store.best?"Best "+store.best+" / "+M0_GAME.length:M0_GAME.length+" rounds";}
  function pips(){return '<div class="pips" aria-hidden="true">'+order.map(function(_,i){return '<i class="'+(marks[i]===true?"y":marks[i]===false?"n":i===gi?"c":"")+'"></i>';}).join("")+'</div>';}
  function start(){order=shuffle(M0_GAME);gi=0;score=0;marks=[];round();}
  function round(){
    var g=order[gi],box=q("#m0gm");
    box.innerHTML=pips()+'<p class="gq">"'+esc(g[0])+'"</p><div class="gop">'+shuffle([g[1]].concat(g[2])).map(function(id){return '<button type="button" data-o="'+id+'">'+m0Tile(id)+'<span>'+esc(M0[id][1])+'</span></button>';}).join("")+'</div><div class="gr" aria-live="polite"></div>';
    var os=Array.prototype.slice.call(box.querySelectorAll(".gop button"));
    os.forEach(function(b){b.addEventListener("click",function(){
      var ok=b.getAttribute("data-o")===g[1];marks[gi]=ok;if(ok)score++;
      os.forEach(function(o){o.disabled=true;if(o.getAttribute("data-o")===g[1])o.classList.add("y");else if(o===b)o.classList.add("n");});
      box.querySelector(".pips").outerHTML=pips();
      box.querySelector(".gr").innerHTML='<p><b class="'+(ok?"yes":"no")+'">'+(ok?"✓ Yes.":"✗ It's "+esc(M0[g[1]][1])+".")+'</b> '+esc(g[3])+'</p><button type="button" class="btn">'+(gi===order.length-1?"See my score":"Next")+'</button>';
      var nb=box.querySelector(".gr .btn");nb.addEventListener("click",function(){gi++;if(gi<order.length){round();var f=q("#m0gm .gop button");if(f)f.focus({preventScroll:true});}else end();});nb.focus({preventScroll:true});
    });});
  }
  function end(){
    var n=order.length;if(score>store.best){store.best=score;save();}best();
    q("#m0gm").innerHTML=pips()+'<p class="gs"><b class="num">'+score+' / '+n+'</b></p><p class="gq2">'+(score===n?"Perfect. You could sketch this map on a whiteboard.":score>=n-3?"Solid. Look again at the tiles you missed, then try for a full score.":"Good start. Go back to the product map, tap the ones you missed, and have another go.")+'</p><button type="button" class="btn">Play again</button>';
    q("#m0gm .btn").addEventListener("click",start);
  }
  best();start();

  /* names */
  function names(){
    var t=q("#m0q").value.trim().toLowerCase(),r=M0_NAMES.filter(function(n){return !t||n.join(" ").toLowerCase().indexOf(t)>=0;});
    q("#m0nc").textContent=r.length+" of "+M0_NAMES.length;
    q("#m0list").innerHTML=r.length?r.map(function(n){return '<li><span class="old">'+esc(n[0])+'</span><span class="arr" aria-label="is now">→</span><span><b>'+esc(n[1])+'</b><small>'+esc(n[2])+'</small></span></li>';}).join(""):'<li class="none">Not in this list. It may be a feature and not a product: try searching Trailhead.</li>';
  }
  q("#m0q").addEventListener("input",names);names();
}
