const orders = [];
const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.__toastTimer); window.__toastTimer=setTimeout(()=>el.classList.remove("show"),3200); };
let activeView="overview";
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
 const customer=view==="customer", role=rolePages[view];
 $("staff-view").classList.toggle("hidden",customer||!!role);
 $("customer-view").classList.toggle("hidden",!customer);
 $("role-workspace").classList.toggle("hidden",!role);
 $("page-title").textContent=customer?"Customer portal":role?role.title:({overview:"Overview",orders:"Enquiries & orders",customers:"Customers",quotations:"Quotations",production:"Production",inventory:"Inventory",equipment:"Equipment",finance:"Finance",reports:"Reports",team:"Team & access"}[view]||"Overview");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===(view==="owner"?"team":view)));
 if(role) renderRole(view);
 if(customer){
   $("customer-view").classList.remove("customer-view-enter");
   void $("customer-view").offsetWidth;
   $("customer-view").classList.add("customer-view-enter");
   startCustomerMotion();
 }else if(customerWordTimer){clearInterval(customerWordTimer);customerWordTimer=null;}
 if(!customer&&!role) renderOrders(view);
}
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