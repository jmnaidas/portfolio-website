'use strict';
const el=id=>document.getElementById(id);
function panel(id){
  for(const name of ['chat','preferences','manage'])el(name).hidden=name!==id;
}
function refresh(){
  panel('chat');
  const kb=el('mode').selectedIndex===1;
  const planning=el('topic').selectedIndex===1;
  const samples=kb?[
    ['When and where is the seed exchange?','Saturday at 10:30 in the glasshouse. [1]',true],
    ['How much does it cost?','The club notes do not give a price.',false]
  ]:[
    ['Help me prepare for a community event.',planning?(el('short').checked?'• Confirm the venue\n• Pack supplies\n• Send reminders':'Start with the venue and guest count. Assign someone to bring supplies, then send a reminder the day before.'):'What kind of event are you organizing? Choose Planning to see a sample plan.',false],
    ['How do I check an answer?','Open Knowledge, choose the Garden club collection and try the first question. Expand its source to check the quote.',false]
  ];
  el('result').textContent='';el('citation').hidden=true;el('citation').open=false;
  el('samples').replaceChildren(...samples.map(([q,a,cite])=>{
    const button=document.createElement('button');button.textContent=q;
    button.onclick=()=>{el('result').textContent=a;el('citation').hidden=!cite;el('citation').open=false};return button;
  }));
}
function openChat(){el('start').hidden=true;el('app').hidden=false;el('size').focus()}
el('buddy').onclick=openChat;
el('collapse').onclick=()=>{el('start').hidden=false;el('app').hidden=true;el('buddy').focus()};
el('size').onclick=()=>{el('size').textContent=el('app').classList.toggle('full')?'Restore Mini':'Expand to Full'};
el('mode').onchange=el('topic').onchange=refresh;
el('library').onclick=()=>panel('manage');
el('topics').onclick=()=>panel('preferences');
el('ask').onclick=()=>{el('mode').selectedIndex=1;refresh()};
el('use').onclick=()=>{el('topic').selectedIndex=1;el('mode').selectedIndex=0;refresh()};
el('newchat').onclick=()=>{el('mode').selectedIndex=0;refresh()};
el('theme').onclick=()=>{el('theme').textContent=document.body.classList.toggle('dark')?'Light theme':'Dark theme'};
el('reset').onclick=()=>{el('mode').selectedIndex=el('topic').selectedIndex=0;el('short').checked=false;
 if(document.body.classList.contains('dark'))el('theme').click();
 if(el('app').classList.contains('full'))el('size').click();
 refresh();el('collapse').click()};
refresh();
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.repeat && window.parent !== window) {
    event.preventDefault();
    window.parent.postMessage('sage-demo:escape', new URL(window.location.href).origin);
  }
});
