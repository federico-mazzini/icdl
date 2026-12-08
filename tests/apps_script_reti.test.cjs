const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const files = [1,2,3,4].map(i=>read(`apps-script/5_reti/quiz_${i}.gs`));
function data(source) { return JSON.parse(source.match(/const domande = (\[[\s\S]*?\n  \]);/)[1]); }
const poolText = read('domande/5_reti.md');
const solutions = new Map([...poolText.matchAll(/^\| (M5-\d{3}) \| ([A-D](?:, [A-D])*) \| (.+) \|$/gm)].map(m=>[m[1],{corrette:m[2].split(', ').map(c=>c.charCodeAt(0)-65),spiegazione:m[3]}]));
const pool = new Map([...poolText.matchAll(/### (M5-\d{3})\n\n([\s\S]*?)\n\n\*\*(Scelta singola|Risposta multipla)\.\*\*[^\n]*\n\n((?:- [A-D]\) [^\n]+\n){4})/g)].map(m=>[m[1],{domanda:m[2],tipo:m[3]==='Scelta singola'?'singola':'multipla',opzioni:[...m[4].matchAll(/^- [A-D]\) (.+)$/gm)].map(x=>x[1]),...solutions.get(m[1])}]));
function harness(failAt) {
  const properties = new Map(), forms = new Map(), logs=[];
  let released=0,created=0;
  const formMethods=['setIsQuiz','setDescription','setConfirmationMessage','setShuffleQuestions','setCollectEmail','setLimitOneResponsePerUser','setPublishingSummary','setShowLinkToRespondAgain'];
  const itemMethods=['setTitle','setHelpText','setRequired','setPoints','setChoices','setFeedbackForCorrect','setFeedbackForIncorrect'];
  function item(type,form) {
    if (form.items.length===failAt) throw new Error('interruzione simulata');
    const o={type,createChoice:(text,correct)=>({text,correct})};
    for (const method of itemMethods) o[method]=value=>{o[method]=o[method];o[method.slice(3)]=value;return o;};
    form.items.push(o);return o;
  }
  const context=vm.createContext({console:{log:v=>logs.push(v)},PropertiesService:{getScriptProperties:()=>({getProperty:k=>properties.get(k),setProperty:(k,v)=>properties.set(k,v)})},LockService:{getScriptLock:()=>({waitLock:ms=>assert.equal(ms,30000),releaseLock:()=>released++})},FormApp:{
    create:(title,published)=>{assert.equal(published,false);const id=`form-${++created}`,f={id,title,published,items:[],getId:()=>id,getEditUrl:()=>`edit/${id}`,getPublishedUrl:()=>`view/${id}`};for(const m of formMethods) f[m]=v=>{f[m.slice(3)]=v;return f;};f.addCheckboxItem=()=>item('multipla',f);f.addMultipleChoiceItem=()=>item('singola',f);forms.set(id,f);return f;},
    openById:id=>{if(!forms.has(id))throw new Error('modulo non disponibile');return forms.get(id);},
    createFeedback:()=>({setText(text){return {build:()=>({text})};}})
  }});
  return {context,properties,forms,logs,get released(){return released;},get created(){return created;}};
}
test('dati dei quattro quiz identici al pool e distribuzioni richieste',()=>{
 const distributions=[[9,8,8],[8,9,8],[8,8,9],[9,8,8]],all=[];
 files.forEach((source,i)=>{
  const questions=data(source);assert.equal(questions.length,25);assert.equal(new Set(questions.map(q=>q.id)).size,25);
  assert.equal(questions.filter(q=>q.tipo==='multipla').length,5);
  assert.deepEqual(['facile','media','difficile'].map(l=>questions.filter(q=>q.livello===l).length),distributions[i]);
  for(const q of questions){assert.deepEqual({domanda:q.domanda,tipo:q.tipo,opzioni:q.opzioni,corrette:q.corrette,spiegazione:q.spiegazione},pool.get(q.id));all.push(q.id);}
 });assert.equal(new Set(all).size,84);
});
test('quattro script autonomi creano bozze da 25 punti e non duplicano i moduli',()=>{
 files.forEach((source,i)=>{
  const h=harness();vm.runInContext(source,h.context);const fn=h.context[`creaQuizReti${i+1}`],result=fn(),form=h.forms.get(result.id),questions=data(source);
  assert.equal(form.IsQuiz,true);assert.equal(form.ShuffleQuestions,true);assert.equal(form.CollectEmail,false);assert.equal(form.items.length,25);
  form.items.forEach((item,j)=>{const q=questions[j];assert.equal(item.type,q.tipo);assert.equal(item.Title,q.domanda.replace(/`/g,''));assert.equal(item.Required,true);assert.equal(item.Points,1);assert.deepEqual(JSON.parse(JSON.stringify(item.Choices)),q.opzioni.map((text,k)=>({text,correct:q.corrette.includes(k)})));assert.equal(item.FeedbackForCorrect.text,q.spiegazione);assert.equal(item.FeedbackForIncorrect.text,q.spiegazione);});
  form.items[0].Title='modifica manuale';assert.equal(fn().id,result.id);assert.equal(form.items[0].Title,'modifica manuale');assert.equal(h.created,1);assert.equal(h.released,2);assert.equal(h.properties.size,1);
 });
});
test('convivenza dei quiz Reti e Computer nello stesso progetto',()=>{
 const h=harness();for(let i=1;i<=4;i++)vm.runInContext(read(`apps-script/1_computer_dispositivi/quiz_${i}.gs`),h.context);for(const source of files)vm.runInContext(source,h.context);
 for(let i=1;i<=4;i++){h.context[`creaQuizComputer${i}`]();h.context[`creaQuizReti${i}`]();}assert.equal(h.created,8);assert.equal(h.properties.size,8);
});
test('interruzione: ID incompleto non salvato e lock rilasciato',()=>{
 const h=harness(3);vm.runInContext(files[0],h.context);assert.throws(()=>h.context.creaQuizReti1(),/interruzione/);assert.equal(h.properties.size,0);assert.equal(h.released,1);assert.equal(h.created,1);assert.ok(h.logs.some(s=>s.includes('edit/form-1')));
});
test('dati duplicati respinti prima di creare il modulo',()=>{
 const q=data(files[0]),h=harness();const damaged=files[0].replace(q[1].id,q[0].id);vm.runInContext(damaged,h.context);assert.throws(()=>h.context.creaQuizReti1(),/duplicata/);assert.equal(h.created,0);
});
test('modulo esistente non accessibile: nessuna nuova creazione',()=>{
 const h=harness();vm.runInContext(files[0],h.context);h.context.creaQuizReti1();h.forms.clear();assert.throws(()=>h.context.creaQuizReti1(),/non disponibile/);assert.equal(h.created,1);assert.equal(h.released,2);
});
