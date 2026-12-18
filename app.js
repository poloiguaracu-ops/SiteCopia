const pages=[...document.querySelectorAll(".page")];
const navButtons=[...document.querySelectorAll("[data-page]")];
function showPage(name){
  pages.forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
navButtons.forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.page)));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
const todayElement=document.getElementById("today");
if(todayElement) todayElement.textContent=new Intl.DateTimeFormat("pt-BR",{dateStyle:"medium"}).format(new Date());
document.getElementById("fillDemo").addEventListener("click",()=>{document.getElementById("diplomaCode").value="GABRIEL-DEMO-2026";document.getElementById("diplomaCode").focus();});
let queryCount=0;
const form=document.getElementById("diplomaForm");
form.addEventListener("submit",event=>{
  event.preventDefault();
  const code=document.getElementById("diplomaCode").value.trim();
  const message=document.getElementById("formMessage");
  const result=document.getElementById("diplomaResult");
  if(code.toUpperCase()==="GABRIEL-DEMO-2026"){
    result.classList.remove("hidden");
    message.textContent="Registro demonstrativo encontrado.";
    queryCount++;
    document.getElementById("queryCount").textContent=String(queryCount);
    document.getElementById("historyList").textContent="Consulta demonstrativa: GABRIEL-DEMO-2026 — Gabriel (fictício).";
  }else{
    result.classList.add("hidden");
    message.textContent="Código não encontrado neste conjunto de dados demonstrativos.";
  }
});
