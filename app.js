const orders = [];
const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.__toastTimer); window.__toastTimer=setTimeout(()=>el.classList.remove("show"),3200); };
let activeView="overview";
const rolePages={
 owner:{title:"Owner dashboard",intro:"A complete view of business performance, people and operations.",metrics:[["TOTAL ORDERS","—","Connect live order data"],["REVENUE","—","Connect finance records"],["ACTIVE STAFF","—","Manage team access"],["OPEN JOBS","—","Across all branches"]],sections:[["Business health","Monitor sales, workload, service performance and outstanding quotations."],["Approvals & decisions","Review high-value quotations, expenses, refunds and operational exceptions."],["Branch oversight","Compare branch activity, job turnaround and team capacity."]]},
 manager:{title:"Manager workspace",intro:"Coordinate the daily work and keep every job moving.",metrics:[["JOBS TO REVIEW","—","Incoming customer requests"],["QUOTES PENDING","—","Awaiting preparation or reply"],["JOBS IN PROGRESS","—","Production workload"],["HANDOVERS TODAY","—","Collection and delivery"]],sections:[["Today's priorities","Review new requests, allocate jobs and follow up on delayed work."],["Team coordination","Assign responsibilities, monitor workload and resolve blockers."],["Customer follow-ups","Keep customers updated on quotations, deadlines and collections."]]},
 employee:{title:"My workspace",intro:"Your assigned work, priorities and updates in one place.",metrics:[["MY TASKS","—","Assigned to you"],["DUE TODAY","—","Time-sensitive work"],["IN PROGRESS","—","Currently working on"],["COMPLETED","—","Finished tasks"]],sections:[["My task list","See assigned jobs, instructions, deadlines and required files."],["Updates","Receive changes to job specifications and manager instructions."],["Help & handover","Flag a problem or hand a completed job to the next team member."]]},
 production:{title:"Production floor",intro:"Track approved print jobs from preparation through quality checks.",metrics:[["READY TO START","—","Approved jobs"],["PRINTING","—","Currently running"],["FINISHING","—","Binding and finishing"],["QUALITY CHECK","—","Awaiting inspection"]],sections:[["Production queue","Prioritise jobs by promised deadline, complexity and machine availability."],["Quality control","Record checks, reprints and completion notes before handover."],["Machine availability","View equipment status and report maintenance requirements."]]}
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
 activeView=view;
 const customer=view==="customer", role=rolePages[view];
 $("staff-view").classList.toggle("hidden",customer||!!role);
 $("customer-view").classList.toggle("hidden",!customer);
 $("role-workspace").classList.toggle("hidden",!role);
 $("page-title").textContent=customer?"Customer portal":role?role.title:({overview:"Overview",orders:"Enquiries & orders",customers:"Customers",quotations:"Quotations",production:"Production",inventory:"Inventory",equipment:"Equipment",finance:"Finance",reports:"Reports",team:"Team & access"}[view]||"Overview");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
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
 const data=rolePages[role]; if(!data)return;
 $("role-workspace").innerHTML='<div class="role-welcome"><div><div class="eyebrow">ELHAM COPYSTAR OS · '+role.toUpperCase()+'</div><h2>'+data.title+'</h2><p>'+data.intro+'</p></div><span class="demo-label">WORKSPACE PREVIEW</span></div><div class="metric-grid">'+data.metrics.map(m=>'<article class="metric"><span>'+m[0]+'</span><strong>'+m[1]+'</strong><small>'+m[2]+'</small></article>').join("")+'</div><div class="role-section-grid">'+data.sections.map((s,i)=>'<article class="panel role-card"><div class="role-card-icon">'+["◈","▤","✦"][i]+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p><span class="coming-label">MODULE FRAMEWORK</span></article>').join("")+'</div><div class="panel role-notice"><b>Connected platform architecture</b><p>This is the dashboard structure and role experience. Live records, secure permissions, file storage and actions must be connected to the production backend before business use.</p></div>';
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