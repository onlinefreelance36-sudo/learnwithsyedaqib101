var CONTACT_EMAIL="learnwithsyedaqib@gmail.com";
var WA_NUMBER="";/* WhatsApp number with country code, digits only, e.g. 447123456789 */
function waLink(t){return "https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(t)}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink("Assalamu alaikum, I would like to book a free trial lesson.")});
var y=document.getElementById("y");if(y)y.textContent=new Date().getFullYear();
(function(){var r=document.documentElement,b=document.getElementById("tg");
function cur(){return r.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}
function paint(){var d=cur()==="dark";b.textContent=d?"\u2600":"\u263E";b.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode")}
b.addEventListener("click",function(){var n=cur()==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem("theme",n)}catch(e){}paint()});paint()})();
document.querySelectorAll("form").forEach(function(f){
function text(){var b=f.dataset.kind+"\n";f.querySelectorAll("label").forEach(function(l){var i=l.querySelector("input,select,textarea");b+=l.firstChild.textContent.trim()+": "+i.value+"\n"});return b}
f.addEventListener("submit",function(e){e.preventDefault();var n=f.querySelector(".note");
location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(f.dataset.kind)+"&body="+encodeURIComponent(text());n.textContent="Opening your email app\u2026"});
var w=f.querySelector("[data-wasend]");if(w)w.addEventListener("click",function(){if(f.reportValidity())window.open(waLink(text()),"_blank")})});
