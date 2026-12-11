import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const html=readFileSync(fileURLToPath(new URL("../prototype.html",import.meta.url)),"utf8");
const {run}=makeHarness(html);
console.log(run());
function makeHarness(html){
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]); 
const check=(x,msg)=>{if(!x)throw Error(msg)};
check(new Set(ids).size===ids.length,"Duplicate IDs");
for(const m of script.matchAll(/\$\("([^"]+)"\)/g))check(ids.includes(m[1])||m[1].startsWith("search-option-"),"Missing ID "+m[1]);
let doc;class El{
constructor(tag="div"){this.tagName=tag;this.children=[];this.attributes={};this.textContent="";this.value="";this.hidden=false;this.open=false;this.dataset={};this.listeners={};this.style={setProperty:()=>{}};let s=new Set();this.classList={add:x=>s.add(x),remove:x=>s.delete(x),contains:x=>s.has(x)}}
append(...a){this.children.push(...a)}replaceChildren(...a){this.children=a}addEventListener(t,fn){this.listeners[t]=fn}setAttribute(k,v){this.attributes[k]=String(v)}removeAttribute(k){delete this.attributes[k]}insertAdjacentHTML(){}focus(){doc.activeElement=this}close(){this.open=false;this.listeners.close?.()}showModal(){this.open=true}querySelector(){return new El("button")}querySelectorAll(){return this.children}click(){this.onclick?.();this.listeners.click?.({preventDefault(){}})}
}
const els=Object.fromEntries(ids.map(i=>[i,new El()]));
const dialogs=["searchDialog","notificationDialog","detailDialog"].map(id=>els[id]);
const descend=(el,fn)=>fn(el)?el:el.children.map(e=>descend(e,fn)).find(Boolean);
doc={getElementById:i=>els[i]||Object.values(els).map(e=>descend(e,x=>x.id===i)).find(Boolean),querySelectorAll:q=>q==="dialog"?dialogs:q==="dialog[open]"?dialogs.filter(d=>d.open):[],querySelector:q=>{let key=q.match(/data-focus-key="([^"]+)"/)?.[1];return Object.values(els).map(e=>descend(e,x=>x.dataset?.focusKey===key)).find(Boolean)},createElement:t=>new El(t),createTextNode:t=>{let e=new El("#text");e.textContent=t;return e},addEventListener(){},activeElement:null};
const a=new Function("document","setTimeout","clearTimeout",script+"\nreturn {state,approve,undo,review,navigate,search,openSearch,renderNotices,renderBars,visibleTasks,dailyValues,resetDemo,notices,tasks};")(doc,()=>1,()=>{});
let passed=[];function t(name,fn){check(fn(),name);passed.push(name)}
return {run(){
t("Six pending, five visible",()=>els.decisionCount.textContent==="6"&&els.tasks.children.length===5);
els.all.click();t("Expand all",()=>els.tasks.children.length===6&&els.all.attributes["aria-expanded"]==="true");
t("Base chart total",()=>a.dailyValues().reduce((s,n)=>s+n,0)===128);
a.approve(2);t("Approval updates briefing, queue and today chart",()=>els.decisionCount.textContent==="5"&&els.total.textContent==="129"&&a.dailyValues()[6]===15&&els.briefs.children[1].children[1].children[0].textContent.includes("approved"));
a.approve(3);t("Two approvals stack",()=>a.state.undoStack.length===2&&els.total.textContent==="130");
t("Duplicate approval rejected",()=>a.approve(3)===false&&a.state.undoStack.length===2);
a.undo();a.undo();t("Undo both",()=>els.total.textContent==="128"&&a.state.approved.size===0);
t("Empty undo safe",()=>!a.undo());
a.review(a.tasks[0]);t("Review is non-mutating",()=>els.detailDialog.open&&!a.state.approved.has(1));
els.detailActions.children[1].click();t("Confirm review",()=>a.state.approved.has(1)&&!els.detailDialog.open);
a.review(a.tasks[0]);t("Approved review read-only",()=>els.detailActions.children[0].textContent.includes("Approved"));els.detailDialog.close();
a.navigate("Cases");t("Cases includes history",()=>a.visibleTasks().length===6);
els.queueTabs.children[1].click();t("Approved status filter",()=>a.visibleTasks().length===1&&a.visibleTasks()[0].id===1);
a.navigate("Leasing");t("Domain filter",()=>a.visibleTasks().length===2);
els.queueFilter.value="Maya";els.queueFilter.oninput();t("Queue text filter",()=>a.visibleTasks().length===1&&a.visibleTasks()[0].id===2);
els.queueFilter.value="no match";els.queueFilter.oninput();t("Empty queue",()=>a.visibleTasks().length===0);
a.openSearch();els.query.value="Maya Chen";a.search();t("Multi-token search",()=>a.state.searchMatches.length===1&&a.state.searchMatches[0].title.includes("Maya"));
els.query.value="how many repairs";a.search();t("Repair question excludes legal notices",()=>els.answerText.textContent.includes("0 pending repair decisions"));
els.query.value="how many maintenance decisions";a.search();t("Maintenance question includes pending legal notice",()=>els.answerText.textContent.includes("1 pending maintenance decision"));
els.query.value="zzzzzz";a.search();t("Empty search has no active descendant",()=>a.state.searchMatches.length===0&&!els.query.attributes["aria-activedescendant"]);
els.query.onkeydown({key:"ArrowDown",preventDefault(){}});t("Empty search keyboard safe",()=>a.state.searchIndex===0);
els.query.value="maintenance";a.search();els.query.onkeydown({key:"ArrowDown",preventDefault(){}});t("Combobox active descendant",()=>els.query.attributes["aria-activedescendant"]==="search-option-1");
els.notifyOpen.click();t("Notifications visible",()=>els.notificationDialog.open&&els.notices.children.length===5);
els.tabs.children[3].click();t("Unread filter",()=>els.notices.children.length===3);
els.mark.click();t("Mark read and empty unread state",()=>a.notices.every(n=>n.read)&&els.unreadDot.hidden&&els.mark.disabled&&els.notices.children[0].textContent.includes("No notifications"));
a.approve(2);a.state.noticeTab="All";a.renderNotices();t("Notification updates after approval",()=>els.notices.children[2].children[1].children[0].textContent.includes("approved"));
els.bars.children[0].click();t("Select chart day",()=>els.barDetail.textContent.startsWith("Thu"));
els.menu.click();t("Drawer opens and main inert",()=>a.state.drawer&&els.main.inert&&!els.navBackdrop.hidden);
els.navBackdrop.click();t("Drawer closes",()=>!a.state.drawer&&!els.main.inert&&els.navBackdrop.hidden);
a.resetDemo();t("Reset returns all baseline state",()=>a.state.approved.size===0&&a.state.undoStack.length===0&&a.state.view==="Today"&&a.notices.filter(n=>!n.read).length===3&&els.total.textContent==="128");
return {passed:passed.length,checks:passed,ids:ids.length};
}}
}
