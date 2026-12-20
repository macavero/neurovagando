'use strict';
const C = window.NEUROVAGANDO;
const q = s => document.querySelector(s);
const local = v => typeof v === 'string' ? v : v?.[lang] ?? v?.es ?? '';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
let route = 'inicio';
const tr = {
  es: { home:"Inicio", blog:"Blog", gallery:"Galería", services:"Servicios", resources:"Recursos", about:"Sobre mí", videos:"Videos", contact:"Contacto",
    tagline:"Neurociencia para mentes curiosas", hero1:"La ciencia detrás",hero2:"de lo que somos.", heroCopy:"Un espacio para explorar la neurociencia, entender cómo funciona nuestro cuerpo y compartir ciencia de una manera visual, cercana y curiosa.",
    readBlog:"Explorar el blog", viewGallery:"Ver ilustraciones", heroCaption:"De una señal al movimiento", heroLink:"Ver ilustración", science:"Neurociencia", illustrations:"Ilustración científica", learning:"Aprendizaje",
    latest:"Desde el blog",latestCopy:"Historias y explicaciones para mirar el mundo con ojos científicos.",allArticles:"Todos los artículos",readArticle:"Leer artículo",draft:"Borrador",
    visual:"Ciencia en imágenes",visualCopy:"Ideas complejas, explicadas de forma visual.",allGallery:"Explorar galería",viewImage:"Ver ilustración",servicesCopy:"Aprendizaje personalizado, comunicación científica y orientación para mentes curiosas.",allServices:"Ver servicios",
    readBack:"Volver al blog",draftNotice:"Esta es una entrada en preparación. El texto y las ilustraciones pueden cambiar.",imageNote:"Ilustración conceptual y simplificada.",languageNote:"Las etiquetas de las ilustraciones científicas están en inglés.",
    contactTitle:"Hablemos de ciencia",contactCopy:"¿Tienes una pregunta, una propuesta de colaboración o una idea que te gustaría convertir en una ilustración?",contactChannel:"Canales de contacto",contactSub:"Puedes escribirme por cualquiera de estos canales.",contactPending:"Próximamente compartiré más opciones de contacto.",serviceContact:"Consultar servicio",contactService:"Para consultar disponibilidad o una comisión, contáctame directamente.",external:"Visitar recurso",resourcesCopy:"Una selección inicial de recursos abiertos para explorar neurociencia, biología y datos científicos.",blogCopy:"Reflexiones, explicaciones e historias sobre el cerebro, las células y la ciencia que nos rodea.",galleryPageCopy:"Una colección de diagramas e ilustraciones para aprender y comunicar ciencia, desde una neurona hasta los canales iónicos.",
    aboutCopy:"Soy Camila Vergara, bióloga y apasionada por la neurociencia, la ilustración científica y la enseñanza. Me fascina entender cómo funcionan las células y cómo pequeños procesos moleculares hacen posible lo que sentimos, pensamos y hacemos.",
    aboutCopy2:"Neurovagando nace de esa curiosidad: quiero crear un espacio donde podamos aprender neurociencia sin importar de dónde vengamos, con explicaciones accesibles, ilustraciones y recursos para seguir explorando.",
    interests:"Mis áreas de interés",interestList:["Neurociencia y biofísica de membranas","Electrofisiología e histología","Ciencia de datos aplicada a la biología","Divulgación e ilustración científica"],
    videosCopy:"Neurociencia en movimiento. Un espacio para aprender con explicaciones visuales, ilustraciones y conversaciones sobre ciencia.",videoComing:"El canal apenas está comenzando.",videoComingCopy:"Pronto llegarán nuevos videos. Mientras tanto, puedes visitar el canal y explorar el blog.",youtube:"Ver canal de YouTube",soon:"Próximamente",skip:"Saltar al contenido",menu:"Menú",navigation:"Navegación principal",contactInstagram:"Escríbeme por Instagram",contactLinkedin:"Conecta conmigo en LinkedIn",contactEmail:"Enviar correo",contactCalendar:"Agendar una reunión",contactWhatsApp:"Escríbeme por WhatsApp",close:"Cerrar",footer:"Neurociencia, ilustración y curiosidad.",rights:"Contenido de Neurovagando. Ilustraciones de divulgación.",contactDirect:"Contactar",blogList:"Artículos",notFound:"No encontramos esta página.",goHome:"Volver al inicio" },
  en: { home:"Home", blog:"Blog", gallery:"Gallery", services:"Services", resources:"Resources", about:"About", videos:"Videos", contact:"Contact",
    tagline:"Neuroscience for curious minds",hero1:"The science behind",hero2:"who we are.",heroCopy:"A space to explore neuroscience, understand how our bodies work, and share science in a visual, approachable and curious way.",
    readBlog:"Explore the blog",viewGallery:"View illustrations",heroCaption:"From a signal to movement",heroLink:"View illustration",science:"Neuroscience",illustrations:"Scientific illustration",learning:"Learning",
    latest:"From the blog",latestCopy:"Stories and explanations for looking at the world through a scientific lens.",allArticles:"All articles",readArticle:"Read article",draft:"Draft",
    visual:"Science in pictures",visualCopy:"Complex ideas explained visually.",allGallery:"Explore gallery",viewImage:"View illustration",servicesCopy:"Personalized learning, science communication and guidance for curious minds.",allServices:"View services",
    readBack:"Back to the blog",draftNotice:"This article is in progress. Text and illustrations may change.",imageNote:"Simplified conceptual illustration.",languageNote:"Scientific figure labels are in English.",
    contactTitle:"Let's talk science",contactCopy:"Have a question, a collaboration idea, or a concept you would like to turn into an illustration?",contactChannel:"Get in touch",contactSub:"You can reach me through any of these channels.",contactPending:"More contact options will be available soon.",serviceContact:"Ask about this service",contactService:"For availability and illustration commissions, contact me directly.",external:"Visit resource",resourcesCopy:"A starter collection of open resources for exploring neuroscience, biology and scientific data.",blogCopy:"Reflections, explanations and stories about the brain, cells and the science all around us.",galleryPageCopy:"A collection of diagrams and illustrations for learning and communicating science, from neurons to ion channels.",
    aboutCopy:"I'm Camila Vergara, a biologist passionate about neuroscience, scientific illustration and teaching. I'm fascinated by how cells work and how tiny molecular processes make what we feel, think and do possible.",
    aboutCopy2:"Neurovagando grew from that curiosity: I want to create a space where anyone can learn neuroscience, with approachable explanations, illustrations, and resources to keep exploring.",
    interests:"My areas of interest",interestList:["Neuroscience and membrane biophysics","Electrophysiology and histology","Data science in biology","Science communication and illustration"],
    videosCopy:"Neuroscience in motion. A place to learn with visual explanations, illustrations and conversations about science.",videoComing:"The channel is just getting started.",videoComingCopy:"New videos are coming soon. In the meantime, visit the channel and explore the blog.",youtube:"Visit YouTube channel",soon:"Coming soon",skip:"Skip to content",menu:"Menu",navigation:"Main navigation",contactInstagram:"Message me on Instagram",contactLinkedin:"Connect with me on LinkedIn",contactEmail:"Send an email",contactCalendar:"Schedule a meeting",contactWhatsApp:"Message me on WhatsApp",close:"Close",footer:"Neuroscience, illustration, and curiosity.",rights:"Neurovagando content. Educational illustrations.",contactDirect:"Contact",blogList:"Articles",notFound:"We couldn't find this page.",goHome:"Back to home" }
};
let t=tr[lang];
const nav = [["inicio","home"],["blog","blog"],["galeria","gallery"],["servicios","services"],["recursos","resources"],["videos","videos"],["sobre-mi","about"],["contacto","contact"]];
const ext = (url,label,cls="button secondary") => {
  if (!url) return "";
  return '<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
};
const safeMail = email => email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "mailto:"+email : "";
const contactUrl = k => k==="email" ? safeMail(C.contact[k]) : C.contact[k];
const link = (id,label,cls="text-link") => '<a class="'+cls+'" href="#'+esc(id)+'">'+esc(label)+'</a>';
const brand=()=>'<a class="brand" href="#inicio"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>neuro<span class="brand-accent">vagando</span></span></a>';
const title=(name,description="")=>'<div class="page-top"><h1>'+esc(name)+'</h1>'+(description?'<p>'+esc(description)+'</p>':'')+'</div>';
const sectionHead=(head,description,action,id)=>'<div class="section-head"><div><h2>'+esc(head)+'</h2>'+(description?'<p>'+esc(description)+'</p>':'')+'</div>'+(action?link(id,action):'')+'</div>';
const serviceCard=s=>'<article class="service"><span class="symbol '+esc(s.tone)+'" aria-hidden="true">'+esc(s.symbol)+'</span><h3>'+esc(local(s.title))+'</h3><p>'+esc(local(s.description))+'</p>'+link('contacto/'+s.id,local(s.action))+'</article>';
const galleryCard=g=>'<button class="gallery-item" type="button" data-gallery="'+esc(g.id)+'"><span class="gallery-img"><img src="'+esc(g.image)+'" alt="'+esc(local(g.alt))+'" loading="lazy"></span><span class="gallery-copy"><small>'+esc(local(g.topic))+'</small><h3>'+esc(local(g.title))+'</h3><p>'+esc(local(g.description))+'</p><span class="view">'+esc(t.viewImage)+'</span></span></button>';
const articleCard=p=>'<article class="feature"><a class="feature-image" href="#blog/'+esc(p.id)+'" aria-label="'+esc(local(p.title))+'"><img src="'+esc(p.image)+'" alt="'+esc(local(p.alt))+'"></a><div class="feature-copy"><div class="meta">'+esc(local(p.category))+(p.draft?' <span class="draft">'+esc(t.draft)+'</span>':'')+'</div><h3><a href="#blog/'+esc(p.id)+'">'+esc(local(p.title))+'</a></h3><p>'+esc(local(p.summary))+'</p>'+link('blog/'+p.id,t.readArticle)+'</div></article>';
function home(){
 const first=C.posts[0],communication=C.gallery.find(g=>g.id==="lung-flowers")||C.gallery[0];
 return '<div class="wrap"><section class="hero"><div><div class="hero-kicker">'+esc(t.tagline)+'</div><h1>'+esc(t.hero1)+'<br><em>'+esc(t.hero2)+'</em></h1><p class="hero-copy">'+esc(t.heroCopy)+'</p><div class="actions">'+link("blog",t.readBlog,"button")+link("galeria",t.viewGallery,"button secondary")+'</div></div><div class="hero-visual"><div class="hero-image"><img src="'+esc(communication.image)+'" alt="'+esc(local(communication.alt))+'" style="aspect-ratio:4/3;object-fit:cover;object-position:center"></div><div class="hero-figcaption"><span>'+esc(local(communication.title)+(communication.id==='lung-flowers'?(lang==='es'?' · Por encargo':' · Commissioned work'):''))+'</span><a href="#galeria" data-gallery="'+esc(communication.id)+'">'+esc(t.heroLink)+'</a></div></div></section></div><div class="stripe"><div class="wrap"><span>'+esc(t.science)+'</span><span>'+esc(t.illustrations)+'</span><span>'+esc(t.learning)+'</span></div></div><div class="wrap"><section class="section">'+sectionHead(t.latest,t.latestCopy,t.allArticles,"blog")+(first?articleCard(first):'')+'</section><section class="section">'+sectionHead(t.visual,t.visualCopy,t.allGallery,"galeria")+'<div class="cards-2">'+C.gallery.slice(0,2).map(galleryCard).join('')+'</div></section><section class="section">'+sectionHead(t.services,t.servicesCopy,t.allServices,"servicios")+'<div class="services-grid">'+C.services.map(serviceCard).join('')+'</div></section><section class="section">'+newsletter()+'</section></div>';
}
function newsletter(){const es=lang==='es';const url='';return '<div class="video-panel" style="max-width:none;background:var(--mint)"><h2>'+esc(es?'Newsletter de Neurovagando':'Neurovagando Newsletter')+'</h2><p>'+esc(es?'Recibe nuevos artículos, ilustraciones científicas y recursos de neurociencia en tu correo.':'Get new articles, scientific illustrations and neuroscience resources in your inbox.')+'</p>'+(url?ext(url,es?'Suscribirme gratis':'Subscribe for free','button'):'<p style="margin-bottom:0;font-weight:650;color:var(--teal)">'+esc(es?'Suscripciones próximamente.':'Subscriptions coming soon.')+'</p>')+'</div>'}
function blog(){return '<div class="wrap">'+title(t.blog,t.blogCopy)+'<section class="page-body">'+C.posts.map(articleCard).join('')+'<div style="margin-top:32px">'+newsletter()+'</div></section></div>'}
function simpleMarkdown(raw, figure) {
 const format=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
 return String(raw).trim().split(/\n\s*\n/).map(part=>{
  const marker=part.trim().match(/^\[\[figure:([\w-]+)\]\]$/);
  if(marker&&figure)return figure(marker[1]);
  return part.startsWith("## ")?'<h2>'+format(part.slice(3).trim())+'</h2>':'<p>'+format(part.trim())+'</p>';
 }).join('');
}
function post(id){
 const p=C.posts.find(x=>x.id===id); if(!p)return notFound();
 const imgs=(p.illustrations||[]).map(id=>C.gallery.find(g=>g.id===id)).filter(Boolean);
 const figure=g=>g?'<figure><a href="#galeria" data-gallery="'+esc(g.id)+'" aria-label="'+esc(local(g.title))+'"><img src="'+esc(g.image)+'" alt="'+esc(local(g.alt))+'" loading="lazy"></a><figcaption>'+esc(local(g.description))+'</figcaption></figure>':'';
 const raw=local(p.body);
 const fragments=simpleMarkdown(raw,id=>figure(imgs.find(g=>g.id===id)));
 const sections=fragments.split(/(?=<h2>)/);
 const body=raw.includes("[[figure:")?fragments:sections.map((s,i)=>s+(i>0&&imgs[i-1]?figure(imgs[i-1]):'')).join('');
 const refs=(p.references||[]).length?'<h2>'+esc(lang==='es'?'¿Quieres aprender más?':'Want to learn more?')+'</h2><ul>'+p.references.map(r=>'<li>'+ext(r.url,local(r.title),'text-link')+'<p>'+esc(local(r.description))+'</p></li>').join('')+'</ul>':'';
 return '<div class="wrap"><article class="article">'+link('blog',t.readBack,'text-link back')+'<div class="meta">'+esc(local(p.category))+(p.draft?' <span class="draft">'+esc(t.draft)+'</span>':'')+'</div><h1>'+esc(local(p.title))+'</h1><p class="summary">'+esc(local(p.summary))+'</p>'+(p.draft?'<p class="note">'+esc(t.draftNotice)+'</p>':'')+'<div class="article-body">'+body+refs+'</div></article></div>';
}
function gallery(){return '<div class="wrap">'+title(t.gallery,t.galleryPageCopy)+'<section class="page-body"><div class="cards-2">'+C.gallery.map(galleryCard).join('')+'</div>'+(lang==='es'?'<p class="note">'+esc(t.languageNote)+'</p>':'')+'</section></div>'}
function services(){return '<div class="wrap">'+title(t.services,t.servicesCopy)+'<section class="page-body"><div class="cards-2">'+C.services.map(serviceCard).join('')+'</div><div class="note">'+esc(t.contactService)+'</div></section></div>'}
function resources(){return '<div class="wrap">'+title(t.resources,t.resourcesCopy)+'<section class="page-body">'+C.resources.map(r=>'<article class="resource"><div><small>'+esc(local(r.type))+'</small><h3>'+esc(r.title)+'</h3><p>'+esc(local(r.description))+'</p></div>'+ext(r.url,t.external,"text-link")+'</article>').join('')+'</section></div>'}
function videos(){return '<div class="wrap">'+title(t.videos,t.videosCopy)+'<section class="page-body"><div class="video-panel"><h2>'+esc(t.videoComing)+'</h2><p>'+esc(t.videoComingCopy)+'</p>'+(C.contact.youtube?ext(C.contact.youtube,t.youtube,"button"):link("blog",t.readBlog,"button"))+'</div></section></div>'}
function about(){return '<div class="wrap">'+title(t.about)+'<section class="page-body about-layout"><div class="about-copy"><h2 style="margin-bottom:24px">Camila Vergara</h2><p>'+esc(t.aboutCopy)+'</p><p>'+esc(t.aboutCopy2)+'</p><div class="actions">'+ext(C.contact.linkedin,t.contactLinkedin,"button secondary")+link("contacto",t.contactDirect,"button")+'</div><aside class="about-aside" style="margin-top:28px"><h3>'+esc(t.interests)+'</h3><ul>'+t.interestList.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul></aside></div><div style="width:100%;max-width:430px;justify-self:center"><img src="assets/camila-vergara.jpeg" width="1152" height="1536" alt="'+esc(lang==='es'?'Camila Vergara en el laboratorio de electrofisiología':'Camila Vergara in the electrophysiology laboratory')+'" style="width:100%;height:auto;aspect-ratio:12/13;object-fit:cover;object-position:center bottom;border:1px solid var(--line);border-radius:var(--radius)" decoding="async"></div></section></div>'}
const channels={instagram:"contactInstagram",linkedin:"contactLinkedin",email:"contactEmail",calendly:"contactCalendar",whatsapp:"contactWhatsApp"};
function contact(id){
 const s=C.services.find(x=>x.id===id);
 const keys=[...(s?s.channels:[]),"email","instagram","linkedin","calendly","whatsapp"].filter((k,i,a)=>a.indexOf(k)===i);
 const links=keys.filter(k=>contactUrl(k)).map(k=>ext(contactUrl(k),k==="email"?C.contact.email:t[channels[k]],"button secondary")).join('');
 return '<div class="wrap">'+title(s?local(s.title):t.contactTitle,s?local(s.description):t.contactCopy)+'<section class="page-body"><div class="contact-panel"><div><h3>'+esc(t.contactChannel)+'</h3><p>'+esc(t.contactSub)+'</p>'+(s?'<p class="pending">'+esc(t.contactService)+'</p>':'')+'</div><div class="contact-links">'+(links||'<p>'+esc(t.contactPending)+'</p>')+'</div></div></section></div>';
}
function notFound(){return '<div class="wrap">'+title(t.notFound)+'<div class="page-body">'+link('inicio',t.goHome,'button')+'</div></div>'}
function render(scroll=true){
 t=tr[lang];
 const raw=location.hash.replace(/^#/,"");
 const [page,id]=raw&&raw!=="main"?raw.split("/"):["inicio"];
 route=page;
 document.documentElement.lang=lang;
 document.title='Neurovagando — '+(page==="inicio"?t.tagline:page==="blog"&&id?local(C.posts.find(p=>p.id===id)?.title):t[nav.find(n=>n[0]===page)?.[1]]||t.tagline);
 q("#skip").textContent=t.skip;
 q("#menu-toggle .sr-only").textContent=t.menu;
 q("#navigation").setAttribute("aria-label",t.navigation);
 q(".language").setAttribute("aria-label",lang==="es"?"Idioma":"Language");
 q("#navigation").innerHTML=nav.map(([path,key])=>'<a href="#'+path+'" '+(page===path?'aria-current="page"':'')+'>'+esc(t[key])+'</a>').join('');
 document.querySelectorAll("[data-language]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===lang)));
 const pages={inicio:home,blog:()=>id?post(id):blog(),galeria:gallery,servicios:services,recursos:resources,videos:videos,"sobre-mi":about,contacto:()=>contact(id)};
 q("#main").innerHTML=(pages[page]||notFound)();
 q("#footer").innerHTML='<div class="footer"><div class="wrap"><div class="footer-inner"><div>'+brand()+'<p>'+esc(t.footer)+'</p></div><div class="footer-links">'+[...nav.filter(n=>['blog','galeria','servicios','recursos','contacto'].includes(n[0])).map(([path,key])=>link(path,t[key],"")),C.contact.instagram?ext(C.contact.instagram,"Instagram",""):"",C.contact.youtube?ext(C.contact.youtube,"YouTube",""):"",C.contact.linkedin?ext(C.contact.linkedin,"LinkedIn",""):""].join('')+'</div></div><div class="copyright"><span>© '+new Date().getFullYear()+' Neurovagando</span><span>'+esc(t.rights)+'</span></div></div></div>';
 closeMenu();
 if(scroll)window.scrollTo({top:0,behavior:"instant"});
}
function closeMenu(){q("#navigation").classList.remove("open");q("#menu-toggle").setAttribute("aria-expanded","false")}
function showImage(id){
 const g=C.gallery.find(g=>g.id===id);if(!g)return;
 q("#light-image").src=g.image;q("#light-image").alt=local(g.alt);
 q("#light-title").textContent=local(g.title);
 q("#light-description").textContent=local(g.description);
 q("#close-light").setAttribute("aria-label",t.close);
 q("#lightbox").showModal();
}
q("#menu-toggle").addEventListener("click",()=>{
 const open=q("#navigation").classList.toggle("open");
 q("#menu-toggle").setAttribute("aria-expanded",String(open));
});
document.addEventListener("click",e=>{
 const button=e.target.closest("[data-language]");
 if(button){lang=button.dataset.language;const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState(null,"",url);render(false);return}
 const g=e.target.closest("[data-gallery]");
 if(g){e.preventDefault();showImage(g.dataset.gallery)}
});
q("#close-light").addEventListener("click",()=>q("#lightbox").close());
q("#lightbox").addEventListener("click",e=>{if(e.target===q("#lightbox"))q("#lightbox").close()});
window.addEventListener("hashchange",()=>render());
render(false);