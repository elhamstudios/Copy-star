const orders = [];
const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.__toastTimer); window.__toastTimer=setTimeout(()=>el.classList.remove("show"),3200); };
let activeView="overview";
const modulePages={
 finance:{title:"Finance & back office",kicker:"FINANCE & CONTROL",intro:"A clear record of invoices, incoming payments, operating costs and reconciliation.",stats:[["INVOICED","—"],["RECEIVED","—"],["OUTSTANDING","—"],["EXPENSES","—"]],cards:[["Accounts receivable","Track customer invoices, due dates and outstanding balances."],["Payments & allocations","Record received payments and allocate them to the correct invoices."],["Expenses & suppliers","Review operating expenses, supplier records and approvals."],["Reconciliation","Match bank activity against recorded invoices and payments."]]},
 marketing:{title:"Marketing workspace",kicker:"CUSTOMER GROWTH",intro:"Coordinate customer communication, campaigns and service awareness across CopyStar.",stats:[["ACTIVE CAMPAIGNS","—"],["ENQUIRIES","—"],["FOLLOW-UPS","—"],["RETURNING CUSTOMERS","—"]],cards:[["Campaign calendar","Plan product, service and seasonal communication."],["Customer segments","Organise opted-in customer groups by service interest."],["Enquiry sources","Understand where customer requests originate."],["Retention & follow-up","Schedule appropriate service reminders and customer check-ins."]]},
 pipeline:{title:"Sales pipeline",kicker:"SALES & DEALS",intro:"Move every customer enquiry from first contact to an approved job.",stats:[["NEW ENQUIRIES","—"],["QUOTES IN REVIEW","—"],["AWAITING CUSTOMER","—"],["WON JOBS","—"]],cards:[["New enquiries","Review incoming requirements, assign an owner and confirm next steps."],["Quotation desk","Prepare accurate quotations and track customer decisions."],["Follow-up queue","Keep open conversations moving with clear next actions."],["Won opportunities","Convert approved quotations into scheduled work."]]},
 schedule:{title:"Team schedule",kicker:"PEOPLE & CAPACITY",intro:"Coordinate appointments, site visits, installations and production commitments.",stats:[["TODAY","—"],["SITE VISITS","—"],["INSTALLATIONS","—"],["OVERDUE TASKS","—"]],cards:[["Daily calendar","Plan meetings, site visits, deliveries and customer appointments."],["Team capacity","See assignments and workload by team or branch."],["Deadlines","Track promised dates and identify scheduling conflicts."],["Reminders","Keep important follow-ups and handovers visible."]]},
 intelligence:{title:"Business intelligence",kicker:"PERFORMANCE & INSIGHTS",intro:"Understand business performance using verified operational and financial records.",stats:[["REVENUE","—"],["QUOTE CONVERSION","—"],["JOB TURNAROUND","—"],["SERVICE LEVEL","—"]],cards:[["Performance trends","Review revenue, enquiry volume and delivery performance over time."],["Margin & cost signals","Identify cost movements and jobs that need attention."],["Operational exceptions","Surface delayed jobs, unresolved issues and missed follow-ups."],["Management brief","A concise summary based on connected, permissioned business data."]]},
 knowledge:{title:"Knowledge base",kicker:"COMPANY KNOWLEDGE",intro:"Keep approved procedures, product information and team guidance in one place.",stats:[["DOCUMENTS","—"],["PROCEDURES","—"],["PRODUCT GUIDES","—"],["RECENT UPDATES","—"]],cards:[["Standard procedures","Store approved processes for sales, service and operations."],["Product & service guides","Keep product specifications and service information accessible."],["Team onboarding","Give new employees clear role-specific guidance."],["Policies & templates","Maintain approved forms, checklists and customer templates."]]}
};

const invitations=[];
const rolePages={
 owner:{title:"Owner dashboard",intro:"Your complete view of CopyStar performance, people and branches.",metrics:[["TOTAL REQUESTS","—","All customer enquiries"],["QUOTATIONS","—","Awaiting customer decisions"],["TEAM MEMBERS","0","Invitations and access"],["ACTIVE BRANCHES","—","Branch records pending"]],sections:[["Business overview","Monitor enquiries, quotations, fulfilment and branch performance."],["Team & invitations","Invite employees into one of eight approved positions."],["Business controls","Review settings, branches, approvals and operational activity."]]},
 administrator:{title:"Administrator dashboard",intro:"Manage platform operations, records and authorised access.",metrics:[["OPEN REQUESTS","—","Across permitted branches"],["CUSTOMER RECORDS","—","Managed customer profiles"],["PENDING ACTIONS","—","Items requiring attention"],["TEAM ACCESS","—","Authorised team members"]],sections:[["Customer records","Maintain accurate customer information and service history."],["System administration","Manage operational records and approved workspace settings."],["Access coordination","Support the owner with account administration."]]},
 branchManager:{title:"Branch Manager dashboard",intro:"Coordinate branch performance, staff and customer commitments.",metrics:[["BRANCH REQUESTS","—","Requests assigned to this branch"],["QUOTES TO FOLLOW UP","—","Customer responses pending"],["JOBS IN PROGRESS","—","Current branch workload"],["DUE TODAY","—","Branch deadlines"]],sections:[["Branch operations","Oversee daily work, priorities and service delivery."],["Staff coordination","Allocate work and monitor team capacity."],["Customer follow-up","Keep customers informed about quotations and delivery dates."]]},
 productionManager:{title:"Production Manager dashboard",intro:"Plan production, allocate capacity and maintain quality.",metrics:[["READY FOR PRODUCTION","—","Approved jobs"],["IN PRODUCTION","—","Active jobs"],["QUALITY CHECKS","—","Awaiting inspection"],["PRODUCTION DELAYS","—","Require attention"]],sections:[["Production planning","Prioritise approved jobs by deadline and available capacity."],["Quality management","Track quality checks, reprints and job completion."],["Equipment coordination","Monitor machine availability and maintenance needs."]]},
 designer:{title:"Designer workspace",intro:"Manage artwork requests, design revisions and approvals.",metrics:[["NEW DESIGN BRIEFS","—","Awaiting review"],["DESIGNS IN PROGRESS","—","Assigned to you"],["CUSTOMER APPROVALS","—","Awaiting feedback"],["READY FOR PRINT","—","Approved artwork"]],sections:[["Design queue","Review briefs, dimensions, formats and customer requirements."],["Artwork workspace","Track versions, revisions and proofing notes."],["Approval handover","Submit approved artwork to production."]]},
 printingTechnician:{title:"Printing Technician workspace",intro:"Run assigned print jobs and record production progress.",metrics:[["ASSIGNED JOBS","—","Your production queue"],["READY TO PRINT","—","Approved files"],["RUNNING","—","Currently printing"],["COMPLETED TODAY","—","Finished print jobs"]],sections:[["Print queue","View job specifications, quantities and deadlines."],["Machine activity","Record machine usage, issues and maintenance flags."],["Job completion","Record output checks and hand completed jobs to finishing."]]},
 customerService:{title:"Customer Service workspace",intro:"Support customers and keep every enquiry moving.",metrics:[["NEW ENQUIRIES","—","Awaiting first response"],["FOLLOW-UPS","—","Customer updates due"],["QUOTATIONS","—","Need customer communication"],["RESOLVED","—","Requests closed"]],sections:[["Customer enquiries","Review incoming requests and capture accurate requirements."],["Communication","Track follow-ups and customer updates."],["Service resolution","Escalate issues and record resolutions."]]},
 cashier:{title:"Cashier workspace",intro:"Handle authorised payment records and customer transactions.",metrics:[["PAYMENTS TO VERIFY","—","Awaiting confirmation"],["RECEIPTS TODAY","—","Recorded transactions"],["REFUNDS TO REVIEW","—","Authorised review only"],["CASH-UP STATUS","—","Daily reconciliation"]],sections:[["Payment records","Record and verify payments against approved orders."],["Receipts","Issue receipts and maintain transaction references."],["Daily reconciliation","Prepare cash-up records for authorised review."]]},
 deliveryPersonnel:{title:"Delivery Personnel workspace",intro:"Manage assigned deliveries, collections and proof of handover.",metrics:[["ASSIGNED DELIVERIES","—","Your route queue"],["PICKUPS","—","Ready for collection"],["OUT FOR DELIVERY","—","Currently assigned"],["HANDED OVER","—","Completed handovers"]],sections:[["My delivery queue","View assigned jobs, destinations and agreed delivery windows."],["Collection & handover","Record collection and customer handover confirmation."],["Delivery updates","Report delays or delivery issues to the branch team."]]}
};
let customerWordTimer=null;
const customerWords=["Made simple.","Made seamless.","Built around you.","Made professional."];
let customerWordIndex=0;
function startCustomerMotion(){
 const word=document.querySelector(".rotating-word");
 if(!word)return;
 if(customerWordTimer)clearInterval(customerWordTimer);
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 customerWordTimer=setInterval(()=>{
   word.classList.add("word-out");
   setTimeout(()=>{
     customerWordIndex=(customerWordIndex+1)%customerWords.length;
     word.textContent=customerWords[customerWordIndex];
     word.classList.remove("word-out");
   },280);
 },3000);
}
function setView(view){
 if(view==="team")view="owner";
 activeView=view;
 const customer=view==="customer", role=rolePages[view], module=modulePages[view];
 $("staff-view").classList.toggle("hidden",customer||!!role||!!module);
 $("customer-view").classList.toggle("hidden",!customer);
 $ ("role-workspace").classList.toggle("hidden",!role);
 $("module-workspace").classList.toggle("hidden",!module);
 $("page-title").textContent=customer?"Customer portal":role?role.title:({overview:"Overview",orders:"Enquiries & orders",customers:"Customers",quotations:"Quotations",production:"Production",inventory:"Inventory",equipment:"Equipment",finance:"Finance",reports:"Reports",team:"Team & access",pipeline:"Sales pipeline",marketing:"Marketing",schedule:"Schedule",intelligence:"Intelligence",knowledge:"Knowledge base"}[view]||"Overview");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===(view==="owner"?"team":view)));
 if(role) renderRole(view);
 if(module) renderModule(view);
 if(customer){
   $("customer-view").classList.remove("customer-view-enter");
   void $("customer-view").offsetWidth;
   $("customer-view").classList.add("customer-view-enter");
   startCustomerMotion();
 }else if(customerWordTimer){clearInterval(customerWordTimer);customerWordTimer=null;}
 if(!customer&&!role&&!module) renderOrders(view);
}
const moduleStoreKey="copystar_os_modules_v1";
function readModuleStore(){
 try{return JSON.parse(localStorage.getItem(moduleStoreKey)||'{"tasks":[],"campaigns":[],"transactions":[],"documents":[]}')}
 catch{return {tasks:[],campaigns:[],transactions:[],documents:[]}}
}
const moduleStore=readModuleStore();
let scheduleMonth=new Date();
function saveModuleStore(){try{localStorage.setItem(moduleStoreKey,JSON.stringify(moduleStore))}catch(e){toast("Browser storage is unavailable; changes may not persist.")}}
function moduleShell(key,body){
 const d=modulePages[key];
 $("module-workspace").innerHTML='<div class="module-welcome"><div><div class="eyebrow">'+d.kicker+'</div><h2>'+d.title+'</h2><p>'+d.intro+'</p></div><span class="sample-note">INTERACTIVE DEMO · LOCAL DATA</span></div>'+body+'<div class="module-note"><b>Demo data boundary</b><p>Changes in these workspaces are saved only in this browser. They are not shared with CopyStar staff and are not connected to a production database, email, accounting system or calendar.</p></div>';
}
function safeResourceUrl(value){try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)?u.href:""}catch{return ""}}
function moduleStat(label,value,detail){return '<article class="module-stat"><span>'+label+'</span><strong>'+value+'</strong><small>'+detail+'</small></article>'}
function renderModule(key){
 if(!modulePages[key])return;
 if(key==="pipeline"){
  const groups=[["New enquiry",["Request submitted","Under review"]],["Quotation",["Quotation prepared","Awaiting approval","Awaiting customer"]],["Approved",["Approved","Artwork preparation"]],["In progress",["Production","Quality checking","Ready for collection","Out for delivery"]],["Completed",["Completed"]]];
  const cards=groups.map(([name,stages])=>'<section class="pipeline-column"><div class="pipeline-column-head"><b>'+name+'</b><span>'+orders.filter(o=>stages.includes(demoStage(o))).length+'</span></div>'+orders.filter(o=>stages.includes(demoStage(o))).map(o=>'<article class="pipeline-card"><div class="pipeline-card-top"><b>'+demoSafe(o.id)+'</b><span>'+demoSafe(o.branch||"Branch pending")+'</span></div><h4>'+demoSafe(o.name)+'</h4><p>'+demoSafe(o.product||o.service)+'</p><div class="pipeline-card-foot"><span>'+demoMoney(o.quote)+'</span><select aria-label="Move '+demoSafe(o.id)+' to stage" onchange="movePipelineOrder(\''+o.id+'\',this.value)">'+DEMO_STAGES.map(st=>'<option '+(demoStage(o)===st?'selected':'')+'>'+st+'</option>').join("")+'</select></div></article>').join("")+'</section>').join("");
  moduleShell(key,'<div class="module-stats">'+moduleStat("TOTAL OPPORTUNITIES",orders.length,"Sample order records")+moduleStat("NEEDS REVIEW",orders.filter(o=>["Request submitted","Under review"].includes(demoStage(o))).length,"New enquiries")+moduleStat("AWAITING APPROVAL",orders.filter(o=>demoStage(o)==="Awaiting approval").length,"Customer decision")+moduleStat("COMPLETED",orders.filter(o=>demoStage(o)==="Completed").length,"Closed jobs")+'</div><div class="pipeline-board">'+cards+'</div>');
  return;
 }
 if(key==="schedule"){
  const sorted=moduleStore.tasks.slice().sort((a,b)=>a.date.localeCompare(b.date));
  const monthStart=new Date(scheduleMonth.getFullYear(),scheduleMonth.getMonth(),1);
  const monthDays=new Date(scheduleMonth.getFullYear(),scheduleMonth.getMonth()+1,0).getDate();
  const offset=monthStart.getDay();
  const monthLabel=monthStart.toLocaleDateString("en-ZA",{month:"long",year:"numeric"});
  const calendarCells=Array.from({length:offset},()=>'<div class="calendar-cell calendar-blank"></div>').concat(Array.from({length:monthDays},(_,i)=>{const day=i+1;const keyDate=scheduleMonth.getFullYear()+"-"+String(scheduleMonth.getMonth()+1).padStart(2,"0")+"-"+String(day).padStart(2,"0");const dayTasks=moduleStore.tasks.filter(t=>t.date===keyDate);return '<div class="calendar-cell"><b>'+day+'</b>'+dayTasks.slice(0,2).map(t=>'<small>'+demoSafe(t.title)+'</small>').join("")+(dayTasks.length>2?'<em>+'+(dayTasks.length-2)+' more</em>':'')+'</div>'})).join("");
  const calendarHtml='<section class="panel calendar-panel"><div class="calendar-head"><div><h3>'+monthLabel+'</h3><p>Monthly team schedule · select a date in the form to add a commitment.</p></div><div><button class="text-btn" onclick="changeScheduleMonth(-1)">←</button><button class="text-btn" onclick="changeScheduleMonth(1)">→</button></div></div><div class="calendar-grid">'+["SUN","MON","TUE","WED","THU","FRI","SAT"].map(d=>'<div class="calendar-weekday">'+d+'</div>').join("")+calendarCells+'</div></section>';
  moduleShell(key,'<section class="panel module-form-panel"><div class="panel-heading"><div><h3>Add a team commitment</h3><p>Record a site visit, delivery, meeting or production deadline.</p></div></div><form id="task-form" class="module-form"><label>Task<input name="title" required placeholder="e.g. Install multifunction printer"></label><label>Assigned to<input name="assignee" placeholder="Team member"></label><label>Type<select name="type"><option>Meeting</option><option>Site visit</option><option>Installation</option><option>Delivery</option><option>Production deadline</option><option>Follow-up</option></select></label><label>Date<input name="date" type="date" required></label><button class="primary-btn">＋ Add to schedule</button></form></section>'+calendarHtml+'<div class="schedule-list"><div class="panel-heading"><div><h3>Upcoming commitments</h3><p>Sorted by scheduled date.</p></div><span class="demo-label">'+sorted.length+' ITEMS</span></div>'+(sorted.length?sorted.map((t,i)=>'<article class="schedule-item"><div class="schedule-date"><b>'+new Date(t.date+"T12:00:00").toLocaleDateString("en-ZA",{day:"2-digit"})+'</b><small>'+new Date(t.date+"T12:00:00").toLocaleDateString("en-ZA",{month:"short"})+'</small></div><div class="schedule-info"><b>'+demoSafe(t.title)+'</b><small>'+demoSafe(t.type)+' · '+demoSafe(t.assignee||"Unassigned")+'</small></div><span class="schedule-full-date">'+t.date+'</span><button class="text-btn" onclick="deleteModuleItem(\'tasks\','+moduleStore.tasks.findIndex(x=>x.id===t.id)+')">Remove</button></article>').join(""):'<div class="module-empty">No commitments yet. Add the first item above.</div>')+'</div>');
  $("task-form").addEventListener("submit",e=>{e.preventDefault();moduleStore.tasks.push({...Object.fromEntries(new FormData(e.currentTarget)),id:Date.now()});saveModuleStore();renderModule("schedule");toast("Commitment added to this browser's demo schedule.")});
  return;
 }
 if(key==="finance"){
  const income=moduleStore.transactions.filter(t=>t.kind==="Income").reduce((n,t)=>n+Number(t.amount),0);
  const expense=moduleStore.transactions.filter(t=>t.kind==="Expense").reduce((n,t)=>n+Number(t.amount),0);
  const outstanding=orders.filter(o=>!o.paid).reduce((n,o)=>n+Number(o.quote||0),0);
  const rows=moduleStore.transactions.slice().reverse().map((t,i)=>'<tr><td>'+demoSafe(t.date)+'</td><td>'+demoSafe(t.description)+'</td><td>'+demoSafe(t.kind)+'</td><td>'+demoMoney(t.amount)+'</td><td><button class="text-btn" onclick="deleteModuleItem(\'transactions\','+(moduleStore.transactions.length-1-i)+')">Remove</button></td></tr>').join("");
  moduleShell(key,'<div class="module-stats">'+moduleStat("RECORDED INCOME",demoMoney(income),"Browser demo entries")+moduleStat("RECORDED EXPENSES",demoMoney(expense),"Browser demo entries")+moduleStat("NET RECORDED",demoMoney(income-expense),"Income less expenses")+moduleStat("SAMPLE QUOTES UNPAID",demoMoney(outstanding),"From sample orders")+'</div><section class="panel module-form-panel"><div class="panel-heading"><div><h3>Record a transaction</h3><p>Enter a demo income or expense entry.</p></div></div><form id="finance-form" class="module-form"><label>Description<input name="description" required placeholder="e.g. Paper stock purchase"></label><label>Type<select name="kind"><option>Income</option><option>Expense</option></select></label><label>Amount (R)<input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label><label>Date<input name="date" type="date" required></label><button class="primary-btn">＋ Save entry</button></form></section>'+demoTable("Transaction register",["DATE","DESCRIPTION","TYPE","AMOUNT","ACTION"],moduleStore.transactions.length?moduleStore.transactions.slice().reverse().map((t,i)=>[demoSafe(t.date),demoSafe(t.description),demoSafe(t.kind),demoMoney(t.amount),'<button class="text-btn" onclick="deleteModuleItem(\'transactions\','+(moduleStore.transactions.length-1-i)+')">Remove</button>']):[]) );
  $("finance-form").addEventListener("submit",e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));moduleStore.transactions.push({...v,amount:Number(v.amount),id:Date.now()});saveModuleStore();renderModule("finance");toast("Transaction recorded in this browser.")});
  return;
 }
 if(key==="marketing"){
  const campaigns=moduleStore.campaigns;
  moduleShell(key,'<div class="module-stats">'+moduleStat("CAMPAIGNS",campaigns.length,"Created in this browser")+moduleStat("ACTIVE",campaigns.filter(c=>c.status==="Active").length,"Campaign status")+moduleStat("PLANNED",campaigns.filter(c=>c.status==="Planned").length,"Not yet active")+moduleStat("COMPLETED",campaigns.filter(c=>c.status==="Completed").length,"Campaign status")+'</div><section class="panel module-form-panel"><div class="panel-heading"><div><h3>Campaign planner</h3><p>Create a campaign record and set its current status.</p></div></div><form id="campaign-form" class="module-form"><label>Campaign name<input name="name" required placeholder="e.g. Business print solutions"></label><label>Audience<input name="audience" placeholder="e.g. Small businesses"></label><label>Channel<select name="channel"><option>Email</option><option>Social media</option><option>In-store</option><option>Website</option><option>Direct outreach</option></select></label><label>Start date<input name="date" type="date" required></label><label>Status<select name="status"><option>Planned</option><option>Active</option><option>Completed</option></select></label><button class="primary-btn">＋ Create campaign</button></form></section>'+demoTable("Campaign register",["CAMPAIGN","AUDIENCE","CHANNEL","START","STATUS","ACTION"],campaigns.length?campaigns.map((c,i)=>[demoSafe(c.name),demoSafe(c.audience||"Not set"),demoSafe(c.channel),demoSafe(c.date),'<select onchange="updateCampaign('+i+',this.value)">'+["Planned","Active","Completed"].map(x=>'<option '+(c.status===x?'selected':'')+'>'+x+'</option>').join("")+'</select>','<button class="text-btn" onclick="deleteModuleItem(\'campaigns\','+i+')">Remove</button>']):[]) );
  $("campaign-form").addEventListener("submit",e=>{e.preventDefault();moduleStore.campaigns.push({...Object.fromEntries(new FormData(e.currentTarget)),id:Date.now()});saveModuleStore();renderModule("marketing");toast("Campaign added to the demo planner.")});
  return;
 }
 if(key==="knowledge"){
  const docs=moduleStore.documents;
  moduleShell(key,'<section class="panel module-form-panel"><div class="panel-heading"><div><h3>Add a knowledge resource</h3><p>Save a procedure, product guide, policy or team reference.</p></div></div><form id="knowledge-form" class="module-form"><label>Document title<input name="title" required placeholder="e.g. Customer quotation procedure"></label><label>Category<select name="category"><option>Standard procedure</option><option>Product guide</option><option>Onboarding</option><option>Policy</option><option>Template</option></select></label><label>Resource link<input name="url" type="url" placeholder="https://..."></label><label class="module-wide">Summary<textarea name="summary" rows="2" placeholder="What should the team know?"></textarea></label><button class="primary-btn">＋ Add resource</button></form></section><div class="knowledge-grid">'+(docs.length?docs.map((d,i)=>'<article class="knowledge-card"><span>'+demoSafe(d.category)+'</span><h3>'+demoSafe(d.title)+'</h3><p>'+demoSafe(d.summary||"No summary added.")+'</p>'+(safeResourceUrl(d.url)?'<a href="'+demoSafe(safeResourceUrl(d.url))+'" target="_blank" rel="noopener">Open resource ↗</a>':'<small>No external link</small>')+'<button class="text-btn" onclick="deleteModuleItem(\'documents\','+i+')">Remove</button></article>').join(""):'<div class="module-empty">Your library is empty. Add the first resource above.</div>')+'</div>');
  $("knowledge-form").addEventListener("submit",e=>{e.preventDefault();moduleStore.documents.push({...Object.fromEntries(new FormData(e.currentTarget)),id:Date.now()});saveModuleStore();renderModule("knowledge");toast("Knowledge resource saved in this browser.")});
  return;
 }
 if(key==="intelligence"){
  const total=orders.length,paid=orders.filter(o=>o.paid).reduce((n,o)=>n+Number(o.quote||0),0),completed=orders.filter(o=>demoStage(o)==="Completed").length;
  const stageCounts=DEMO_STAGES.slice(0,9).map(st=>({st,n:orders.filter(o=>demoStage(o)===st).length}));
  const max=Math.max(1,...stageCounts.map(x=>x.n));
  moduleShell(key,'<div class="module-stats">'+moduleStat("SAMPLE ORDERS",total,"Loaded demonstration records")+moduleStat("PAID VALUE",demoMoney(paid),"Based on sample paid flags")+moduleStat("COMPLETED JOBS",completed,"Current sample statuses")+moduleStat("COMPLETION RATE",total?Math.round(completed/total*100)+"%":"0%","Completed ÷ sample orders")+'</div><section class="panel insight-panel"><div class="panel-heading"><div><h3>Order-stage distribution</h3><p>Live calculation from the demonstration orders currently loaded in this browser.</p></div></div><div class="insight-bars">'+stageCounts.map(x=>'<div class="insight-row"><span>'+demoSafe(x.st)+'</span><div><i style="width:'+(x.n/max*100)+'%"></i></div><b>'+x.n+'</b></div>').join("")+'</div></section><div class="module-note"><b>What this means</b><p>These are calculations from the sample order records in this prototype, not the actual CopyStar business performance. Connect verified company data before using these insights for decisions.</p></div>');
  return;
 }
}
window.changeScheduleMonth=delta=>{scheduleMonth=new Date(scheduleMonth.getFullYear(),scheduleMonth.getMonth()+delta,1);renderModule("schedule")};
window.movePipelineOrder=(id,status)=>{const o=orders.find(x=>x.id===id);if(!o)return;o.status=status;demoLog(id+" moved to "+status);renderModule("pipeline");updateMetrics();toast("Demo pipeline updated.")};
window.deleteModuleItem=(key,index)=>{if(!moduleStore[key]||!moduleStore[key][index])return;moduleStore[key].splice(index,1);saveModuleStore();renderModule(activeView);toast("Demo record removed.")};
window.updateCampaign=(index,status)=>{if(!moduleStore.campaigns[index])return;moduleStore.campaigns[index].status=status;saveModuleStore();renderModule("marketing");toast("Campaign status updated.")};

function renderRole(role){
 const data=rolePages[role];if(!data)return;
 const isOwner=role==="owner";
 $("role-workspace").innerHTML='<div class="role-welcome"><div><div class="eyebrow">COPYSTAR OS · '+role.toUpperCase()+'</div><h2>'+data.title+'</h2><p>'+data.intro+'</p></div><span class="demo-label">DASHBOARD PREVIEW</span></div><div class="metric-grid">'+data.metrics.map(m=>'<article class="metric"><span>'+m[0]+'</span><strong>'+m[1]+'</strong><small>'+m[2]+'</small></article>').join("")+'</div><div class="role-section-grid">'+data.sections.map((s,i)=>'<article class="panel role-card"><div class="role-card-icon">'+["◈","▤","✦"][i]+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p><span class="coming-label">WORKSPACE MODULE</span></article>').join("")+'</div>'+(isOwner?'<section class="panel invite-panel"><div class="panel-heading"><div><h3>Team & employee invitations</h3><p>Invite employees into one of the eight approved CopyStar positions.</p></div><span class="invite-count" id="invite-count">0 invitations</span></div><form id="invite-form" class="invite-form"><label>Employee email<input name="email" type="email" required placeholder="employee@example.com"></label><label>Position<select name="position" required><option value="">Choose a position</option><option>Administrator</option><option>Branch Manager</option><option>Production Manager</option><option>Designer</option><option>Printing Technician</option><option>Customer Service</option><option>Cashier</option><option>Delivery Personnel</option></select></label><label>Branch<input name="branch" placeholder="e.g. Florida Park"></label><button class="primary-btn" type="submit">＋ Prepare invitation</button></form><p class="invite-note">Demo only: invitations are held in this browser. Email delivery, account creation and secure role enforcement require the production backend.</p><div class="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>POSITION</th><th>BRANCH</th><th>STATUS</th></tr></thead><tbody id="invites-body"><tr><td colspan="4" class="empty">No invitations prepared yet.</td></tr></tbody></table></div></section>':'')+'<div class="panel role-notice"><b>'+(isOwner?'Owner-controlled access':'Role-specific workspace')+'</b><p>'+(isOwner?'Only the owner invites employees and assigns one of the eight fixed positions. Employee self-registration is not part of this workflow.':'This workspace is designed around the responsibilities of this position. Live records and server-enforced permissions must be connected before operational use.')+'</p></div>';
 if(isOwner){renderInvitations();$("invite-form").addEventListener("submit",prepareInvitation);}
}
function prepareInvitation(e){
 e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget).entries());const email=d.email.trim().toLowerCase();
 if(invitations.some(x=>x.email===email)){toast("An invitation for this email is already listed.");return;}
 invitations.push({email,position:d.position,branch:d.branch.trim()||"Not assigned"});
 e.currentTarget.reset();renderInvitations();toast("Demo invitation prepared. No email has been sent.");
}
function renderInvitations(){
 const body=$("invites-body");if(!body)return;
 $("invite-count").textContent=invitations.length+" invitation"+(invitations.length===1?"":"s");
 body.innerHTML=invitations.length?invitations.map(x=>'<tr><td><b>'+escapeHtml(x.email)+'</b></td><td>'+escapeHtml(x.position)+'</td><td>'+escapeHtml(x.branch)+'</td><td><span class="status">Prepared · demo</span></td></tr>').join(""):'<tr><td colspan="4" class="empty">No invitations prepared yet.</td></tr>';
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$("portal-switch").addEventListener("click",()=>setView(activeView==="customer"?"overview":"customer"));
$("new-order-btn").addEventListener("click",()=>setView("customer"));
document.querySelectorAll("[data-view]").forEach(b=>{if(!b.classList.contains("nav-item"))b.addEventListener("click",()=>setView(b.dataset.view));});
$("role-preview").addEventListener("change",e=>setView(e.target.value));
function renderOrders(view="overview"){
 const body=$("orders-body"); let rows=orders;
 if(view==="quotations") rows=orders.filter(o=>o.status==="Quote review"||o.status==="Quotation sent");
 if(view==="production") rows=orders.filter(o=>o.status==="In production");
 $("table-heading").textContent=view==="quotations"?"Quotation requests":view==="production"?"Production queue":view==="customers"?"Customer activity":"Recent print orders";
 if(!rows.length){body.innerHTML='<tr><td colspan="6" class="empty">Nothing here yet. New customer requests will appear here.</td></tr>';return;}
 body.innerHTML=rows.slice().reverse().map(o=>'<tr><td><b>'+o.id+'</b></td><td>'+escapeHtml(o.name)+'</td><td>'+escapeHtml(o.service)+' · '+escapeHtml(o.product||o.quantity||o.location||'Details pending')+'</td><td><span class="status">'+o.status+'</span></td><td>'+o.date+'</td><td><button class="text-btn" onclick="advanceOrder(\''+o.id+'\')">Review</button></td></tr>').join("");
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
window.advanceOrder=(id)=>{const order=orders.find(o=>o.id===id);if(!order)return;const states=["Quote review","Quotation sent","In production","Completed"];order.status=states[(states.indexOf(order.status)+1)%states.length];renderOrders(activeView);updateMetrics();toast("Demo status updated: "+order.status+". This change is not saved to a live database.");};
function updateMetrics(){
 $("order-count").textContent=orders.length;
 $("metric-open").textContent=orders.filter(o=>o.status!=="Completed").length;
 $("metric-quotes").textContent=orders.filter(o=>o.status==="Quote review"||o.status==="Quotation sent").length;
 $("metric-production").textContent=orders.filter(o=>o.status==="In production").length;
 $("metric-completed").textContent=orders.filter(o=>o.status==="Completed").length;
}
$("order-form").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const order={...data,id:"CS-"+String(Date.now()).slice(-6),status:"Quote review",date:new Date().toLocaleDateString("en-ZA",{day:"2-digit",month:"short",year:"numeric"})};
 orders.push(order);e.currentTarget.reset();updateMetrics();renderOrders();setView("overview");
 toast("Demo enquiry received. Connect secure database, uploads and notifications before live business use.");
});
renderOrders();updateMetrics();
/* Expanded interactive demo layer — sample data only; no live services are connected. */
const DEMO_STAGES=["Request submitted","Under review","Quotation prepared","Awaiting approval","Approved","Artwork preparation","Production","Quality checking","Ready for collection","Out for delivery","Completed"];
const DEMO_BRANCHES=["Florida Park","Randburg"];
const DEMO_POSITIONS=["Administrator","Branch Manager","Production Manager","Designer","Printing Technician","Customer Service","Cashier","Delivery Personnel"];
[
{id:"CS-1041",name:"Thandi Mokoena",email:"thandi@example.com",phone:"082 000 1001",company:"Mokoena Office",service:"Printing & document services",product:"500 business cards",quantity:500,location:"Florida Park",notes:"Double-sided, matte finish",branch:"Florida Park",status:"In production",quote:1250,paid:true,date:"19 Dec 2026"},
{id:"CS-1042",name:"Tede Projects",email:"accounts@tede.example",phone:"011 000 2002",company:"Tede Projects",service:"Visual solutions",product:"3 vinyl banners",quantity:3,location:"Florida Park",notes:"Outdoor finish",branch:"Florida Park",status:"Awaiting customer",quote:1110,paid:false,date:"18 Dec 2026"},
{id:"CS-1043",name:"Sipho Dlamini",email:"sipho@example.com",phone:"083 000 3003",company:"Dlamini Trading",service:"Printing & document services",product:"200 A3 colour prints",quantity:200,location:"Randburg",notes:"Full colour",branch:"Randburg",status:"Ready for collection",quote:800,paid:true,date:"18 Dec 2026"},
{id:"CS-1044",name:"Hook & Glow",email:"hello@hookglow.example",phone:"084 000 4004",company:"Hook & Glow",service:"Branding & signage",product:"1000 flyers",quantity:1000,location:"Florida Park",notes:"A5, full colour",branch:"Florida Park",status:"Under review",quote:0,paid:false,date:"17 Dec 2026"},
{id:"CS-1045",name:"Nomsa Khumalo",email:"nomsa@example.com",phone:"082 000 5005",company:"Personal",service:"Printer service & maintenance",product:"Printer service call-out",quantity:1,location:"Randburg",notes:"Printer inspection",branch:"Randburg",status:"Out for delivery",quote:650,paid:true,date:"16 Dec 2026"},
{id:"CS-1046",name:"Demo Customer",email:"demo@example.com",phone:"",company:"",service:"Printing & document services",product:"50 spiral bindings",quantity:50,location:"Florida Park",notes:"A4 documents",branch:"Florida Park",status:"Quotation prepared",quote:2250,paid:false,date:"16 Dec 2026"}
].forEach(o=>orders.push(o));
let demoActivity=["Sample workspace loaded","CS-1041 moved to Production","CS-1042 approved by customer"];
const demoMoney=n=>"R"+Number(n||0).toLocaleString("en-ZA",{minimumFractionDigits:2,maximumFractionDigits:2});
function demoLog(s){demoActivity.unshift(new Date().toLocaleTimeString("en-ZA",{hour:"2-digit",minute:"2-digit"})+" · "+s);demoActivity=demoActivity.slice(0,12)}
function demoStage(o){return typeof o.status==="number"?DEMO_STAGES[o.status]:o.status}
function demoIndex(o){return Math.max(0,DEMO_STAGES.indexOf(demoStage(o)))}
function demoSafe(s){return escapeHtml(String(s??""))}
function demoTable(title,heads,rows){return '<section class="panel module-table"><div class="panel-heading"><div><h3>'+title+'</h3><p>Illustrative workspace records · sample data only.</p></div></div><div class="table-wrap"><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join("")+'</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join("")+'</tr>').join(""):'<tr><td class="empty" colspan="'+heads.length+'">No records available.</td></tr>')+'</tbody></table></div></section>'}
function demoOrderRows(list){return list.map(o=>'<tr><td><b>'+demoSafe(o.id)+'</b><br>'+demoSafe(o.product)+'</td><td>'+demoSafe(o.name)+'</td><td>'+demoSafe(o.branch||"Florida Park")+'</td><td>'+(o.quote?demoMoney(o.quote):"Pending")+'</td><td>'+(o.paid?"Paid":"Unpaid")+'</td><td><span class="status">'+demoStage(o)+'</span><div class="stage-track">'+DEMO_STAGES.map((s,i)=>'<i class="'+(i<=demoIndex(o)?"done":"")+'"></i>').join("")+'</div></td><td><button class="text-btn" onclick="advanceOrder(\''+o.id+'\')">Next stage</button></td></tr>').join("")}
function demoOwnerPanel(){
const paid=orders.filter(o=>o.paid).reduce((a,o)=>a+(+o.quote||0),0),due=orders.filter(o=>!o.paid&&o.quote>0).reduce((a,o)=>a+(+o.quote||0),0);
return '<div class="metric-grid"><article class="metric"><span>TOTAL ORDERS</span><strong>'+orders.length+'</strong><small>Across sample branches</small></article><article class="metric"><span>PAID REVENUE</span><strong>'+demoMoney(paid)+'</strong><small>Sample recorded payments</small></article><article class="metric"><span>OUTSTANDING</span><strong>'+demoMoney(due)+'</strong><small>Quoted and unpaid</small></article><article class="metric"><span>ACTIVE JOBS</span><strong>'+orders.filter(o=>demoIndex(o)<10).length+'</strong><small>Not completed</small></article></div><div class="role-section-grid"><article class="panel role-card"><h3>Branch performance</h3>'+DEMO_BRANCHES.map(b=>'<p>'+b+' · '+orders.filter(o=>o.branch===b).length+' sample jobs</p>').join("")+'</article><article class="panel role-card"><h3>Business controls</h3><p>Monitor enquiries, quotations, production, team access and financial summaries.</p><button class="text-btn" onclick="setView(\'finance\')">Open finance →</button></article><article class="panel role-card"><h3>Recent activity</h3>'+demoActivity.slice(0,4).map(x=>'<p>'+demoSafe(x)+'</p>').join("")+'</article></div><section class="panel invite-panel"><div class="panel-heading"><div><h3>Invite an employee</h3><p>Only the owner invites employees into one of the eight fixed positions.</p></div><span class="demo-label">'+invitations.length+' INVITATIONS</span></div><form id="invite-form" class="invite-form"><label>Employee email<input name="email" type="email" required placeholder="employee@example.com"></label><label>Position<select name="position" required><option value="">Choose a position</option>'+DEMO_POSITIONS.map(p=>'<option>'+p+'</option>').join("")+'</select></label><label>Branch<select name="branch"><option>Florida Park</option><option>Randburg</option></select></label><button class="primary-btn" type="submit">＋ Prepare invitation</button></form><p class="invite-note">Demo only: this prepares a local invitation record. No email, secure invitation token or employee account is created.</p>'+demoTable("Invitation register",["EMPLOYEE","POSITION","BRANCH","STATUS","ACTION"],invitations.map((v,i)=>[demoSafe(v.email),demoSafe(v.position),demoSafe(v.branch||"Unassigned"),demoSafe(v.status||"Pending · demo"),'<button class="text-btn" onclick="revokeDemoInvite('+i+')">Revoke</button>']))+'</section>'
}
window.revokeDemoInvite=i=>{if(invitations[i]){invitations[i].status="Revoked";demoLog("Invitation revoked · "+invitations[i].email);renderRole("owner");toast("Demo invitation revoked.")}};
window.advanceOrder=id=>{const o=orders.find(x=>x.id===id);if(!o)return;const n=demoIndex(o);o.status=DEMO_STAGES[Math.min(10,n+1)];demoLog(o.id+" moved to "+o.status);renderOrders(activeView);if(["orders","quotations","production"].includes(activeView))renderModule(activeView);if(rolePages[activeView])renderRole(activeView);toast("Demo job moved to "+o.status+".")};
renderRole=function(role){
const titles={owner:["Owner dashboard","Company-wide oversight of customers, branches, people and performance."],administrator:["Administrator dashboard","Maintain records and coordinate authorised operations."],branchManager:["Branch Manager dashboard","Coordinate branch workload, staff and customer commitments."],productionManager:["Production Manager dashboard","Plan production capacity, quality checks and machine availability."],designer:["Designer workspace","Manage artwork briefs, revisions, proofs and approvals."],printingTechnician:["Printing Technician workspace","Manage assigned print jobs, machines and output quality."],customerService:["Customer Service workspace","Handle enquiries, quotations, follow-ups and customer updates."],cashier:["Cashier workspace","Manage payment verification, receipts and daily reconciliation."],deliveryPersonnel:["Delivery Personnel workspace","Coordinate dispatch, collections and customer handovers."]};
const [title,intro]=titles[role]||titles.owner;
const all=orders,paid=all.filter(o=>o.paid).reduce((a,o)=>a+(+o.quote||0),0),due=all.filter(o=>!o.paid&&o.quote>0).reduce((a,o)=>a+(+o.quote||0),0);
const scope=all.filter(o=>role==="branchManager"?o.branch==="Florida Park":role==="productionManager"?demoIndex(o)>=4&&demoIndex(o)<=7:role==="designer"?[4,5].includes(demoIndex(o)):role==="printingTechnician"?[6,7].includes(demoIndex(o)):role==="customerService"?demoIndex(o)<=3:role==="cashier"?demoIndex(o)>=4:role==="deliveryPersonnel"?[8,9].includes(demoIndex(o)):true);
const counts={
owner:[["TOTAL ORDERS",all.length,"All sample branches"],["PAID REVENUE",demoMoney(paid),"Sample payments"],["OUTSTANDING",demoMoney(due),"Quoted and unpaid"],["ACTIVE JOBS",all.filter(o=>demoIndex(o)<10).length,"Not completed"]],
administrator:[["OPEN RECORDS",all.length,"All demo records"],["CUSTOMERS",new Set(all.map(o=>o.email)).size,"Unique contacts"],["NEW REQUESTS",all.filter(o=>demoIndex(o)===0).length,"Awaiting review"],["INVITATIONS",invitations.length,"Local demo records"]],
branchManager:[["BRANCH ORDERS",scope.length,"Florida Park"],["NEEDS REVIEW",scope.filter(o=>demoIndex(o)<=1).length,"Enquiries"],["IN PRODUCTION",scope.filter(o=>demoIndex(o)>=5&&demoIndex(o)<=7).length,"Active jobs"],["DELIVERY",scope.filter(o=>demoIndex(o)>=8&&demoIndex(o)<=9).length,"Dispatch"]],
productionManager:[["WORK QUEUE",scope.length,"Production stages"],["ARTWORK",all.filter(o=>demoIndex(o)===5).length,"Design handover"],["PRINTING",all.filter(o=>demoIndex(o)===6).length,"Active print runs"],["QUALITY CHECK",all.filter(o=>demoIndex(o)===7).length,"Awaiting QC"]],
designer:[["NEW BRIEFS",all.filter(o=>demoIndex(o)===4).length,"Approved jobs"],["IN DESIGN",all.filter(o=>demoIndex(o)===5).length,"Artwork preparation"],["CUSTOMER APPROVALS",0,"Proof feedback"],["READY FOR PRINT",all.filter(o=>demoIndex(o)>=6).length,"Production handover"]],
printingTechnician:[["ASSIGNED JOBS",scope.length,"Your demo queue"],["PRINTING",all.filter(o=>demoIndex(o)===6).length,"Active runs"],["QC PENDING",all.filter(o=>demoIndex(o)===7).length,"Awaiting checks"],["MACHINE ALERTS",1,"Sample maintenance flag"]],
customerService:[["NEW ENQUIRIES",all.filter(o=>demoIndex(o)===0).length,"Awaiting review"],["UNDER REVIEW",all.filter(o=>demoIndex(o)===1).length,"Needs quotation"],["AWAITING CUSTOMER",all.filter(o=>demoIndex(o)===3).length,"Quote decision"],["COMPLETED",all.filter(o=>demoIndex(o)===10).length,"Closed jobs"]],
cashier:[["PAID TOTAL",demoMoney(paid),"Sample recorded"],["OUTSTANDING",demoMoney(due),"Quoted and unpaid"],["UNPAID JOBS",all.filter(o=>!o.paid).length,"Payment follow-up"],["CASH-UP","Open","Demo reconciliation"]],
deliveryPersonnel:[["READY TO DISPATCH",all.filter(o=>demoIndex(o)===8).length,"Awaiting dispatch"],["OUT FOR DELIVERY",all.filter(o=>demoIndex(o)===9).length,"In transit"],["COMPLETED",all.filter(o=>demoIndex(o)===10).length,"Handed over"],["COLLECTIONS",all.filter(o=>demoIndex(o)===8).length,"Ready for collection"]]};
const k=counts[role]||counts.owner;
const metricHtml=k.map(x=>'<article class="metric"><span>'+x[0]+'</span><strong>'+x[1]+'</strong><small>'+x[2]+'</small></article>').join("");
let titleTable=role==="owner"?"Company-wide order register":role==="administrator"?"Customer and access records":role==="branchManager"?"Florida Park branch queue":role==="productionManager"?"Production planning":role==="designer"?"Artwork queue":role==="printingTechnician"?"Print queue":role==="customerService"?"Customer enquiry desk":role==="cashier"?"Payment verification": "Dispatch and handover queue";
const heads=["JOB","CUSTOMER","BRANCH","QUOTE","PAYMENT","STAGE","ACTION"];
const rows=scope.map(o=>[demoSafe(o.id)+"<br>"+demoSafe(o.product),demoSafe(o.name),demoSafe(o.branch),o.quote?demoMoney(o.quote):"Pending",o.paid?"Paid":"Unpaid",'<span class="status">'+demoStage(o)+'</span><div class="stage-track">'+DEMO_STAGES.map((s,i)=>'<i class="'+(i<=demoIndex(o)?"done":"")+'"></i>').join("")+'</div>','<button class="text-btn" onclick="advanceOrder(\''+o.id+'\')">Next stage</button>']);
let extra=role==="owner"?demoOwnerPanel():demoTable(titleTable,heads,rows);
if(role==="printingTechnician")extra+='<div class="panel role-notice"><b>Equipment alert · sample</b><p>Ricoh Pro C5300 has a preventive-maintenance flag. Live service tickets are not connected.</p></div>';
if(role==="cashier")extra+='<div class="panel role-notice"><b>Daily cash-up</b><p>Payment records shown here are sample figures. No real payment processor is connected.</p></div>';
$("role-workspace").innerHTML='<div class="role-welcome"><div><div class="eyebrow">COPYSTAR OS · '+role.toUpperCase()+'</div><h2>'+title+'</h2><p>'+intro+'</p></div><span class="demo-label">DEMO WORKSPACE</span></div><div class="metric-grid">'+metricHtml+'</div>'+extra+'<div class="panel role-notice"><b>Demo access notice</b><p>Role previews demonstrate intended responsibilities. Production login and server-enforced role and branch permissions still need a secure backend.</p></div>';
if(role==="owner"){$("invite-form").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries()),email=d.email.trim().toLowerCase();if(invitations.some(x=>x.email===email&&x.status!=="Revoked")){toast("An active demo invitation already exists.");return}invitations.unshift({email,position:d.position,branch:d.branch,status:"Pending · demo"});demoLog("Invitation prepared · "+email);renderRole("owner");toast("Demo invitation prepared. No email sent.")})}
};
renderModule=function(view){
let title="",heads=[],rows=[];
if(["orders","quotations","production"].includes(view)){
let list=view==="quotations"?orders.filter(o=>[1,2,3].includes(demoIndex(o))):view==="production"?orders.filter(o=>demoIndex(o)>=4&&demoIndex(o)<=9):orders;
title=view==="orders"?"Enquiries & orders":view==="quotations"?"Quotation desk":"Production workflow";
heads=["JOB","CUSTOMER","BRANCH","QUOTE","PAYMENT","STAGE","ACTION"];
$("module-content").innerHTML=demoTable(title,heads,list.map(o=>[demoSafe(o.id)+"<br>"+demoSafe(o.product),demoSafe(o.name),demoSafe(o.branch),o.quote?demoMoney(o.quote):"Pending",o.paid?"Paid":"Unpaid",'<span class="status">'+demoStage(o)+'</span><div class="stage-track">'+DEMO_STAGES.map((s,i)=>'<i class="'+(i<=demoIndex(o)?"done":"")+'"></i>').join("")+'</div>','<button class="text-btn" onclick="advanceOrder(\''+o.id+'\')">Next stage</button>']));return}
if(view==="customers"){title="Customer relationship management";heads=["CUSTOMER","EMAIL","COMPANY","ORDERS","LATEST JOB"];rows=[...new Set(orders.map(o=>o.email))].map(email=>{const o=orders.find(x=>x.email===email);return [demoSafe(o.name),demoSafe(email),demoSafe(o.company||"—"),orders.filter(x=>x.email===email).length,o.id]})}
if(view==="inventory"){title="Inventory & stock control";heads=["ITEM","CATEGORY","BRANCH","ON HAND","REORDER LEVEL","STATUS"];rows=[["A3 paper","Paper","Florida Park","18 reams","10 reams","In stock"],["A4 paper","Paper","Randburg","7 reams","12 reams","Reorder"],["Black toner","Consumables","Florida Park","4 units","3 units","In stock"],["Colour toner set","Consumables","Randburg","2 sets","3 sets","Reorder"],["Vinyl rolls","Signage","Florida Park","6 rolls","2 rolls","In stock"],["Binding coils","Finishing","Randburg","35 packs","10 packs","In stock"]]}
if(view==="equipment"){title="Equipment & maintenance";heads=["EQUIPMENT","MODEL","BRANCH","STATUS","NEXT ACTION"];rows=[["Multifunction printer","Konica Minolta C300i","Florida Park","Operational","Routine service"],["Production printer","Ricoh Pro C5300","Florida Park","Maintenance flag","Technician inspection"],["Wide-format printer","HP Latex","Randburg","Operational","Monitor consumables"],["Binding machine","Renz Combi","Randburg","Operational","Routine inspection"]]}
if(view==="finance"){const paid=orders.filter(o=>o.paid).reduce((a,o)=>a+(+o.quote||0),0),due=orders.filter(o=>!o.paid&&o.quote>0).reduce((a,o)=>a+(+o.quote||0),0);title="Finance overview";heads=["INDICATOR","DEMO VALUE","NOTES"];rows=[["Recorded payments",demoMoney(paid),"Sample payment records"],["Outstanding quotations",demoMoney(due),"Quoted and unpaid"],["Operating expenses","R8,450.00","Illustrative sample only"],["Staff payments","R12,000.00","Illustrative sample only"],["Illustrative balance",demoMoney(paid-20450),"Not an accounting balance"]]}
if(view==="reports"){title="Reports & business intelligence";heads=["REPORT","COVERAGE","STATUS"];rows=[["Sales & revenue","Paid orders by branch","Preview"],["Order pipeline","Eleven workflow stages","Preview"],["Branch performance","Florida Park and Randburg","Preview"],["Production performance","Artwork, printing and QC","Preview"],["Customer activity","Enquiries and order history","Preview"],["Staff activity","Role-based activity log","Preview"]]}
$("module-content").innerHTML=demoTable(title,heads,rows)+(view==="inventory"||view==="equipment"?'<div class="panel role-notice"><b>Operational module preview</b><p>Stock adjustments, supplier orders, equipment service tickets and technician assignments require connected database workflows.</p></div>':"");
};
setView=function(view){
if(view==="team")view="owner";if(view==="manager")view="branchManager";
activeView=view;const customer=view==="customer",role=!!rolePages[view],module=["orders","customers","quotations","production","inventory","equipment","finance","reports"].includes(view);
$("staff-view").classList.toggle("hidden",customer||role);
$("customer-view").classList.toggle("hidden",!customer);
$("role-workspace").classList.toggle("hidden",!role);
$("detail-panel").classList.toggle("hidden",customer||role||module);
$("module-content").classList.toggle("hidden",!module);
$("content-grid").classList.toggle("hidden",customer||role||module);
$("page-title").textContent=customer?"Customer portal":role?rolePages[view].title:({overview:"Overview",orders:"Enquiries & orders",customers:"Customers",quotations:"Quotation desk",production:"Production",inventory:"Inventory",equipment:"Equipment",finance:"Finance",reports:"Reports"}[view]||"Overview");
document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===(view==="owner"?"team":view)));
if(role)renderRole(view);else if(module)renderModule(view);else if(view==="overview"){renderOrders("overview");updateMetrics()}
if(customer){startCustomerMotion();renderCustomerTracking()}
};
function renderCustomerTracking(){let el=$("customer-tracking");if(!el){el=document.createElement("section");el.id="customer-tracking";el.className="panel";$("customer-view").appendChild(el)}el.innerHTML='<div class="panel-heading"><div><h3>Track a customer order</h3><p>Sample orders show how the eleven-stage tracker will look.</p></div><span class="demo-label">SAMPLE DATA</span></div>'+orders.slice(0,4).map(o=>'<div class="customer-order"><div class="order-line"><b>'+demoSafe(o.id)+' · '+demoSafe(o.product)+'</b><span class="status">'+demoStage(o)+'</span></div><div class="stage-track">'+DEMO_STAGES.map((s,i)=>'<i class="'+(i<=demoIndex(o)?"done":"")+'"></i>').join("")+'</div><small>'+demoSafe(o.branch)+' · '+(o.quote?demoMoney(o.quote):"Quotation pending")+'</small></div>').join("")}

/* Repaint seeded records after the demo layer is installed. */
updateMetrics=function(){
 $("order-count").textContent=orders.length;
 $("metric-open").textContent=orders.filter(o=>demoIndex(o)<10).length;
 $("metric-quotes").textContent=orders.filter(o=>[2,3].includes(demoIndex(o))).length;
 $("metric-production").textContent=orders.filter(o=>[5,6,7].includes(demoIndex(o))).length;
 $("metric-completed").textContent=orders.filter(o=>demoIndex(o)===10).length;
};
renderOrders("overview");
updateMetrics();
setView("overview");

/* Additional assistant and finance demo screens. */
const previousSetView=setView;
setView=function(view){
 if(view==="team")view="owner";
 if(view==="manager")view="branchManager";
 if(view==="assistant"){
   activeView="assistant";
   $("staff-view").classList.remove("hidden");$("role-workspace").classList.add("hidden");$("detail-panel").classList.add("hidden");$("content-grid").classList.add("hidden");$("module-content").classList.remove("hidden");$("customer-view").classList.add("hidden");
   $("page-title").textContent="AI assistant";
   document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view==="assistant"));
   $("module-content").innerHTML='<div class="panel-heading"><div><h3>CopyStar AI operations assistant</h3><p>Concept interface for authorised staff support.</p></div><span class="demo-label">PREVIEW</span></div><div class="assistant-intro"><b>What would you like help with?</b><p>Explore operational questions using sample workspace context.</p><div class="assistant-prompts"><button class="text-btn" onclick="assistantDemo(\'Summarise today’s order pipeline\')">Summarise the order pipeline</button><button class="text-btn" onclick="assistantDemo(\'Which jobs are waiting for action?\')">Show jobs needing attention</button><button class="text-btn" onclick="assistantDemo(\'Summarise branch performance\')">Summarise branch performance</button></div><div id="assistant-answer" class="assistant-answer">The AI assistant interface is a demonstration. It is not connected to an AI model or live business records.</div><form id="assistant-form" class="assistant-form" onsubmit="event.preventDefault();assistantDemo(this.question.value);this.reset()"><input name="question" placeholder="Ask an operational question…" required><button class="primary-btn" type="submit">Ask</button></form></div>';
   return;
 }
 previousSetView(view);
};
window.assistantDemo=function(q){
 const answer=$("assistant-answer");if(!answer)return;
 const open=orders.filter(o=>demoIndex(o)<10).length,unpaid=orders.filter(o=>!o.paid).length;
 answer.textContent="Demo response to “"+q+"”: There are "+orders.length+" sample orders, "+open+" not yet completed and "+unpaid+" marked unpaid. This response uses only the demonstration records and is not generated by a connected AI service.";
};
