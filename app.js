"use strict";
const isEnglish = document.documentElement.lang === "en";
const tr=(es,en)=>isEnglish?en:es;
const projects={
"airmax-v1":{title:tr("Air Max — Animación","Air Max — Animation"),video:"/videos/Airmax v1.mp4",desc:tr("Estudio de animación de producto realizado siguiendo un tutorial guiado. Práctica de aprendizaje, no campaña oficial ni encargo de la marca.","Product animation study made following a guided tutorial. Learning practice, not an official campaign or brand commission.")},
"mojito":{title:"Hardrockexpert — Mojito",video:"/videos/Mojito v3.mp4",desc:tr("Pieza audiovisual y contenido publicitario para Hardrockexpert Cocktails.","Audiovisual piece and advertising content for Hardrockexpert Cocktails.")},
"vans":{title:tr("Vans — Comercial","Vans — Commercial"),video:"/videos/Vans terminado.mp4",desc:tr("Estudio guiado de edición y montaje audiovisual con estética comercial.","Guided editing and montage study with a commercial aesthetic.")},
"compromiso":{title:tr("MasHumanos — Compromiso","MasHumanos — Commitment"),video:"/videos/Compromiso comp.mp4",desc:tr("Edición y diseño visual para comunicación interna de MasHumanos.","Editing and visual design for MasHumanos internal communications.")},
"reel":{title:"Amazon — Motion",video:"/videos/amazon-video.mp4",desc:tr("Estudio guiado de motion graphics en After Effects.","Guided motion graphics study in After Effects.")},
"einstein":{title:tr("Einstein — Documental","Einstein — Documentary"),video:"/videos/Documental Einstein final.mp4",desc:tr("Estudio de edición y narrativa documental sobre Albert Einstein.","Editing and documentary storytelling study about Albert Einstein.")}
};
const $=s=>document.querySelector(s);
const pageProgress=$("#page-progress"), story=$("#story"), assembly=$("#assembly");
const storyNumber=$("#story-number"), storyCaption=$("#story-caption"), assemblyFill=$("#assembly-fill");
const stages=["IMAGEN","RITMO","COMPOSICIÓN","MOVIMIENTO"];
const staticStory=matchMedia("(prefers-reduced-motion: reduce), (max-width: 600px)");
let pending=false,targetStory=0,currentStory=0,storyTick=0;
function animateStory(){
currentStory+=(targetStory-currentStory)*.11;
if(Math.abs(targetStory-currentStory)<.001)currentStory=targetStory;
const p=currentStory;
if(assembly)assembly.style.setProperty("--p",p.toFixed(4));
if(assemblyFill)assemblyFill.style.transform="scaleX("+p.toFixed(4)+")";
const index=Math.min(stages.length-1,Math.floor(p*stages.length));
if(storyNumber)storyNumber.textContent=String(index+1).padStart(2,"0");
if(storyCaption)storyCaption.textContent=stages[index];
if(Math.abs(targetStory-currentStory)>.001)storyTick=requestAnimationFrame(animateStory);else storyTick=0;
}
function updateScroll(){
const max=document.documentElement.scrollHeight-innerHeight;
if(pageProgress)pageProgress.style.transform="scaleX("+(max>0?Math.max(0,Math.min(1,scrollY/max)):0)+")";
if(story&&assembly){
if(staticStory.matches){targetStory=1; if(!storyTick&&Math.abs(targetStory-currentStory)>.001)storyTick=requestAnimationFrame(animateStory);pending=false;return;}
const r=story.getBoundingClientRect(),distance=Math.max(1,story.offsetHeight-innerHeight);
targetStory=Math.max(0,Math.min(1,-r.top/distance));
if(!storyTick&&Math.abs(targetStory-currentStory)>.001)storyTick=requestAnimationFrame(animateStory);
}
pending=false;
}
addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(updateScroll)}},{passive:true});
addEventListener("resize",updateScroll);updateScroll();
const hero=$(".hero-art");
if(hero&&matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hero.style.setProperty("--shift-x",(x*18)+"px");hero.style.setProperty("--shift-y",(y*18)+"px");hero.style.setProperty("--back-x",(x*-24)+"px");hero.style.setProperty("--back-y",(y*-18)+"px");hero.style.setProperty("--front-x",(x*20)+"px");hero.style.setProperty("--front-y",(y*15)+"px");hero.style.setProperty("--shape-scale",String(.74+Math.abs(x)*.12));});
hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--shift-x","0");hero.style.setProperty("--shift-y","0");hero.style.setProperty("--back-x","0");hero.style.setProperty("--back-y","0");hero.style.setProperty("--front-x","0");hero.style.setProperty("--front-y","0");hero.style.setProperty("--shape-scale",".7")});
}
const dialog=$("#project-dialog"),player=$("#project-video");
document.querySelectorAll("[data-project]").forEach(button=>button.addEventListener("click",()=>{
const project=projects[button.dataset.project];if(!project)return;
$("#dialog-title").textContent=project.title;$("#dialog-description").textContent=project.desc;
player.src=project.video;dialog.showModal();player.play().catch(()=>{});
}));
function closeDialog(){player.pause();player.removeAttribute("src");player.load();dialog.close()}
$(".dialog-close").addEventListener("click",closeDialog);
dialog.addEventListener("click",e=>{if(e.target===dialog)closeDialog()});
dialog.addEventListener("close",()=>{player.pause();player.removeAttribute("src");player.load()});
const contactForm=$("#contact-form");
if(contactForm)contactForm.addEventListener("submit",event=>{
event.preventDefault();
if(!contactForm.reportValidity())return;
const data=new FormData(contactForm);
const subject=encodeURIComponent(tr("Hablemos de un proyecto — ","Let’s talk about a project — ")+data.get("nombre"));
const body=encodeURIComponent(tr("Nombre: ","Name: ")+data.get("nombre")+"\nEmail: "+data.get("email")+tr("\n\nProyecto:\n","\n\nProject:\n")+data.get("mensaje"));
$("#form-status").textContent=tr("Abriendo un borrador para que puedas revisarlo y enviarlo.","Opening an email draft for you to review and send.");
window.location.href="mailto:pablo.perezpetit@gmail.com?subject="+subject+"&body="+body;
});
(()=>{
const targets=document.querySelectorAll(".intro-title,.hero-art,.story-copy,.assembly,.section-head,.work-card,.work-note,.about-top,.about-content h2,.about-content>div,.about-bottom,.contact>.eyebrow,.contact>h2,.contact-lead,.contact-form,.whatsapp-cta");
if(!("IntersectionObserver" in window)){targets.forEach(el=>el.classList.add("is-visible"));return}
targets.forEach((el,index)=>{el.classList.add("scroll-reveal");if(el.classList.contains("work-card"))el.style.setProperty("--reveal-delay",(index%3)*110+"ms")});
const observer=new IntersectionObserver((entries,io)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");io.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -7% 0px"});
targets.forEach(el=>observer.observe(el));
})();
