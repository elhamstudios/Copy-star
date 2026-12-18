const orders = [];
const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.__toastTimer); window.__toastTimer=setTimeout(()=>el.classList.remove("show"),3200); };
function setView(view){
  const customer=view==="customer";
  $("staff-view").classList.toggle("hidden",customer);
  $("customer-view").classList.toggle("hidden",!customer);
  $("page-title").textContent=customer?"Customer portal":({overview:"Overview",orders:"Print orders",customers:"Customers",quotations:"Quotations",production:"Production"}[view]||"Overview");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  if(!customer) renderOrders(view);
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$("portal-switch").addEventListener("click",()=>setView($("customer-view").classList.contains("hidden")?"customer":"overview"));
$("new-order-btn").addEventListener("click",()=>setView("customer"));
document.querySelectorAll("[data-view]").forEach(b=>{if(!b.classList.contains("nav-item"))b.addEventListener("click",()=>setView(b.dataset.view));});
function renderOrders(view="overview"){
  const body=$("orders-body");
  let rows=orders;
  if(view==="quotations") rows=orders.filter(o=>o.status==="Quote review"||o.status==="Quotation sent");
  if(view==="production") rows=orders.filter(o=>o.status==="In production");
  if(view==="customers") rows=orders;
  if(view==="orders") rows=orders;
  $("table-heading").textContent=view==="quotations"?"Quotation requests":view==="production"?"Production queue":view==="customers"?"Customer activity":"Recent print orders";
  if(!rows.length){body.innerHTML='<tr><td colspan="6" class="empty">Nothing here yet. New customer requests will appear here.</td></tr>';return;}
  body.innerHTML=rows.slice().reverse().map(o=>'<tr><td><b>'+o.id+'</b></td><td>'+escapeHtml(o.name)+'</td><td>'+escapeHtml(o.service)+' · '+o.quantity+'</td><td><span class="status">'+o.status+'</span></td><td>'+o.date+'</td><td><button class="text-btn" onclick="advanceOrder(\''+o.id+'\')">Review</button></td></tr>').join("");
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
window.advanceOrder=(id)=>{const order=orders.find(o=>o.id===id);if(!order)return;const states=["Quote review","Quotation sent","In production","Completed"];order.status=states[(states.indexOf(order.status)+1)%states.length];renderOrders();updateMetrics();toast("Demo status updated: "+order.status+". Connect the backend to save real orders.");};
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
  toast("Request received in this demo. A live version needs database, file storage and email/WhatsApp notifications.");
});
renderOrders();updateMetrics();