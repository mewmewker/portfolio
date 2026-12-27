const $ = selector => document.querySelector(selector);
const { firstName, lastName, legalName, role, status: availability, email, telegram, phone, skills = [], projects } = profile;
const names = [firstName,lastName].filter(Boolean);
const title = $('h1');
if(names.length){
  title.innerText = names.join('\n');
  document.title = names.join(' ') + ' — Портфолио';
}
$('#role').textContent = role || 'Разработчик';
if(availability){
  $('#status').textContent = availability;
  $('#status').hidden = false;
  document.body.classList.add('available');
}
function fit(){
  title.style.fontSize = '';
  if(title.scrollWidth > title.clientWidth)
    title.style.fontSize = parseFloat(getComputedStyle(title).fontSize)*title.clientWidth/title.scrollWidth*.985+'px';
}
document.fonts.ready.then(fit);
window.addEventListener('resize',fit);
function make(parent,tag,text='',cls=''){
  const node=document.createElement(tag);
  node.className=cls;
  node.textContent=text;
  parent.append(node);
  return node;
}
function link(parent,label,url){
  const a=make(parent,'a',label);
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
}
const contacts=$('.links');
if(legalName){
  const legalLabel = $('#legal-name');
  legalLabel.textContent = legalName;
  legalLabel.hidden = false;
}
if(telegram){
  const username = telegram.replace(/^(https?:\/\/)?t\.me\/|^@/,'').replace(/\/$/,'');
  link(contacts,'@'+username+' ↗','https://t.me/'+username);
}
if(phone){
  const number = phone.replace(/[^+\d]/g,'');
  const label = number.replace(/^(\+7)(\d{3})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3-$4-$5');
  make(contacts,'a',label).href='tel:'+number;
}
if(email) link(contacts,email,'mailto:'+email);
if(!email && !telegram && !phone){
  $('.cta').firstChild.textContent='Смотреть проекты ';
  $('.cta').href='#projects';
  $('footer h2').textContent='Контакты';
  make(contacts,'a','Наверх ↑').href='#top';
}
if(skills.length){
  $('#skills').hidden = false;
  $('nav a[href="#skills"]').hidden = false;
}
const skillsGrid = $('.skills-grid');
for(const skill of skills){
  const item = make(skillsGrid,'li');
  make(item,'h3',skill.title);
  make(item,'p',skill.description);
  if(skill.technologies?.length){
    const list = make(item,'ul','','skill-technologies');
    list.setAttribute('aria-label','Технологии');
    for(const technology of skill.technologies) make(list,'li',technology);
  }
}
for(const work of projects.filter(p=>p.title && p.page)){
  const card=make($('.grid'),'a','','card');
  card.href=work.page;
  if(work.preview){
    const cover=make(card,'img','','cover');
    cover.alt='';
    cover.src=work.preview;
    cover.style.viewTransitionName='cover-'+work.page.split('/').pop().split('.')[0];
  }
  const label=make(card,'span',work.title,'card-title');
  make(label,'span','↗','card-arrow').setAttribute('aria-hidden','true');
  if(work.category || work.inDevelopment){
    const meta=make(card,'div','','card-meta');
    if(work.category)make(meta,'small',work.category);
    if(work.inDevelopment)make(meta,'span','В разработке','project-status');
  }
}
