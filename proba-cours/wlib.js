var W={};
var f = (v,d=2) => (Math.abs(v)<5e-10?0:v).toFixed(d).replace('.',',').replace('-','−');
var mean = a => a.reduce((s,v)=>s+v,0)/a.length;
var quant = (a,p) => { var s=[...a].sort((x,y)=>x-y), h=(s.length-1)*p, l=Math.floor(h); return s[l]+(h-l)*(s[Math.min(l+1,s.length-1)]-s[l]); };
var PAL = ['#2563eb','#db2777','#059669','#d97706'];
var shell = (el,title,help,body) => { el.innerHTML = `<div class="wg-h"><b>${title}</b><span>${help}</span></div>${body}`; return s=>el.querySelector(s); };
var stat = (id,l) => `<div class="ws"><small>${l}</small><b data-s="${id}"></b></div>`;
var range = (id,l,min,max,step,val) => `<label class="wr"><span>${l} <output data-o="${id}"></output></span><input type="range" data-r="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
var TX = 'font-family="Inter,system-ui,sans-serif" fill="currentColor"';

