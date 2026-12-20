(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const savedTheme = localStorage.getItem("esther-runway-theme");
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem("esther-runway-theme", next);
      toggle.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
    });
  }
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
  const currentPath = window.location.pathname.replace(/\/$/, "");
  document.querySelectorAll(".primary-nav a").forEach(link => {
    const target = new URL(link.href).pathname.replace(/\/$/, "");
    if (target === currentPath) link.setAttribute("aria-current", "page");
  });
  const lightbox=document.createElement("dialog");
  lightbox.className="runway-lightbox";
  lightbox.setAttribute("aria-label","Photograph preview");
  lightbox.innerHTML='<button class="runway-lightbox-close" type="button" aria-label="Close photograph">×</button><img class="runway-lightbox-image" alt=""><p class="runway-lightbox-caption"></p>';
  document.body.append(lightbox);
  const preview=lightbox.querySelector(".runway-lightbox-image");
  const caption=lightbox.querySelector(".runway-lightbox-caption");
  const openPhoto=image=>{
    preview.src=image.currentSrc||image.src;
    preview.alt=image.alt||"Portfolio photograph";
    caption.textContent=image.closest("figure")?.querySelector("figcaption")?.textContent||image.alt||"";
    lightbox.showModal();
  };
  document.querySelectorAll("main img").forEach(image=>{
    image.tabIndex=0;
    image.setAttribute("role","button");
    image.setAttribute("aria-label","View photograph: "+(image.alt||"Portfolio photograph"));
    image.classList.add("lightbox-trigger");
  });
  document.addEventListener("click",event=>{
    const image=event.target.closest("main img.lightbox-trigger");
    if(!image)return;
    event.preventDefault();
    openPhoto(image);
  });
  document.addEventListener("keydown",event=>{
    const image=event.target.closest?.("main img.lightbox-trigger");
    if(!image||(event.key!=="Enter"&&event.key!==" "))return;
    event.preventDefault();
    openPhoto(image);
  });
  lightbox.querySelector(".runway-lightbox-close").addEventListener("click",()=>lightbox.close());
  lightbox.addEventListener("click",event=>{if(event.target===lightbox)lightbox.close();});

  const footer=document.querySelector('.site-footer');
  if(footer){
    const socials=document.createElement('nav');
    socials.className='footer-social-links';
    socials.setAttribute('aria-label','Esther Ntinyari on social media');
    const profiles=[['Instagram','https://www.instagram.com/its_nyarii/'],['TikTok','https://www.tiktok.com/@esther_miriti04'],['Facebook','https://www.facebook.com/_Esther%C2%A0miriti']];
    profiles.forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;a.setAttribute('aria-label',label+' profile');socials.append(a);});
    footer.append(socials);
    const share=document.createElement('div');
    share.className='page-share';
    share.setAttribute('aria-label','Share this page');
    const label=document.createElement('span');label.textContent='Share this page';share.append(label);
    const pageUrl=window.location.href;
    const shareText=encodeURIComponent(document.title+' '+pageUrl);
    [['WhatsApp','https://wa.me/?text='+shareText],['Facebook','https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(pageUrl)],['X','https://twitter.com/intent/tweet?text='+encodeURIComponent(document.title)+'&url='+encodeURIComponent(pageUrl)]].forEach(([name,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=name;share.append(a);});
    const copy=document.createElement('button');copy.type='button';copy.textContent='Copy link';
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(pageUrl);copy.textContent='Link copied';}catch{const field=document.createElement('textarea');field.value=pageUrl;field.setAttribute('readonly','');field.style.position='absolute';field.style.left='-9999px';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();copy.textContent=copied?'Link copied':'Copy unavailable';}window.setTimeout(()=>copy.textContent='Copy link',2200);});
    share.append(copy);
    if(navigator.share){const native=document.createElement('button');native.type='button';native.textContent='Share';native.addEventListener('click',()=>navigator.share({title:document.title,url:pageUrl}).catch(()=>{}));share.append(native);}
    footer.append(socials,share);
  }

})();