
window.FAQ_CFG={
button:'Chat with us',title:'WATCH-ET Assistant',
greeting:'Hi, thanks for visiting WATCH-ET. Ask me about sizing, colors, price, or how the sleeve protects your watch.',
chips:['What size do I need?','What colors are there?','How much is it?','How does it protect my watch?'],
fallback:'Good question. I do not have that answer here. Email us at <a href="mailto:watchet1@gmail.com">watchet1@gmail.com</a> and we will help.',
faqs:[
{k:['what is','what does','sleeve','neoprene','about'],a:'WATCH-ET is a neoprene protective sleeve that slips over your watch to guard the face and case from scratches, bumps, and grime at work, on the trail, in the gym, or in the water. The cover flap closes over the face for full protection.'},
{k:['size','fit','measure','48','53','medium','large','mm'],a:'Medium fits watches up to 48mm and Large fits watches up to 53mm. To measure, check the case width of your watch in millimeters, usually printed on the case back or in the specs. If you are between sizes, go with the Large.'},
{k:['color','colour'],a:'WATCH-ET comes in five colors: Key Lime, Sunburst Orange, Nautical Blue, Camo, and Night OP\'s Black. See them all on our <a href="/">homepage</a>.'},
{k:['price','cost','how much','buy','order','checkout','pay'],a:'Medium is $23 and Large is $25. Pick your size and color on our <a href="/">homepage</a> and check out securely through Stripe.'},
{k:['protect','scratch','trail','work','diving','dive','gym','climb'],a:'The padded neoprene cushions your watch against rock, ladders, tools, gym equipment, and everyday bumps, and the flap covers the crystal so it does not get scratched. It is made for trails, job sites, diving, and hard use.'},
{k:['veteran','owner','who'],a:'WATCH-ET is veteran owned. Thanks for supporting a veteran owned small business.'},
{k:['ship','shipping','deliver','return','refund','exchange'],a:'For shipping, returns, or order questions, email us at <a href="mailto:watchet1@gmail.com">watchet1@gmail.com</a> with your order details and we will take care of you.'},
{k:['water','waterproof','swim','wash','clean'],a:'Neoprene handles water fine, so it works for diving, swimming, and sweaty workouts. Rinse it with fresh water and let it air dry.'},
{k:['contact','email','help','question'],a:'Email us at <a href="mailto:watchet1@gmail.com">watchet1@gmail.com</a> and we will get back to you.'},
{k:['hello','hi','hey'],a:'Hello, thanks for stopping by. Ask me about sizing, colors, or price.'}
]};

(function(){
var cfg = window.FAQ_CFG;
var style=document.createElement('style');
style.textContent='#faqBtn{position:fixed;right:16px;bottom:16px;z-index:9999;background:#0a2a4a;color:#fff;border:none;border-radius:999px;padding:14px 20px;font-size:16px;font-weight:700;box-shadow:0 4px 16px rgba(0,0,0,.3);cursor:pointer}#faqBox{position:fixed;right:16px;bottom:76px;z-index:9999;width:min(360px,calc(100vw - 32px));max-height:70vh;display:none;flex-direction:column;background:#fff;color:#123;border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,.35);overflow:hidden;font-family:system-ui,sans-serif}#faqHead{background:#0a2a4a;color:#fff;padding:14px 16px;font-weight:700;display:flex;justify-content:space-between;align-items:center}#faqClose{background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1}#faqMsgs{padding:14px;overflow-y:auto;font-size:15px;line-height:1.45}.faqM{margin:0 0 10px;padding:10px 12px;border-radius:12px}.faqBot{background:#eef3f8}.faqUser{background:#0a2a4a;color:#fff;margin-left:40px}.faqChips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}.faqChip{border:1px solid #0a2a4a;background:#fff;color:#0a2a4a;border-radius:999px;padding:6px 10px;font-size:13px;cursor:pointer}#faqForm{display:flex;border-top:1px solid #ddd}#faqInput{flex:1;border:none;padding:14px;font-size:16px;outline:none}#faqSend{background:#0a2a4a;color:#fff;border:none;padding:0 18px;font-weight:700;cursor:pointer}';
document.head.appendChild(style);
var btn=document.createElement('button');btn.id='faqBtn';btn.textContent=cfg.button;btn.setAttribute('aria-label','Open chat assistant');
var box=document.createElement('div');box.id='faqBox';box.setAttribute('role','dialog');box.setAttribute('aria-label',cfg.title);
box.innerHTML='<div id="faqHead"><span>'+cfg.title+'</span><button id="faqClose" aria-label="Close chat">&times;</button></div><div id="faqMsgs"></div><div class="faqChips"></div><form id="faqForm"><input id="faqInput" placeholder="Type your question" aria-label="Type your question" autocomplete="off"><button id="faqSend" type="submit">Send</button></form>';
document.body.appendChild(btn);document.body.appendChild(box);
var msgs=box.querySelector('#faqMsgs'),chips=box.querySelector('.faqChips'),input=box.querySelector('#faqInput'),greeted=false;
function add(text,cls){var d=document.createElement('div');d.className='faqM '+cls;d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function answer(q){
 q=q.toLowerCase();
 for(var i=0;i<cfg.faqs.length;i++){var f=cfg.faqs[i];
  for(var j=0;j<f.k.length;j++){if(q.indexOf(f.k[j])>-1)return f.a;}}
 return cfg.fallback;
}
function ask(q){add(q.replace(/</g,'&lt;'),'faqUser');setTimeout(function(){add(answer(q),'faqBot');},250);}
cfg.chips.forEach(function(c){var b=document.createElement('button');b.className='faqChip';b.type='button';b.textContent=c;b.onclick=function(){ask(c);};chips.appendChild(b);});
btn.onclick=function(){var open=box.style.display==='flex';box.style.display=open?'none':'flex';if(!open&&!greeted){greeted=true;add(cfg.greeting,'faqBot');}if(!open)input.focus();};
box.querySelector('#faqClose').onclick=function(){box.style.display='none';btn.focus();};
box.querySelector('#faqForm').onsubmit=function(e){e.preventDefault();var v=input.value.trim();if(!v)return;input.value='';ask(v);};
})();
