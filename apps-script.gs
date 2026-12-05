// Paste into Extensions > Apps Script of your Google Sheet, then Deploy > Manage deployments > Edit > New version.
const N=40000;
function sh(){const s=SpreadsheetApp.getActiveSpreadsheet();return s.getSheetByName('data')||s.insertSheet('data')}
function out(t){return ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.JSON)}
function doGet(e){const l=e&&e.parameter&&e.parameter.list;
 if(l){try{return out(JSON.stringify(readList(l)))}catch(x){return out(JSON.stringify({error:String(x)}))}}
 const s=sh();const v=s.getRange(1,1,Math.max(s.getLastRow(),1),1).getValues().map(r=>r[0]).join('');return out(v||'null')}
function doPost(e){const s=sh(),t=e.postData.contents;s.clear();for(let i=0,r=1;i<t.length;i+=N,r++)s.getRange(r,1).setValue(t.slice(i,i+N));return out(t)}
// Reads a public Google Maps list through an undocumented endpoint. It may stop working if Google changes it.
function readList(u){let f=u;
 for(let i=0;i<6;i++){const r=UrlFetchApp.fetch(f,{followRedirects:false,muteHttpExceptions:true,headers:{'User-Agent':'Mozilla/5.0'}}),h=r.getHeaders(),L=h.Location||h.location;if(!L)break;f=L}
 let m=f.match(/!2s(-?[\w-]+)!/)||f.match(/\/placelists\/list\/(-?[\w-]+)/);if(!m)throw 'Not a Maps list link';const id=m[1];
 m=f.match(/token%3D([\w-]+)/)||f.match(/[?&]token=([\w-]+)/);const tk=m&&m[1];
 const page='https://www.google.com/maps/placelists/list/'+id+(tk?'?token='+tk:'');
 const pb='!2e2!3e2!4i500!6m3!1s'+Utilities.getUuid().replace(/-/g,'')+'!15i204459!28e2!13s'+encodeURIComponent(page)+'!16b1';
 let t=UrlFetchApp.fetch('https://www.google.com/maps/preview/entitylist/getlist?authuser=0&hl=en&gl=au&pb='+pb,{headers:{'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}}).getContentText();
 if(t.indexOf(")]}'")==0)t=t.slice(4);const d=JSON.parse(t);
 return{title:d[0][4]||'',places:(d[0][8]||[]).map(p=>{const i=p[1]||[],c=i[5]||[];return{n:p[2]||'',a:i[4]||'',lat:c[2]||'',lng:c[3]||'',note:typeof p[3]==='string'?p[3]:''}})}}
