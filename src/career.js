
/* =====================================================================
   CAREER: what employers ask for (from a sample of 50 Salesforce developer job ads, Dec 2026)
   and the certification roadmap after the core three
   JOB_SKILLS: [rank, skill, % of ads, where this plan covers it (HTML), status ok|part|new]
   ===================================================================== */
var JOB_SKILLS=[
 [1,"Salesforce",90,"The whole course","ok"],
 [2,"Apex",70,"<a href='#ch-9'>Ch 9</a>–<a href='#ch-13'>13</a> · projects <a href='#project-d1'>d1</a>, <a href='#project-d3'>d3</a>","ok"],
 [3,"Lightning Web Components",66,"<a href='#ch-14'>Ch 14</a> · project <a href='#project-d2'>d2</a> · <a href='#explore'>Modern JavaScript</a>","ok"],
 [4,"SOQL",46,"<a href='#ch-9'>Ch 9</a>, <a href='#ch-11'>11</a>","ok"],
 [5,"Sales Cloud",40,"<a href='#ch-6'>Ch 6</a> · Sales Cloud Consultant in the <a href='#certs-next'>cert roadmap</a>","ok"],
 [6,"Visualforce",36,"<a href='#ch-14'>Ch 14</a> (controllers, PDFs)","ok"],
 [7,"Service Cloud",28,"<a href='#ch-7'>Ch 7</a> · project <a href='#project-a3'>a3</a>","ok"],
 [8,"Experience Cloud",26,"<a href='#ch-23'>Ch 23</a> · <b>new</b> project <a href='#project-x1'>x1</a> · Experience Cloud Consultant","new"],
 [9,"Salesforce Flows",22,"<a href='#ch-4'>Ch 4</a>","ok"],
 [10,"SOSL",18,"<a href='#ch-9'>Ch 9</a>","ok"],
 [11,"Salesforce Development",18,"Part B, <a href='#ch-8'>Ch 8</a>–<a href='#ch-14'>14</a>","ok"],
 [12,"Salesforce DX",16,"<a href='#ch-8'>Ch 8</a> · project <a href='#project-d1'>d1</a>","ok"],
 [13,"MuleSoft",14,"<b>New</b> Part G, <a href='#ch-24'>Ch 24</a>–<a href='#ch-26'>26</a> · projects <a href='#project-m1'>m1</a>–<a href='#project-m3'>m3</a> · MuleSoft Developer","new"],
 [14,"Agentforce",14,"<a href='#ch-21'>Ch 21</a>–<a href='#ch-22'>22</a> · projects <a href='#project-g1'>g1</a>–<a href='#project-g3'>g3</a>","ok"],
 [15,"Salesforce CPQ",14,"<a href='#ch-20'>Ch 20</a> (overview) · Revenue Cloud Consultant in the <a href='#certs-next'>cert roadmap</a>","part"],
 [16,"Salesforce Security",12,"<a href='#ch-3'>Ch 3</a> · project <a href='#project-a4'>a4</a>","ok"],
 [17,"CPQ",12,"<a href='#ch-20'>Ch 20</a> (overview)","part"],
 [18,"Salesforce Security Model",12,"<a href='#ch-3'>Ch 3</a>","ok"],
 [19,"Marketing Cloud",10,"<a href='#ch-23'>Ch 23</a> · <a href='#explore'>Beyond the exams</a> (overview only)","part"],
 [20,"Salesforce APIs",10,"<a href='#ch-15'>Ch 15</a>–<a href='#ch-17'>17</a> · project <a href='#project-i2'>i2</a>","ok"],
 [21,"Salesforce Administration",10,"Part A, <a href='#ch-1'>Ch 1</a>–<a href='#ch-7'>7</a>","ok"],
 [22,"Data Cloud (Data 360)",10,"<a href='#ch-19'>Ch 19</a>","ok"],
 [23,"Salesforce Data Model",10,"<a href='#ch-2'>Ch 2</a>","ok"],
 [24,"Copado",8,"Concepts in <a href='#ch-8'>Ch 8</a> and project <a href='#project-d1'>d1</a>; tool itself in <a href='#explore'>Beyond the exams → DevOps</a>","part"],
 [25,"Lightning Components (Aura)",8,"<a href='#ch-14'>Ch 14</a> · <b>new</b> Aura vs LWC interview question","new"]
];
var CERT_PATH=[
 {track:"Your next three, in this order",ph:"dev",items:[
   {name:"Platform App Builder",when:"First, after the core three",url:"https://trailhead.salesforce.com/credentials/platformappbuilder",why:"Mostly what you'll already know after Admin and Platform Developer, so a few weeks of review. It's requested for many developer and consultant roles."},
   {name:"JavaScript Developer",when:"Second",url:"https://trailhead.salesforce.com/credentials/javascriptdeveloperi",why:"Lightning Web Components are in 66% of the sampled job ads; this proves the JavaScript underneath. Start with the Modern JavaScript card in Beyond the exams."},
   {name:"MuleSoft Developer",when:"Third, after MuleSoft weeks 31–34",url:"https://trailhead.salesforce.com/credentials/mulesoftdeveloperi",why:"MuleSoft is in 14% of the ads and few Salesforce developers hold it. Do Part G (Chapters 24–26) and projects m1–m2 first."}]},
 {track:"Senior developer path",ph:"dev",items:[
   {name:"Platform Developer II",when:"After a year or so of real projects",url:"https://trailhead.salesforce.com/credentials/platformdeveloperii",why:"The senior Apex credential: advanced Apex, testing, performance and integration. It requires the Platform Developer certification first."},
   {name:"Integration Architect",when:"Later, after real integration projects",url:"https://trailhead.salesforce.com/credentials/integrationarchitect",why:"Salesforce's integration design credential and a step on the architect path."}]},
 {track:"MuleSoft path",ph:"dev",note:"There's no separate \"MuleSoft Consultant\" certification: MuleSoft consultants usually hold MuleSoft Developer, then one of the two architect credentials. Skip MuleSoft Hyperautomation Developer: it retires on Feb 1, 2027.",items:[
   {name:"MuleSoft Developer",when:"After MuleSoft weeks 31–34",url:"https://trailhead.salesforce.com/credentials/mulesoftdeveloperi",why:"Building, testing and deploying Mule 4 apps and APIs with Anypoint Platform."},
   {name:"MuleSoft Developer II",when:"After 6–12 months of MuleSoft work",url:"https://trailhead.salesforce.com/credentials/mulesoftdeveloperii",why:"Production-grade Mule development: reliability, performance, security and DevOps."},
   {name:"MuleSoft Platform Architect",when:"Architect level",url:"https://trailhead.salesforce.com/credentials/mulesoftplatformarchitecti",why:"How an organization runs Anypoint Platform: API strategy, governance, deployment models. The closest thing to a MuleSoft consultant credential."},
   {name:"MuleSoft Integration Architect",when:"Architect level",url:"https://trailhead.salesforce.com/credentials/mulesoftintegrationarchitecti",why:"Designing integration solutions end to end: patterns, reliability, performance."}]},
 {track:"Clouds & consulting: pick by the jobs you want",ph:"clouds",items:[
   {name:"Sales Cloud Consultant",when:"Any time after Admin",url:"https://trailhead.salesforce.com/credentials/salescloudconsultant",why:"Sales Cloud is in 40% of the sampled ads."},
   {name:"Service Cloud Consultant",when:"Any time after Admin",url:"https://trailhead.salesforce.com/credentials/servicecloudconsultant",why:"Service Cloud is in 28% of the ads."},
   {name:"Experience Cloud Consultant",when:"After project x1",url:"https://trailhead.salesforce.com/credentials/experiencecloudconsultant",why:"Experience Cloud is in 26% of the ads."},
   {name:"Revenue Cloud Consultant",when:"For quote-to-cash roles",url:"https://trailhead.salesforce.com/credentials/revenuecloudconsultant",why:"CPQ appears in 12–14% of the ads; this covers the native Revenue Cloud."},
   {name:"Data 360 Consultant",when:"For AI-focused roles",url:"https://trailhead.salesforce.com/credentials/data360consultant",why:"Pairs with Agentforce Specialist: agents need well-designed data."}]}
];
