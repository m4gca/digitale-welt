window.RL = window.RL || {};
RL.rng = function(seed) { let a=Number(seed)>>>0;return function(){a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};};
RL.normal = r => Math.sqrt(-2*Math.log(Math.max(r(),1e-12)))*Math.cos(2*Math.PI*r());
RL.clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
RL.escape = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
RL.pick = (weights,r)=>{let n=r()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<weights.length;i++){n-=weights[i];if(n<=0)return i;}return weights.length-1;};
// Round displayed values only. Keep full precision in the calculations.
const decimalDE=new Intl.NumberFormat('de-DE',{maximumFractionDigits:1});
RL.number=value=>decimalDE.format(value);
RL.percent=(value,total)=>RL.number(value*100/total)+' %';
