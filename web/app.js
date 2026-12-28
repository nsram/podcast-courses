if (location.pathname.split("/").pop().startsWith("Power-in-the-Blood-")) document.querySelector(".back-link").href="https://nsram.github.io/podcast-courses/";


/* ---------- lab helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = (n, d = 1) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const labState = {};
function bump(n, initial) {
  codePaint.pane($("l"+n+"-code"),[2,7].includes(n)?"js":[1,6,8].includes(n)?"output":"blood");
  evidence(n);
  browserExample(n);
  const st = labState[n] || (labState[n] = { count: 0 });
  if (!initial) st.count++;
  $("lab" + n + "-count").textContent = st.count;
  const t = new Date();
  $("lab" + n + "-last").textContent = initial ? "· ready" : "· updated " + t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  if (!initial) {
    const lab = $("lab-" + n);
    lab.classList.remove("pulse"); void lab.offsetWidth; lab.classList.add("pulse");
  }
}
function metrics(id, items) {
  $(id).innerHTML = items.map(([k, v]) => '<div class="metric"><span>' + esc(k) + '</span><b>' + esc(v) + '</b></div>').join("");
}
function verdict(id, text, kind) {
  const el = $(id); el.textContent = text; el.className = "verdict-box" + (kind ? " " + kind : "");
}
function badge(kind, text) { return '<span class="badge ' + kind + '">' + esc(text) + '</span>'; }
function bindSeg(id, cb) {
  const box = $(id);
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-val]"); if (!b) return;
    box.querySelectorAll("button[data-val]").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    cb(b.dataset.val);
  });
}
function segValue(id) { const b = $(id).querySelector('button[aria-pressed="true"]'); return b ? b.dataset.val : null; }
function setSeg(id, val) { $(id).querySelectorAll("button[data-val]").forEach(x => x.setAttribute("aria-pressed", x.dataset.val === val ? "true" : "false")); }
function bindPresets(id, cb) {
  $(id).addEventListener("click", (e) => { const b = e.target.closest("button[data-preset]"); if (b) cb(b.dataset.preset); });
}
function onInput(ids, cb) { ids.forEach(id => $(id).addEventListener("input", () => cb())); }

const kit=JSON.parse($("blood-data").textContent);
const units=Object.fromEntries(kit.units.map(o=>[o.id,o]));
let ep,origins,timing;
function boot(){
  try {
    function load(u) {
      const mod=new WebAssembly.Module(Uint8Array.from(atob(u.wasm),c=>c.charCodeAt(0)));
      if(WebAssembly.Module.imports(mod).length)throw Error("Unexpected Wasm import");
      const x=new WebAssembly.Instance(mod).exports;
      x.__wasm_call_ctors?.();
      return x;
    }
    ep=load(units.episode);origins=load(units.origins);timing=load(units.timing);
    $("runtime").textContent=(kit.candidate?"Candidate · ":"")+"Blood "+kit.version+" · WebAssembly ready";
    document.querySelectorAll(".wb-copy").forEach(b=>b.onclick=async()=>{
      const node=$("src-"+b.dataset.copy);
      try{await navigator.clipboard.writeText(node.textContent);b.textContent="Copied"}
      catch{const sel=getSelection();sel.removeAllRanges();const range=document.createRange();range.selectNodeContents(node);sel.addRange(range);b.textContent=document.execCommand("copy")?"Copied":"Text selected"}
      setTimeout(()=>b.textContent="Copy source",1500);
    });
    return true;
  } catch(err) {
    $("runtime").textContent="WebAssembly unavailable";
    document.querySelectorAll(".lab").forEach(lab=>{
      lab.querySelectorAll(".lab-grid,.trace-blood,.lab-status,.mission").forEach(node=>node.hidden=true);
      lab.querySelector(".lab-head").insertAdjacentHTML("beforeend","<p>Open the downloaded HTML in a browser with WebAssembly enabled to run this lab. The lesson and quiz still work here.</p>");
    });
    return false;
  }
}
function wordAt(op,stage,i){
 let s="";
 for(let j=0;j<8;j++){
   let c=ep.letters(op,stage,i,j);
   if(!c) break;
   s+=String.fromCharCode(c);
 }
 return s;
}
function liveMask(){return Number($("l3-title").checked)+2*Number($("l3-body").checked)}
function piece(src,n){
 const text=src.split("\n// "+n+"\n")[1];
 return text?text.split(/\n\/\/ \d+\n/)[0].trim():"";
}
function browserExample(n){
 const num=id=>Number($(id).value);
 const spec={
  1:()=>["effort",["weeks","speed"],[10,num("l1-parser")],"This is the parser row, measured in weeks."],
  2:()=>["order",["state"],[3],"State 3 is an out-of-order pair. A result of 0 rejects the pair."],
  3:()=>["allows",["mask","input"],[liveMask(),2],"This checks bodyText in the field model. 1 permits the edit. The compiler check is separate."],
  4:()=>["valid",["count","linear"],[Number(segValue("l4-config")),Number(segValue("l4-rule")==="linear")],"This checks the use count for config.txt. 1 means the selected rule accepts it."],
  5:()=>[segValue("l5-clock")==="live"?"sample":"fixed",["count"],[num("l5-calls")],"This adds the readings from your selected clock."],
  6:()=>["copies",["crates","helpers","combos"],[$("l6-share").checked?num("l6-crates"):1,num("l6-helpers"),num("l6-combos")],"This is the estimated per-crate copy count."],
  7:()=>["letters",["operation","stage","word","byte"],[["upper","size","rev"].indexOf(segValue("l7-fn")),1,1,0],"This reads the first byte of the second transformed name after flattening."],
  8:()=>["finish",["a","b","stop"],[num("l8-fast"),num("l8-slow"),Number($("l8-cancel").checked&&$("l8-obey").checked)],"The model returns the time the scope ends in milliseconds."],
  9:()=>["can_change",["state"],[1],"State 1 models an escaped, unshared value. The rule blocks mutation."],
  10:()=>["share",["lines","percent"],[num("l10-lines"),num("l10-changed")],"This estimates how many lines need an edit."]
 }[n]();
 const [fn,names,args,note]=spec;
 const [module,x]=n===3?["origins",origins]:n===8?["timing",timing]:["episode",ep];
 codePaint.browserCall($("call-"+n),{module,fn,names,args,note,result:x[fn](...args)});
}
function evidence(n){
 const dst=$("receipt-"+n),mod=n===3?units.origins:n===8?units.timing:units.episode;
 const code=mod===units.episode?piece(mod.src,n):mod.src;
 const bridge=mod===units.episode?piece(mod.bridge,n):mod.bridge;
 const both=[code,bridge].filter(Boolean).join("\n\n");
 const source=$("src-"+n);
 const raw=both+(n===8?"\n\n"+mod.tests:"");
 if(source.textContent!==raw)source.innerHTML=codePaint.html(raw);
 const probe=(title,description,detail,log="")=>'<details class="wb-result"><summary>'+esc(title)+'</summary><p>'+esc(description)+'</p><pre tabindex="0">'+codePaint.html(detail)+'</pre>'+(log?'<pre class="diagnostic" tabindex="0">'+esc(log)+'</pre>':'')+'</details>';
 if(n===3){
   const m=liveMask();
   const table=["headline","fallbackTitle","bodyText","sidebar"].map((input,i)=>{
     const predicted=!!origins.allows(m,i),r=mod.probes[m*4+i],accepted=r.outcome==="ok";
     const note=r.outcome==="LenderKilled"?"This form is refused during lowering. The compiler cannot rule out use of a borrowed value after a change. The per-field model is more permissive here.":accepted?"This exact variant passed blood check.":"The named source is still borrowed at the attempted edit.";
     return probe(input+"   ·   model "+(predicted?"allows":"blocks")+"   /   compiler "+(accepted?"accepts":"refuses")+(accepted!==predicted?"   •   differs":""),note,mod.src+"\n\n"+r.source,r.log);
   });
   const differences=mod.probes.filter((r,i)=>Boolean(origins.allows(Math.floor(i/4),i%4))!==(r.outcome==="ok")).length;
   dst.innerHTML='<b>'+mod.probes.length+' saved compiler checks · '+differences+' differences</b><p>Select a row for its source and compiler response. Try keeping just the title live, then inspect bodyText. This is a result for this program and version.</p>'+table.join("");
 }else if(n===4){
   const counts=["config","report","notes"].map(k=>Number(segValue("l4-"+k)));
   dst.innerHTML="<b>Linear handle checks</b><p>Reading a handle is allowed. Closing it transfers ownership. Even in the affine comparison, these checks use Blood’s linear type.</p>"+counts.map((count,i)=>{
     const k=["config","report","notes"][i]+".txt";
     const saved=mod.diagnostics[count===0?"unused":"twice"];
     if(count===1)return probe(k+" · closed once · Wasm returned "+ep.consume(i+1),"The handle is consumed once. Its numeric ID survives.",code);
     return probe(k+" · "+(count?"use_after_move":"linear_not_consumed")+" · saved check","This variant failed before it could run.",code+"\n\n"+saved.snippet,saved.output);
   }).join("");
 }else if(n===5){
   const key=segValue("l5-clock")==="live"?"sample":"fixed",calls=Number($("l5-calls").value);
   dst.innerHTML="<b>Executed in Wasm</b> &nbsp; "+key+"("+fmt(calls,0)+") = <strong>"+fmt(ep[key](calls),0)+"</strong><p>The function adds "+fmt(calls,0)+" readings of "+ep[key](1)+". This total comes from the compiled function. Optimizations can change the amount of work performed.</p>";
 }else if(n===7){
   const op=["upper","size","rev"].indexOf(segValue("l7-fn")),a=[0,1,2].map(i=>wordAt(op,1,i)),b=[0,1,2].map(i=>wordAt(op,2,i));
   dst.innerHTML="<b>"+(JSON.stringify(a)===JSON.stringify(b)?"Both paths agree":"Check the two paths")+"</b> &nbsp; "+esc(a.join(" · "));
 }else if(n===8){
   if(!dst.childElementCount)dst.innerHTML="<b>Verified with blood test --engine vm</b><p>The second task slept for 5 virtual milliseconds and won against the first at 50. This saved test result is independent of the adjustable model above. See the race test in the source.</p>";
 }else dst.hidden=true;
}

if(boot()){
/* ---------- Lab 1: build effort ---------- */
(function () {
  const blocks = [
    { key: "parser", name: "parser", solo: 10 },
    { key: "checker", name: "type checker", solo: 16 },
    { key: "codegen", name: "code generation", solo: 12 },
    { key: "stdlib", name: "standard library", solo: 20 },
    { key: "tooling", name: "tooling and tests", solo: 10 },
  ];
  function render(initial) {
    let solo = 0, agents = 0, maxAgent = 0, maxName = "";
    const rows = blocks.map(b => {
      const sp = parseFloat($("l1-" + b.key).value);
      $("l1-" + b.key + "-out").textContent = fmt(sp) + "×";
      const aw = ep.effort(b.solo,sp);
      solo += b.solo; agents += aw;
      if (aw > maxAgent) { maxAgent = aw; maxName = b.name; }
      return { ...b, sp, aw };
    });
    const review = parseFloat($("l1-review").value);
    $("l1-review-out").textContent = fmt(review) + " wk";
    const withReview = agents + review;
    const maxSolo = Math.max(...blocks.map(b => b.solo));
    $("l1-code").innerHTML = rows.map(r =>
      esc(r.name.padEnd(19)) + " solo " + String(r.solo).padStart(2) + " wk   ÷ " + fmt(r.sp).padStart(4) + "×   = <span class=\"hl\">" + fmt(r.aw, 2) + " wk</span> with agents"
    ).join("\n") + "\n\ntotal solo          = " + fmt(solo) + " person-weeks\ntotal with agents   = <span class=\"hl\">" + fmt(agents, 2) + "</span> person-weeks"
      + "\nhuman review        = " + fmt(review) + " weeks\nratio               = " + fmt(solo) + " / " + fmt(withReview, 2) + " = <span class=\"hl\">" + fmt(solo / withReview, 1) + " to 1</span>";
    $("l1-bars").innerHTML = rows.map(r =>
      '<div class="bar-row"><span>' + esc(r.name) + '</span><div class="bar-track"><div class="bar-fill alt" style="width:' + (100 * r.solo / maxSolo) + '%"></div></div><span class="bar-val">' + r.solo + ' solo</span></div>'
      + '<div class="bar-row"><span></span><div class="bar-track"><div class="bar-fill" style="width:' + (100 * r.aw / maxSolo) + '%"></div></div><span class="bar-val">' + fmt(r.aw, 2) + ' ag.</span></div>'
    ).join("");
    metrics("l1-metrics", [["Solo", fmt(solo) + " wk"], ["With agents", fmt(agents, 2) + " wk"], ["+ review", fmt(withReview, 2) + " wk"], ["Ratio", fmt(solo / withReview, 1) + " : 1"]]);
    const share = withReview > 0 ? Math.round(100 * review / withReview) : 0;
    verdict("l1-verdict", "Largest remaining agent-assisted block: " + maxName + " (" + fmt(maxAgent, 2) + " wk). "
      + (review > 0 ? "Human review is " + share + "% of the remaining time, so decisions become the bottleneck." : "Add review weeks to see judgment become the bottleneck.")
      + " All inputs are assumed.", review > 0 && share >= 40 ? "warn" : "ok");
    bump(1, initial);
  }
  onInput(blocks.map(b => "l1-" + b.key).concat(["l1-review"]), () => render(false));
  bindPresets("l1-presets", (p) => {
    const set = (o) => { for (const k in o) $("l1-" + k).value = o[k]; };
    if (p === "course") set({ parser: 10, checker: 8, codegen: 8, stdlib: 13.3, tooling: 10, review: 0 });
    if (p === "checker5") set({ parser: 10, checker: 3.2, codegen: 8, stdlib: 13.3, tooling: 10 });
    if (p === "slow") set({ parser: 2, checker: 2, codegen: 2, stdlib: 2, tooling: 2 });
    if (p === "fast") set({ parser: 20, checker: 20, codegen: 20, stdlib: 20, tooling: 20 });
    render(false);
  });
  render(true);
})();

/* ---------- Lab 2: modifier order linter ---------- */
(function () {
  const course = ["mapParWithTimeout", "mapWithTimeoutPar", "foldPar", "foldWithInitial", "foldWithInitialPar", "collectParWithLimit"];
  const drift = course.concat(["fetchWithRetryPar", "parseAll", "sortWithParLimit"]);
  let names = course.slice();
  function mods(name) {
    const found = [];
    const re = /(Par|With)/g; let m;
    while ((m = re.exec(name))) {
      const end = m.index + m[1].length;
      const next = name[end];
      if (next && next === next.toLowerCase() && /[a-z]/.test(next)) continue; // Parse, Within: not a modifier
      found.push(m[1]);
    }
    return found;
  }
  function render(initial) {
    const order = segValue("l2-order");
    const enforce = $("l2-enforce").checked;
    const first = order === "pw" ? "Par" : "With", second = order === "pw" ? "With" : "Par";
    let pass = 0, fail = 0, driftCount = 0;
    const rows = names.map(n => {
      const ms = mods(n);
      let bad = false, seen=false;
      for(const mod of ms){
        if(!ep.order((seen?2:0)+(mod===first?1:0))) bad=true;
        if(mod===second) seen=true;
      }
      let kind, label, why;
      if (!bad) { pass++; kind = "ok"; label = "✓ pass"; why = ms.length ? "modifiers: " + ms.join(" → ") : "no modifiers"; }
      else if (enforce) { fail++; kind = "bad"; label = "✕ fail"; why = second + " comes before " + first + "; expected " + first + " before " + second; }
      else { driftCount++; pass++; kind = "warn"; label = "! drift"; why = "breaks the order, but nothing enforces it"; }
      return '<li class="trow"><span>' + badge(kind, label) + '</span><span class="nm">' + esc(n) + '</span>'
        + (names.length > 0 ? '<button type="button" class="chip" data-remove="' + esc(n) + '" aria-label="Remove ' + esc(n) + '">×</button>' : '')
        + '<span class="why">' + esc(why) + '</span></li>';
    });
    $("l2-rows").innerHTML = rows.join("") || '<li class="trow"><span class="why">No names. Add one above.</span></li>';
    $("l2-code").innerHTML =
      '<span class="cm">// canonical order chosen above</span>\nrule: <span class="hl">' + first + '</span> must come before <span class="hl">' + second + '</span>\n'
      + 'enforced: ' + (enforce ? '<span class="ok">yes, violations are rejected</span>' : '<span class="bad">no, violations only warn</span>') + '\n\n'
      + 'function check(modifiers) {\n  const i = modifiers.indexOf("' + first + '");\n  const j = modifiers.indexOf("' + second + '");\n  if (i !== -1 &amp;&amp; j !== -1 &amp;&amp; j &lt; i)\n    return enforced ? "fail" : "drift";\n  return "pass";\n}';
    metrics("l2-metrics", [["Names", names.length], ["Accepted", pass], ["Rejected", fail], ["Drift", driftCount]]);
    if (!enforce) verdict("l2-verdict", driftCount ? driftCount + " name(s) break the order and still pass. A rule nobody enforces removes no choices." : "Enforcement is off. Every name passes, whatever its order.", "warn");
    else verdict("l2-verdict", fail ? fail + " of " + names.length + " names rejected: " + second + " appears before " + first + "." : "All " + names.length + " names follow " + first + " before " + second + ".", fail ? "bad" : "ok");
    bump(2, initial);
  }
  bindSeg("l2-order", () => render(false));
  $("l2-enforce").addEventListener("change", () => render(false));
  function add() {
    const v = $("l2-input").value.trim();
    if (!v) return;
    names.push(v.replace(/[^\w]/g, "").slice(0, 40)); $("l2-input").value = ""; render(false);
  }
  $("l2-add").addEventListener("click", add);
  $("l2-input").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } });
  $("l2-rows").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-remove]"); if (!b) return;
    const i = names.indexOf(b.dataset.remove); if (i >= 0) names.splice(i, 1); render(false);
  });
  bindPresets("l2-presets", (p) => {
    if (p === "course" || p === "reset") names = course.slice();
    if (p === "drift") names = drift.slice();
    if (p === "reset") { setSeg("l2-order", "pw"); $("l2-enforce").checked = true; }
    render(false);
  });
  render(true);
})();

/* ---------- Lab 3: origins ---------- */
(function () {
  const fields = { title: ["headline", "fallbackTitle"], body: ["bodyText"] };
  const inputs = ["headline", "fallbackTitle", "bodyText", "sidebar"];
  function render(initial) {
    const live = [];
    if ($("l3-title").checked) live.push("title");
    if ($("l3-body").checked) live.push("body");
    const coarse = $("l3-coarse").checked;
    let acc = 0, rej = 0, diff = 0;
    const rows = inputs.map(inp => {
      const blockers = live.filter(f => fields[f].includes(inp));
      const fine = !!origins.allows(liveMask(),inputs.indexOf(inp));
      const coarseOk = live.length === 0 || !Object.values(fields).some(os => os.includes(inp));
      if (fine) acc++; else rej++;
      if (coarse && fine !== coarseOk) diff++;
      const why = fine ? "no live field carries its origin" : "live field " + blockers.join(", ") + " carries its origin";
      let extra = "";
      if (coarse) extra = ' · one struct lifetime: ' + (coarseOk ? "accept" : "reject") + (fine !== coarseOk ? " (stricter than needed)" : "");
      return '<li class="trow"><span>' + badge(fine ? "ok" : "bad", fine ? "✓ accept" : "✕ reject") + '</span><span class="nm">borrow ' + inp + ' mutably</span><span></span><span class="why">' + esc(why + extra) + '</span></li>';
    });
    $("l3-rows").innerHTML = rows.join("");
    $("l3-code").innerHTML =
      '<span class="cm">// inferred from the body of makeView</span>\nstruct View {\n  title: origins { <span class="hl">headline</span>, <span class="hl">fallbackTitle</span> }' + (live.includes("title") ? '   <span class="ok">live</span>' : '   <span class="cm">dead</span>')
      + '\n  body:  origins { <span class="hl">bodyText</span> }' + (live.includes("body") ? '              <span class="ok">live</span>' : '              <span class="cm">dead</span>') + '\n}\n\nlive fields: ' + (live.length ? live.join(", ") : "none")
      + '\nrule: reject a mutable borrow of an input\n      if any live field carries its origin.'
      + (coarse ? '\ncoarse rule: reject if any live field exists\n      and the input is an origin of any field.' : '');
    metrics("l3-metrics", [["Live fields", live.length], ["Accepted", acc], ["Rejected", rej], ["Origin links", 3]]);
    if (coarse) verdict("l3-verdict", diff ? diff + " borrow(s) accepted by per-field origins would be rejected by one lifetime for the whole struct." : "Here the two rules agree. Make only one field live to see the difference.", diff ? "warn" : "");
    else verdict("l3-verdict", live.length ? "Live fields decide each borrow: " + rej + " rejected, " + acc + " accepted." : "No field is live, so every mutable borrow is accepted.", "ok");
    bump(3, initial);
  }
  ["l3-title", "l3-body", "l3-coarse"].forEach(id => $(id).addEventListener("change", () => render(false)));
  bindPresets("l3-presets", (p) => {
    $("l3-title").checked = p === "both" || p === "title";
    $("l3-body").checked = p === "both" || p === "body";
    render(false);
  });
  render(true);
})();

/* ---------- Lab 4: linear resources ---------- */
(function () {
  const handles = ["config", "report", "notes"];
  function render(initial) {
    const rule = segValue("l4-rule");
    let rejected = 0, leaks = 0;
    const rows = handles.map(h => {
      const uses = parseInt(segValue("l4-" + h), 10);
      const states = ["unused"];
      for (let i = 1; i <= uses; i++) states.push(i === 1 ? "closed once" : "closed again");
      let ok=!!ep.valid(uses,rule==="linear"), why;
      if (uses > 1) { why = "used " + uses + " times: a second use is rejected"; }
      else if (uses === 0 && rule === "linear") { why = "never used: linear requires exactly one use"; leaks++; }
      else if (uses === 0) { why = "never used: affine allows it, and the handle leaks"; leaks++; }
      else { why = "used exactly once"; }
      if (!ok) rejected++;
      const chain = states.map((s, i) => '<span class="chip-item' + (i === states.length - 1 ? " hot" : "") + '">' + esc(s) + '</span>').join(' → ');
      return '<li class="trow"><span>' + badge(ok ? (uses === 0 ? "warn" : "ok") : "bad", ok ? (uses === 0 ? "! leak" : "✓ accept") : "✕ reject") + '</span><span class="nm">' + h + '.txt</span><span></span><span class="why"><span class="chips" style="display:inline-flex">' + chain + '</span><br>' + esc(why) + '</span></li>';
    });
    $("l4-rows").innerHTML = rows.join("");
    $("l4-code").innerHTML = 'rule = <span class="hl">' + rule + '</span>   <span class="cm">// ' + (rule === "linear" ? "exactly one use on every path" : "at most one use; zero is allowed") + '</span>\n\n'
      + handles.map(h => { const u = segValue("l4-" + h); return h.padEnd(8) + '.txt  uses = <span class="hl">' + u + '</span>  -> ' + (ep.valid(Number(u),rule==="linear") ? '<span class="ok">accept</span>' : '<span class="bad">reject</span>') + (u === "0" && rule === "affine" ? ' <span class="cm">(leak)</span>' : ''); }).join("\n")
      + '\n\ncheck(uses, rule):\n  uses > 1                 -> reject\n  uses == 0 &amp;&amp; rule == linear -> reject\n  otherwise                -> accept';
    metrics("l4-metrics", [["Rule", rule], ["Rejected", rejected], ["Leaks", leaks], ["Accepted", 3 - rejected]]);
    verdict("l4-verdict", rejected ? "Program rejected: " + rejected + " handle(s) break the " + rule + " rule." : (leaks ? "Program accepted, but " + leaks + " handle(s) leak because affine permits zero uses." : "Program accepted: every handle is used exactly once."), rejected ? "bad" : (leaks ? "warn" : "ok"));
    bump(4, initial);
  }
  handles.forEach(h => bindSeg("l4-" + h, () => render(false)));
  bindSeg("l4-rule", () => render(false));
  bindPresets("l4-presets", (p) => {
    if (p === "course") { setSeg("l4-config", "0"); setSeg("l4-report", "2"); setSeg("l4-notes", "1"); setSeg("l4-rule", "linear"); }
    if (p === "clean") handles.forEach(h => setSeg("l4-" + h, "1"));
    if (p === "leak") handles.forEach(h => setSeg("l4-" + h, "0"));
    render(false);
  });
  render(true);
})();

/* ---------- Lab 5: effects ---------- */
(function () {
  function render(initial) {
    const clock = segValue("l5-clock");
    const mech = segValue("l5-mech");
    const calls = parseInt($("l5-calls").value, 10);
    $("l5-calls-out").textContent = fmt(calls, 0);
    const t = clock === "live" ? ep.sample(1) : ep.fixed(1);
    const lookups = mech === "dict" ? calls : 0;
    const copies = mech === "dict" ? 1 : 2;
    const impl = clock === "live" ? "sampleNow" : "testNow";
    if (mech === "dict") {
      $("l5-code").innerHTML = '<span class="cm">// one binary, clock passed at runtime</span>\nfn stamp(<span class="hl">clock: Clock</span>, label) {\n  label + "@" + <span class="hl">clock.now()</span>   <span class="cm">// lookup through the dictionary</span>\n}\n\nentry: run(stamp, <span class="hl">' + impl + '</span>)\nresult: "job@' + t + '"';
    } else {
      $("l5-code").innerHTML = '<span class="cm">// specialized at compile time for ' + impl + '</span>\nfn stamp_' + clock + '(label) {\n  label + "@" + <span class="hl">' + t + '</span>   <span class="cm">// direct, ' + impl + ' inlined</span>\n}\n\nentry: run(stamp_' + clock + ')\nresult: "job@' + t + '"\n<span class="cm">// the other clock uses a different entry point</span>';
    }
    const trace = [];
    trace.push('<li class="trow"><span>' + badge("info", "entry") + '</span><span class="nm">provide ' + impl + '</span><span></span></li>');
    if (mech === "dict") {
      trace.push('<li class="trow"><span>' + badge("idle", "build") + '</span><span class="nm">compile stamp once, keep clock parameter</span><span></span></li>');
      trace.push('<li class="trow"><span>' + badge("warn", "runtime") + '</span><span class="nm">' + fmt(calls, 0) + ' call(s) × 1 dictionary lookup</span><span>' + badge("warn", fmt(lookups, 0) + " lookups") + '</span></li>');
    } else {
      trace.push('<li class="trow"><span>' + badge("info", "build") + '</span><span class="nm">copy stamp for ' + impl + ', inline now()</span><span>' + badge("info", "1 copy") + '</span></li>');
      trace.push('<li class="trow"><span>' + badge("ok", "runtime") + '</span><span class="nm">' + fmt(calls, 0) + ' direct call(s), no lookup</span><span>' + badge("ok", "0 lookups") + '</span></li>');
    }
    trace.push('<li class="trow"><span>' + badge("ok", "output") + '</span><span class="nm">"job@' + t + '"</span><span></span></li>');
    $("l5-rows").innerHTML = trace.join("");
    metrics("l5-metrics", [["Runtime lookups", fmt(lookups, 0)], ["Modeled versions", copies], ["Wasm module", 1], ["Result", "job@" + t]]);
    verdict("l5-verdict", mech === "dict"
      ? "Dictionary passing: " + fmt(lookups, 0) + " lookup(s) at runtime, and one binary can serve both clocks."
      : "Compile-time selection: no provider lookup in this model. The two providers can share a single compiled module.", mech === "dict" ? "" : "ok");
    bump(5, initial);
  }
  bindSeg("l5-clock", () => render(false));
  bindSeg("l5-mech", () => render(false));
  $("l5-calls").addEventListener("input", () => render(false));
  bindPresets("l5-presets", (p) => {
    if (p === "course") { $("l5-calls").value = 2; setSeg("l5-clock", "live"); }
    if (p === "loop") $("l5-calls").value = 1000;
    if (p === "million") $("l5-calls").value = 10000;
    render(false);
  });
  render(true);
})();

/* ---------- Lab 6: copies and stages ---------- */
(function () {
  let stage = 0;
  const stagesWhole = ["Parse", "Type check", "Collect concrete uses", "Monomorphize once", "Emit binary"];
  const stagesCrate = ["Parse", "Type check", "Monomorphize each crate", "Link crates", "Emit binary"];
  function render(initial) {
    const crates = +$("l6-crates").value, helpers = +$("l6-helpers").value, combos = +$("l6-combos").value, bytes = +$("l6-bytes").value;
    $("l6-crates-out").textContent = crates; $("l6-helpers-out").textContent = helpers; $("l6-combos-out").textContent = combos; $("l6-bytes-out").textContent = bytes + " B";
    const share = $("l6-share").checked;
    const distinct = ep.copies(1,helpers,combos);
    const perCrate = ep.copies(share?crates:1,helpers,combos);
    const whole = distinct;
    const strat = segValue("l6-strategy");
    const stages = strat === "whole" ? stagesWhole : stagesCrate;
    stage = Math.min(stage, stages.length - 1);
    $("l6-stages").innerHTML = stages.map((s, i) => '<span class="stage' + (i === stage ? " cur" : "") + '">' + (i + 1) + ". " + esc(s) + '</span>' + (i < stages.length - 1 ? '<span aria-hidden="true">→</span>' : '')).join("");
    const copiesNow = strat === "whole" ? whole : perCrate;
    $("l6-code").innerHTML =
      'crates = <span class="hl">' + crates + '</span>, helpers = <span class="hl">' + helpers + '</span>, combos = <span class="hl">' + combos + '</span>\n'
      + 'distinct specializations = helpers × combos = ' + distinct + '\n\n'
      + 'per-crate copies    = ' + (share ? 'crates × distinct = ' + crates + ' × ' + distinct : 'each combo in one crate = ') + ' = <span class="hl">' + perCrate + '</span>\n'
      + 'whole-program copies = distinct = <span class="hl">' + whole + '</span>\n\n'
      + 'assumed bytes: ' + perCrate + ' × ' + bytes + ' = ' + fmt(perCrate * bytes, 0) + ' B   vs   ' + whole + ' × ' + bytes + ' = ' + fmt(whole * bytes, 0) + ' B\n'
      + '<span class="cm">// stage ' + (stage + 1) + ': ' + esc(stages[stage]) + (stage >= 3 ? ' -> ' + copiesNow + ' copies so far' : ' -> 0 copies so far') + '</span>';
    const maxB = Math.max(perCrate, whole) * bytes || 1;
    $("l6-bars").innerHTML =
      '<div class="bar-row"><span>Per crate</span><div class="bar-track"><div class="bar-fill alt" style="width:' + (100 * perCrate * bytes / maxB) + '%"></div></div><span class="bar-val">' + fmt(perCrate * bytes, 0) + ' B</span></div>'
      + '<div class="bar-row"><span>Whole program</span><div class="bar-track"><div class="bar-fill" style="width:' + (100 * whole * bytes / maxB) + '%"></div></div><span class="bar-val">' + fmt(whole * bytes, 0) + ' B</span></div>';
    metrics("l6-metrics", [["Per-crate copies", perCrate], ["Whole-program copies", whole], ["Duplication", fmt(perCrate / whole, 1) + "×"], ["Stage", (stage + 1) + " / " + stages.length]]);
    verdict("l6-verdict", perCrate === whole
      ? "Both strategies make " + whole + " copies. With no duplication across crates, whole-program compilation saves nothing here."
      : "Per-crate generation repeats copies: " + perCrate + " versus " + whole + ", a " + fmt(perCrate / whole, 1) + "× duplication on assumed inputs. Copy counts are not a byte measurement of Blood or Rust.", perCrate === whole ? "warn" : "ok");
    bump(6, initial);
  }
  onInput(["l6-crates", "l6-helpers", "l6-combos", "l6-bytes"], () => render(false));
  $("l6-share").addEventListener("change", () => render(false));
  bindSeg("l6-strategy", () => render(false));
  $("l6-next").addEventListener("click", () => { stage = (stage + 1) % 5; render(false); });
  $("l6-prev").addEventListener("click", () => { stage = (stage + 4) % 5; render(false); });
  bindPresets("l6-presets", (p) => {
    if (p === "course") { $("l6-crates").value = 4; $("l6-helpers").value = 3; $("l6-combos").value = 2; $("l6-bytes").value = 100; $("l6-share").checked = true; }
    if (p === "one") $("l6-crates").value = 1;
    if (p === "big") { $("l6-combos").value = 6; $("l6-helpers").value = 8; }
    render(false);
  });
  render(true);
})();

/* ---------- Lab 7: map then flatten ---------- */
(function () {
  const groups = [["ada", "grace"], ["edsger"]];
  let stage = 2, timer = null;
  const show = v=>JSON.stringify(v);
  function render(initial) {
    const key=segValue("l7-fn"), op=["upper","size","rev"].indexOf(key);
    const fn={label:["uppercase","append group size","reverse letters"][op]};
    const words=stage=>[0,1,2].map(i=>wordAt(op,stage,i));
    const intermediate=words(0),mapped=[intermediate.slice(0,2),[intermediate[2]]];
    const flat=words(1),fused=words(2);
    const stages = [
      ["Input", groups, "2 groups, 3 strings"],
      ["After map (" + fn.label + ")", mapped, "still nested: map changes values, not shape"],
      ["After flatten", flat, "one level of nesting removed"],
    ];
    $("l7-rows").innerHTML = stages.map((s, i) => '<li class="trow"' + (i === stage ? ' style="border-color:var(--green);background:var(--mint)"' : '') + '><span>' + badge(i === stage ? "ok" : "idle", "stage " + i) + '</span><span class="nm">' + esc(s[0]) + ': ' + esc(show(s[1])) + '</span><span></span><span class="why">' + esc(s[2]) + '</span></li>').join("");
    $("l7-code").innerHTML =
      'groups = ' + esc(show(groups)) + '\n\n<span class="cm">// bundled name</span>\ngroups.flatMap(g =&gt; g.map(' + fn.label.replace(/ /g, "_") + '))\n\n<span class="cm">// split into orthogonal primitives</span>\nmapped = groups.map(g =&gt; g.map(' + fn.label.replace(/ /g, "_") + '))\n       = <span class="' + (stage >= 1 ? "hl" : "") + '">' + esc(show(mapped)) + '</span>\nresult = flatten(mapped)\n       = <span class="' + (stage >= 2 ? "hl" : "") + '">' + esc(show(flat)) + '</span>\n\n<span class="cm">// law: flatten(map(map(f))) == flatMap(f)</span>\nfused check: ' + (show(fused) === show(flat) ? '<span class="ok">equal ✓</span>' : '<span class="bad">differ ✕</span>');
    const cur = stages[stage][1];
    metrics("l7-metrics", [["Stage", stage + " of 2"], ["Groups", stage < 2 ? cur.length : 1], ["Strings", stage < 2 ? cur.reduce((a, g) => a + g.length, 0) : cur.length], ["Nesting", stage < 2 ? 2 : 1]]);
    verdict("l7-verdict", stage === 0 ? "Input: two nested groups." : stage === 1 ? "Map (" + fn.label + ") changed every string and kept the nesting." : "Flatten removed one level of nesting. The bundled flatMap is exactly these two steps.", "ok");
    bump(7, initial);
  }
  bindSeg("l7-fn", () => render(false));
  $("l7-next").addEventListener("click", () => { stage = Math.min(2, stage + 1); render(false); });
  $("l7-prev").addEventListener("click", () => { stage = Math.max(0, stage - 1); render(false); });
  $("l7-play").addEventListener("click", () => {
    clearInterval(timer); stage = 0; render(false);
    timer = setInterval(() => { if (stage >= 2) { clearInterval(timer); return; } stage++; render(false); }, 700);
  });
  bindPresets("l7-presets", (p) => { stage = p === "input" ? 0 : p === "mapped" ? 1 : 2; render(false); });
  render(true);
})();

/* ---------- Lab 8: race ---------- */
(function () {
  let now = 0, timer = null;
  function model() {
    const a = +$("l8-fast").value, b = +$("l8-slow").value;
    const cancel = $("l8-cancel").checked, obey = $("l8-obey").checked;
    const winner = timing.winner(a,b)===1 ? "A" : "B";
    const winT=timing.finish(a,b,1), loseT=timing.finish(a,b,0);
    const loserStops = timing.finish(a,b,cancel && obey);
    const scopeEnd = loserStops; // scope waits for children unless they stop on cancel
    return { a, b, cancel, obey, winner, winT, loseT, loserStops, scopeEnd, end: Math.max(a, b) };
  }
  function render(initial) {
    const m = model();
    $("l8-fast-out").textContent = m.a + " ms"; $("l8-slow-out").textContent = m.b + " ms";
    const scale = Math.max(m.a, m.b, 1);
    const loser = m.winner === "A" ? "B" : "A";
    function bar(name, resp) {
      const isWinner = name === m.winner && m.a !== m.b || (m.a === m.b && name === "A");
      const stop = isWinner ? resp : m.loserStops;
      const cls = isWinner ? "win" : (m.cancel && m.obey ? "cancel" : (stop > m.winT ? "late" : ""));
      return '<div class="tl-row"><span>Provider ' + name + (isWinner ? " (wins)" : "") + '</span><div class="tl-track"><div class="tl-bar ' + cls + '" style="left:0;width:' + (100 * stop / scale) + '%"></div><div class="tl-now" style="left:' + (100 * Math.min(now, scale) / scale) + '%"></div></div></div>';
    }
    $("l8-timeline").innerHTML = bar("A", m.a) + bar("B", m.b) + '<div class="tl-row"><span></span><span class="why" style="color:var(--muted)">0 ms to ' + scale + ' ms · marker at t = ' + Math.round(now) + ' ms</span></div>';
    const rows = [];
    const ev = (t, kind, text) => { if (now >= t) rows.push('<li class="trow"><span>' + badge(kind[0], kind[1]) + '</span><span class="nm">t=' + Math.round(t) + ' ms · ' + esc(text) + '</span><span></span></li>'); };
    ev(0, ["info", "scope"], "scope starts providers A and B");
    if (m.a === m.b) ev(m.winT, ["ok", "tie"], "both finish together; A taken as result");
    else ev(m.winT, ["ok", "wins"], "provider " + m.winner + " returns first");
    if (m.a !== m.b && m.cancel) ev(m.winT, ["warn", "cancel"], "scope asks provider " + loser + " to cancel");
    if (m.a !== m.b) {
      if (m.cancel && m.obey) ev(m.winT, ["ok", "stopped"], "provider " + loser + " observes cancellation and stops");
      else ev(m.loseT, ["bad", m.cancel ? "ignored" : "late"], "provider " + loser + " finishes its work" + (m.cancel ? " after ignoring cancellation" : " because nobody cancelled it"));
    }
    ev(m.scopeEnd, ["info", "return"], "scope returns the result of " + m.winner);
    $("l8-rows").innerHTML = rows.join("");
    $("l8-code").innerHTML =
      'providerA = ' + m.a + ' ms, providerB = ' + m.b + ' ms\ncancelLosers = <span class="hl">' + m.cancel + '</span>, loserObserves = <span class="hl">' + m.obey + '</span>\n\n'
      + 'winner      = ' + m.winner + ' at ' + m.winT + ' ms\nloser stops = <span class="hl">' + m.loserStops + ' ms</span>\nscope ends  = ' + m.scopeEnd + ' ms\nsaved wait  = <span class="hl">' + (m.loseT - m.loserStops) + ' ms</span>';
    const done = now >= m.end;
    metrics("l8-metrics", [["Clock", Math.round(now) + " ms"], ["Winner", now >= m.winT ? m.winner : "–"], ["Loser stops", m.loserStops + " ms"], ["Saved", (m.loseT - m.loserStops) + " ms"]]);
    if (m.a === m.b) verdict("l8-verdict", "Both providers answer at the same time. There is no loser to cancel.", "");
    else if (m.cancel && m.obey) verdict("l8-verdict", "Clean race: " + m.winner + " wins at " + m.winT + " ms and the loser stops there, saving " + (m.loseT - m.loserStops) + " ms.", "ok");
    else if (m.cancel && !m.obey) verdict("l8-verdict", "The scope asks the loser to cancel, but the loser ignores it and runs until " + m.loseT + " ms. Cancellation saves work only when the loser obeys.", "bad");
    else verdict("l8-verdict", "Nobody cancels the loser. It keeps running until " + m.loseT + " ms, after " + m.winner + " already won at " + m.winT + " ms. This comparison disables cancellation.", "warn");
    bump(8, initial);
    return done;
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart(play) {
    stop(); now = 0; render(false);
    if (play) {
      const m = model();
      timer = setInterval(() => { now += Math.max(1, m.end / 40); if (now >= m.end) { now = m.end; stop(); } render(false); }, 50);
    }
  }
  onInput(["l8-fast", "l8-slow"], () => { stop(); now = model().end; render(false); });
  ["l8-cancel", "l8-obey"].forEach(id => $(id).addEventListener("change", () => { stop(); now = model().end; render(false); }));
  $("l8-play").addEventListener("click", () => restart(true));
  $("l8-reset").addEventListener("click", () => restart(false));
  $("l8-step").addEventListener("click", () => {
    stop();
    const m = model();
    const points = [...new Set([0, m.winT, m.loserStops, m.loseT, m.end])].sort((x, y) => x - y);
    const next = points.find(p => p > now + 0.001);
    now = next === undefined ? 0 : next;
    render(false);
  });
  bindPresets("l8-presets", (p) => {
    if (p === "course") { $("l8-fast").value = 5; $("l8-slow").value = 50; $("l8-cancel").checked = true; $("l8-obey").checked = true; }
    if (p === "close") { $("l8-fast").value = 40; $("l8-slow").value = 45; }
    if (p === "long") { $("l8-slow").value = 100; }
    stop(); now = model().end; render(false);
  });
  now = model().end;
  render(true);
})();

/* ---------- Lab 9: names and mutation ---------- */
(function () {
  let steps = ["mutate", "pass-out", "mutate"];
  const files = {
    a: { name: "parser", short: "Error", imp: "use core::parse::Error;", qual: "core::parse::Error", resolves: "core::parse::Error" },
    b: { name: "network", short: "Error", imp: "use net::http::Error;", qual: "net::http::Error", resolves: "net::http::Error" },
    c: { name: "storage", short: "Error", imp: "use db::Error as StorageError;", qual: "db::Error", resolves: "db::Error" },
  };
  const labels = { "mutate": "Mutate the value", "pass-out": "Pass the value out", "declare-shared": "Declare shared" };
  function render(initial) {
    const style = segValue("l9-style");
    const f = {...files[segValue("l9-file")]};
    if (style!=="imports") f.qual=f.qual.replaceAll("::",".");
    if (style === "imports") {
      $("l9-code").innerHTML = '<span class="cm">// ' + f.name + '.bl</span>\n<span class="hl">' + esc(f.imp) + '</span>\n\nfn handle(e: <span class="hl">' + (f.name === "storage" ? "StorageError" : "Error") + '</span>) { ... }\n\n<span class="cm">// reader must scroll up to resolve the short name</span>\n' + (f.name === "storage" ? "StorageError" : "Error") + ' -> ' + f.resolves + '   <span class="cm">(1 import lookup)</span>';
    } else {
      $("l9-code").innerHTML = '<span class="cm">// ' + f.name + '.blood, no imports</span>\n\nfn handle(e: <span class="hl">' + esc(f.qual) + '</span>) { ... }\n\n<span class="cm">// the name carries its origin at the point of use</span>\n' + esc(f.qual) + ' -> ' + f.qual + '   <span class="ok">(0 lookups)</span>';
    }
    $("l9-steps").innerHTML = steps.map((s, i) => '<li><span class="badge idle">' + (i + 1) + '</span><span>' + esc(labels[s]) + '</span><span class="mv"><button type="button" data-mv="up" data-i="' + i + '" aria-label="Move step ' + (i + 1) + ' up"' + (i === 0 ? " disabled" : "") + '>↑</button><button type="button" data-mv="down" data-i="' + i + '" aria-label="Move step ' + (i + 1) + ' down"' + (i === steps.length - 1 ? " disabled" : "") + '>↓</button><button type="button" data-mv="del" data-i="' + i + '" aria-label="Remove step ' + (i + 1) + '">×</button></span></li>').join("") || '<li><span></span><span>No steps. Add one on the left.</span><span></span></li>';
    let passedOut = false, shared = false, failed = false, muts = 0;
    const rows = steps.map((s, i) => {
      let kind = "info", label = "·", why = "";
      if (s === "pass-out") { passedOut = true; label = "escapes"; why = "other code can now see the value"; }
      if (s === "declare-shared") { shared = true; label = "shared"; why = "shared mutation is announced"; }
      if (s === "mutate") {
        muts++;
        const permitted=ep.can_change(Number(passedOut)+2*Number(shared));
        if (!passedOut && permitted) { kind = "ok"; label = "✓ local"; why = "mutation stays inside this function"; }
        else if (permitted) { kind = "ok"; label = "✓ declared"; why = "passed out, but declared shared"; }
        else { kind = "bad"; label = "✕ reject"; why = "mutated after passing out without a shared declaration"; failed = true; }
      }
      return '<li class="trow"><span>' + badge(kind, label) + '</span><span class="nm">' + (i + 1) + ". " + esc(labels[s]) + '</span><span></span><span class="why">' + esc(why) + '</span></li>';
    });
    $("l9-rows").innerHTML = rows.join("") || '<li class="trow"><span class="why">No steps yet.</span></li>';
    const nameMsg = style === "imports" ? " With imports, reading " + f.name + " needs a trip to its import block to learn which Error this is." : " With qualified names, " + f.qual + " answers that question where it is used.";
    verdict("l9-verdict", (failed ? "Rejected: a mutation happens after the value was passed out and before any shared declaration." : (muts ? "Accepted: every mutation is either local or declared shared." : "No mutations to check.")) + nameMsg, failed ? "bad" : "ok");
    bump(9, initial);
  }
  bindSeg("l9-style", () => render(false));
  bindSeg("l9-file", () => render(false));
  document.querySelectorAll("#lab-9 [data-add]").forEach(b => b.addEventListener("click", () => { if (steps.length < 9) steps.push(b.dataset.add); render(false); }));
  $("l9-steps").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-mv]"); if (!b) return;
    const i = +b.dataset.i;
    if (b.dataset.mv === "del") steps.splice(i, 1);
    if (b.dataset.mv === "up" && i > 0) [steps[i - 1], steps[i]] = [steps[i], steps[i - 1]];
    if (b.dataset.mv === "down" && i < steps.length - 1) [steps[i + 1], steps[i]] = [steps[i], steps[i + 1]];
    render(false);
  });
  bindPresets("l9-presets", (p) => {
    if (p === "course") steps = ["mutate", "pass-out", "mutate"];
    if (p === "early") steps = ["pass-out", "mutate", "mutate"];
    if (p === "shared") steps = ["declare-shared", "pass-out", "mutate"];
    if (p === "clear") steps = [];
    render(false);
  });
  render(true);
})();

/* ---------- Lab 10: migration ---------- */
(function () {
  const sample = [
    ["result = oldFetch(url)", "rename"],
    ["error = oldError(message)", "rename"],
    ["value = oldFetch(otherUrl)", "rename"],
    ["plain = compute(value)", "same"],
    ["choice = retryPolicy(value)", "decide"],
    ["again = oldFetch(thirdUrl)", "rename"],
    ["log(plain)", "same"],
    ["limit = retryPolicy(limit)", "decide"],
    ["cached = oldFetch(cachedUrl)", "rename"],
    ["done = finish()", "same"],
  ];
  function render(initial) {
    const lines = +$("l10-lines").value, changed = +$("l10-changed").value, rules = +$("l10-rules").value, mins = +$("l10-mins").value;
    $("l10-lines-out").textContent = fmt(lines, 0); $("l10-changed-out").textContent = changed + "%"; $("l10-rules-out").textContent = rules + "%"; $("l10-mins-out").textContent = fmt(mins) + " min";
    const touched = ep.share(lines,changed);
    const decisions = ep.share(touched,100-rules);
    const rewritten = touched - decisions;
    const hours = decisions * mins / 60;
    const ruleShare = rules / 100;
    let renames = 0, decs = 0;
    const rows = sample.map(([src, kind], i) => {
      let out, k, label;
      if (kind === "rename") {
        if ((renames + 0.5) / 5 <= ruleShare || rules === 100) { out = src.replace("oldFetch", "fetch").replace("oldError", "error"); k = "ok"; label = "✓ rewritten"; }
        else { out = src + "   ?"; k = "warn"; label = "? decision"; }
        renames++;
      } else if (kind === "decide") {
        if (rules >= 90 && decs === 0) { out = src.replace("retryPolicy", "retry"); k = "ok"; label = "✓ rewritten"; }
        else { out = "decide: " + src; k = "warn"; label = "? decision"; }
        decs++;
      } else { out = src; k = "idle"; label = "· unchanged"; }
      return '<li class="trow"><span>' + badge(k, label) + '</span><span class="nm">' + esc(src) + '</span><span></span><span class="why">→ ' + esc(out) + '</span></li>';
    });
    $("l10-rows").innerHTML = rows.join("");
    $("l10-code").innerHTML =
      'rules:\n  oldFetch(x)  -&gt; fetch(x)\n  oldError(m)  -&gt; error(m)\n  retryPolicy  -&gt; <span class="cm">needs a decision when the new default differs</span>\n\n'
      + 'lines          = ' + fmt(lines, 0) + '\ntouched        = ' + fmt(touched, 0) + '  (' + changed + '%)\nby rules       = <span class="ok">' + fmt(rewritten, 0) + '</span>  (' + rules + '%)\nneed decisions = <span class="hl">' + fmt(decisions, 0) + '</span>\nreview time    = ' + fmt(decisions, 0) + ' × ' + fmt(mins) + ' min = <span class="hl">' + fmt(hours, 1) + ' hours</span>';
    metrics("l10-metrics", [["Touched lines", fmt(touched, 0)], ["Rewritten by rules", fmt(rewritten, 0)], ["Decisions", fmt(decisions, 0)], ["Review hours", fmt(hours, 1)]]);
    verdict("l10-verdict", decisions > rewritten
      ? "Decisions outnumber rule rewrites (" + fmt(decisions, 0) + " vs " + fmt(rewritten, 0) + "). The upgrade costs about " + fmt(hours, 1) + " hours of attention."
      : "Rules carry most of the change: " + fmt(rewritten, 0) + " lines rewritten, " + fmt(decisions, 0) + " decisions, about " + fmt(hours, 1) + " hours of review. Inputs are assumed.",
      decisions > rewritten ? "warn" : "ok");
    bump(10, initial);
  }
  onInput(["l10-lines", "l10-changed", "l10-rules", "l10-mins"], () => render(false));
  bindPresets("l10-presets", (p) => {
    $("l10-lines").value = 10000; $("l10-changed").value = 100; $("l10-mins").value = 2;
    $("l10-rules").value = p === "p95" ? 95 : p === "p80" ? 80 : 50;
    render(false);
  });
  render(true);
})();


}
/* ---------- course shell ---------- */
const KEY = "blood-course-progress-v1";
function loadState() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function saveState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
let state = loadState();
state.done = state.done || {};
state.answers = state.answers || {};

const pages = Array.from(document.querySelectorAll(".page"));
function pageFromHash() {
  const h = location.hash.slice(1).replace(/^lab-/, "lesson-");
  if (/^lesson-([1-9]|10)$/.test(h)) return h;
  return "overview";
}
function show(page, scroll) {
  pages.forEach(p => { p.hidden = p.dataset.page !== page; });
  document.querySelectorAll(".tab").forEach(t => {
    if (t.dataset.tab === page) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
  });
  const active = document.querySelector('.tab[aria-current="page"]');
  if (active) {
    const bar = active.parentElement;
    const left = active.offsetLeft - bar.clientWidth / 2 + active.clientWidth / 2;
    bar.scrollTo({ left: Math.max(0, left), behavior: "auto" });
  }
  const n = page.startsWith("lesson-") ? page.split("-")[1] : "";
  document.title = (n ? "Lesson " + n + " · " : "") + "Power in the Blood: Kit Langton (Happy Path Programming #128)";
  if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
  updateProgressUI();
}
function route(scroll) {
  const page=pageFromHash();show(page,scroll);
  if(/^#lab-(?:[1-9]|10)$/.test(location.hash)) requestAnimationFrame(()=>$(location.hash.slice(1))?.scrollIntoView({block:"start"}));
}
window.addEventListener("hashchange", () => route(true));

function updateProgressUI() {
  const doneCount = Object.keys(state.done).filter(k => state.done[k]).length;
  document.querySelectorAll(".tab[data-lesson]").forEach(t => {
    const d = !!state.done[t.dataset.lesson];
    t.classList.toggle("done", d);
    t.querySelector(".done-sr").textContent = d ? " (done)" : "";
  });
  document.querySelectorAll(".lesson-grid li[data-lesson]").forEach(li => {
    const d = !!state.done[li.dataset.lesson];
    li.classList.toggle("done", d);
    li.querySelector(".num").textContent = d ? "✓" : li.dataset.lesson;
    li.querySelector(".st").textContent = d ? "Done" : "";
  });
  document.querySelectorAll(".done-toggle").forEach(b => {
    const d = !!state.done[b.dataset.done];
    b.setAttribute("aria-pressed", d ? "true" : "false");
    b.querySelector(".done-label").textContent = d ? "Lesson done" : "Mark lesson done";
  });
  $("topProgress").textContent = doneCount + " / 10 done";
  const btn = $("continueBtn");
  if (doneCount === 10) { btn.textContent = "Review from lesson 1"; btn.dataset.target = "lesson-1"; }
  else if (doneCount === 0 && !Object.keys(state.answers).length) { btn.textContent = "Start lesson 1"; btn.dataset.target = "lesson-1"; }
  else {
    let target = 1;
    for (let i = 1; i <= 10; i++) { if (!state.done[i]) { target = i; break; } }
    btn.textContent = "Continue: lesson " + target;
    btn.dataset.target = "lesson-" + target;
  }
}
document.querySelectorAll(".done-toggle").forEach(b => b.addEventListener("click", () => {
  const n = b.dataset.done;
  if (state.done[n]) delete state.done[n]; else state.done[n] = true;
  saveState(state); updateProgressUI();
}));
$("continueBtn").addEventListener("click", () => { location.hash = "#" + ($("continueBtn").dataset.target || "lesson-1"); });

/* quiz */
function updateScore() {
  const all = document.querySelectorAll(".question");
  let answered = 0, score = 0;
  all.forEach(q => { if (q.dataset.picked) { answered++; if (q.dataset.picked === q.dataset.correct) score++; } });
  $("score").innerHTML = "<strong>" + score + " / " + all.length + "</strong> correct · " + answered + " tried";
}
function applyAnswer(q, letter) {
  const correct = q.dataset.correct;
  q.querySelectorAll(".opt").forEach(b => {
    b.classList.remove("picked-right", "picked-wrong");
    if (b.dataset.letter === letter) b.classList.add(letter === correct ? "picked-right" : "picked-wrong");
  });
  q.querySelectorAll(".feedback li").forEach(li => {
    li.classList.toggle("picked", li.dataset.letter === letter);
    li.classList.toggle("right-answer", li.dataset.letter === correct);
  });
  q.dataset.picked = letter;
  q.querySelector(".verdict").textContent = letter === correct ? "Correct." : "Not quite. The correct answer is " + correct + ".";
  q.querySelector(".feedback").hidden = false;
}
document.querySelectorAll(".question").forEach(q => {
  q.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => {
    applyAnswer(q, btn.dataset.letter);
    const lesson = q.closest(".lesson").dataset.page.split("-")[1];
    const idx = Array.from(q.closest(".lesson").querySelectorAll(".question")).indexOf(q) + 1;
    state.answers[lesson + "-" + idx] = btn.dataset.letter;
    saveState(state);
    updateScore(); updateProgressUI();
  }));
});
document.querySelectorAll(".lesson").forEach(sec => {
  const lesson = sec.dataset.page.split("-")[1];
  sec.querySelectorAll(".question").forEach((q, i) => {
    const a = state.answers[lesson + "-" + (i + 1)];
    if (a) applyAnswer(q, a);
  });
});
updateScore();

/* reset */
const modal = $("resetModal");
let lastFocus = null;
function openReset() { lastFocus = document.activeElement; modal.hidden = false; $("resetCancel").focus(); }
function closeReset() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
$("resetBtn").addEventListener("click", openReset);
$("resetCancel").addEventListener("click", closeReset);
modal.addEventListener("click", (e) => { if (e.target === modal) closeReset(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeReset(); });
$("resetConfirm").addEventListener("click", () => {
  state = { done: {}, answers: {} };
  try { localStorage.removeItem(KEY); } catch (e) {}
  document.querySelectorAll(".question").forEach(q => {
    delete q.dataset.picked;
    q.querySelectorAll(".opt").forEach(b => b.classList.remove("picked-right", "picked-wrong"));
    q.querySelector(".feedback").hidden = true;
  });
  updateScore();
  closeReset();
  if (location.hash !== "#overview") location.hash = "#overview"; else route(true);
  updateProgressUI();
});

/* top */
$("toTop").addEventListener("click", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
});

route(false);

