
let appData;
let currentLang = localStorage.getItem('portfolioLanguage') || null;

async function getData(){
  const r=await fetch('./data.json');
  if(!r.ok) throw new Error('Could not load data.json');
  return r.json();
}

const E=(tag,cls,text)=>{
  const n=document.createElement(tag);
  if(cls)n.className=cls;
  if(text!==undefined)n.textContent=text;
  return n;
};

function render(lang){
  const d=appData.translations[lang];
  const p=d.profile;
  currentLang=lang;
  localStorage.setItem('portfolioLanguage',lang);
  document.documentElement.lang=lang;
  document.title=`${p.name} — Portfolio`;

  navAbout.textContent=d.nav.about;
  navSkills.textContent=d.nav.skills;
  navExperience.textContent=d.nav.experience;
  navEducation.textContent=d.nav.education;

  title.textContent=p.title;
  name.textContent=p.name;
  tagline.textContent=p.tagline;
  summary.textContent=p.summary;

  emailBtn.textContent=d.ui.contact;
  emailBtn.href=`mailto:${appData.profile.email}`;
  linkedinBtn.textContent=d.ui.linkedin;
  linkedinBtn.href=appData.profile.linkedin;
  downloadBtn.textContent=d.ui.download;
  downloadBtn.href=appData.profile.documents[lang];
  downloadBtn.setAttribute('download', appData.profile.documents[lang]);
  shareBtn.textContent=d.ui.share;
  profilePhoto.src=appData.profile.photo;

  overviewEyebrow.textContent=d.ui.overviewEyebrow;
  overviewTitle.textContent=d.ui.overviewTitle;
  skillsEyebrow.textContent=d.ui.skillsEyebrow;
  skillsTitle.textContent=d.ui.skillsTitle;
  experienceEyebrow.textContent=d.ui.experienceEyebrow;
  experienceTitle.textContent=d.ui.experienceTitle;
  educationEyebrow.textContent=d.ui.educationEyebrow;
  educationTitle.textContent=d.ui.educationTitle;

  professionalFocusList.innerHTML='';
  d.professionalFocus.forEach((x,i)=>{
    const c=E('article','focus-card');
    const icon=E('div','focus-icon');
    icon.innerHTML=[
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m5 10V5m5 14v-7m5 7V3"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15l3-3 3 2 4-5"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/></svg>'
    ][i % 4];
    c.append(icon,E('h3','',x.title),E('p','',x.description));
    professionalFocusList.append(c);
  });

  skillsList.innerHTML='';
  d.skills.forEach(s=>skillsList.append(E('span','chip',s)));

  experienceList.innerHTML='';
  d.experience.forEach(x=>{
    const c=E('article','card'), top=E('div','cardtop'), left=E('div');
    left.append(E('h3','',x.role),E('div','meta',x.company));
    top.append(left,E('div','period',x.period));
    c.append(top);
    if(x.achievements && x.achievements.length){
      const badges=E('div','achievement-badges');
      x.achievements.forEach(a=>badges.append(E('span','achievement-badge',a)));
      c.append(badges);
    }
    const ul=E('ul');
    x.bullets.forEach(b=>ul.append(E('li','',b)));
    c.append(ul);
    experienceList.append(c);
  });

  educationList.innerHTML='';
  d.education.forEach(x=>{
    const c=E('article','card'), top=E('div','cardtop'), left=E('div');
    left.append(E('h3','',x.program),E('div','meta',x.school));
    top.append(left,E('div','period',x.period));
    c.append(top);
    educationList.append(c);
  });

  footerText.textContent=`${p.name} · ${p.location}`;

  document.querySelectorAll('.lang-btn').forEach(btn=>{
    btn.classList.toggle('active',btn.dataset.lang===lang);
  });
}

(async()=>{
  appData=await getData();
  if(!currentLang || !appData.translations[currentLang]){
    currentLang=appData.defaultLanguage || 'en';
  }

  document.querySelectorAll('[data-target]').forEach(b=>{
    b.onclick=()=>document.getElementById(b.dataset.target).scrollIntoView({behavior:'smooth'});
  });

  document.querySelectorAll('.lang-btn').forEach(btn=>{
    btn.onclick=()=>render(btn.dataset.lang);
  });

  shareBtn.onclick=async()=>{
    const d=appData.translations[currentLang];
    const p=d.profile;
    if(navigator.share){
      return navigator.share({title:document.title,text:p.tagline,url:location.href});
    }
    await navigator.clipboard.writeText(location.href);
    const old=shareBtn.textContent;
    shareBtn.textContent=d.ui.copied;
    setTimeout(()=>shareBtn.textContent=old,1200);
  };

  render(currentLang);
})().catch(err=>{
  console.error(err);
  document.body.insertAdjacentHTML('beforeend','<p style="text-align:center;color:#aaa">Unable to load profile data.</p>');
});
