const en = new URLSearchParams(location.search).get('lang') === 'en';
const select = s => document.querySelector(s);
if (en) {
  document.documentElement.lang = 'en';
  document.querySelectorAll('[data-en]').forEach(node => node.textContent = node.dataset.en);
  Object.assign(select('.language'), {lang:'id',href:'./',textContent:'ID'});
  select('dialog button').setAttribute('aria-label','Close');
  select('#share').href='https://wa.me/?text='+encodeURIComponent('Taufiq & Putri · Padang, 21 March 2027 https://taufiqputrimelabuh.github.io/padang/?lang=en');
}
const start = Date.parse('2027-03-21T08:00:00+07:00');
const end = Date.parse('2027-03-21T16:00:00+07:00');
function tick(){
  const now=Date.now(), clock=select('#clock');
  clock.hidden=now>=start;
  if (now<start) {
    const minutes=Math.ceil((start-now)/60000);
    const units=en?['days','hours','minutes']:['hari','jam','menit'];
    clock.textContent=[Math.floor(minutes/1440),Math.floor(minutes/60)%24,minutes%60]
      .map((v,i)=>v+' '+units[i]).join(' · ');
  }
  if(now>=end){
    select('#kicker').textContent=en?'With gratitude':'Terima kasih';
    select('#welcome').textContent=en?'Thank you for celebrating with us in Padang.':'Terima kasih telah merayakan hari bahagia kami di Padang.';
    Object.assign(select('#entry'),{textContent:en?'View memories':'Lihat kenangan',href:'#kenangan'});
    select('.actions').hidden=true;
    select('.actions').style.display='none';
    select('#share').hidden=true;
    select('#share').style.display='none';
    return;
  }
  setTimeout(tick,15000);
}
tick();
const dialog=select('dialog');
if(dialog.showModal){
  document.querySelectorAll('.photos a').forEach(a=>a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    Object.assign(select('dialog img'),{src:a.href,alt:a.firstElementChild.alt});
    dialog.showModal();
  });
  dialog.onclick=()=>dialog.close();
}
