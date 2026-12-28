/* Small offline lexer for the Blood and browser examples used in this reader. */
const codePaint = (() => {
  const words = s => new Set(s.split(/\s+/));
  const blood = words('fn let var const for while loop return in view mut fail fails enum move linear is struct if else layer provide pub priv service needs type where match test assert namespace race async await use as break continue try catch shared trait impl defer import from export task');
  const script = words('as async await break case catch class const continue default delete do else enum export extends false finally for from function if implements import in instanceof interface let new of private protected public readonly return static switch this throw try type typeof var void while yield satisfies declare abstract keyof');
  const types = words('u8 u16 u32 u64 i8 i16 i32 i64 f32 f64 bool str char usize isize number bigint string boolean any unknown never object symbol void');
  const values = words('true false null undefined NaN Infinity');
  const tokens = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\x60(?:\\.|[^\x60\\])*\x60|@[a-zA-Z_]\w*|(?:0x[\da-fA-F_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[Ee][+-]?\d+)?)(?:[uif](?:8|16|32|64)|n)?|[a-zA-Z_$][a-zA-Z_$0-9]*|===?|!==?|=>|->|&&|\|\||\.\.|[<>]=?|[?+=!%*/&|-]/g;
  const esc = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const span = (kind,text) => '<span class="syn-'+kind+'">'+text+'</span>';
  function html(source, language="blood") {
    let out="", pos=0;
    for(const match of source.matchAll(tokens)){
      const t=match[0], i=match.index;
      out+=esc(source.slice(pos,i));
      pos=i+t.length;
      let kind="";
      if(t.startsWith("//") || t.startsWith("/*")) kind="comment";
      else if(/^["'\x60]/.test(t)) kind="string";
      else if(/^[0-9]/.test(t) || values.has(t)) kind="value";
      else if(language==="output") kind="";
      else if(t[0]==="@") kind="meta";
      else if((language==="blood"?blood:script).has(t) && source[i-1]!==".") kind="key";
      else if(types.has(t) || /^[A-Z]/.test(t)) kind="type";
      else if(/^[a-z_$]/.test(t) && /^\s*(?:<[\w<>., ]+>)?\s*\(/.test(source.slice(pos))) kind="fn";
      else if(!/^[a-z_$]/.test(t)) kind="op";
      out+=kind?span(kind,esc(t)):esc(t);
    }
    return out+esc(source.slice(pos));
  }
  // Keep existing badges and active ranges in live pseudocode panes.
  function pane(node,language) {
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    const pending=[];
    while(walker.nextNode())pending.push(walker.currentNode);
    for(const text of pending){
      if(text.parentElement.closest('.cm,.ok,.bad,[class^="syn-"]'))continue;
      const tmp=document.createElement('template');
      tmp.innerHTML=html(text.data,language);
      text.replaceWith(tmp.content);
    }
  }
  async function copy(source,btn){
    const old="Copy code";
    let ok=false;
    try{await navigator.clipboard.writeText(source.textContent);ok=true}
    catch{
      const range=document.createRange(),selection=getSelection();
      range.selectNodeContents(source);selection.removeAllRanges();selection.addRange(range);
      try{ok=document.execCommand('copy')}catch{}
      if(ok)selection.removeAllRanges();
    }
    btn.textContent=ok?"Copied":"Selected";
    setTimeout(()=>btn.textContent=old,1300);
  }
  // Every snippet calls one of the same numeric exports used by the lab.
  function browserCall(root, spec) {
    root.hidden=!spec;
    if(!spec){root.open=false;root.replaceChildren();return}
    if(!root.firstElementChild){
      root.innerHTML='<summary>Call Wasm from JavaScript or TypeScript</summary>'+
        '<p class="bridge-note"></p><div class="syntax-bar"><div role="group" aria-label="Browser language">'+
        '<button type="button" data-lang="js" aria-pressed="true">JavaScript</button>'+
        '<button type="button" data-lang="ts" aria-pressed="false">TypeScript</button></div>'+
        '<button type="button" class="syntax-copy">Copy code</button></div>'+
        '<pre tabindex="0"><code></code></pre>';
      root.querySelectorAll('[data-lang]').forEach(button=>button.onclick=()=>{
        root.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
        render();
      });
      root.querySelector(".syntax-copy").onclick=ev=>copy(root.querySelector("code"),ev.currentTarget);
    }
    root.callSpec=spec;
    render();
    function render(){
      const {module,fn,names,args,result,note}=root.callSpec;
      const lang=root.querySelector('button[aria-pressed="true"]').dataset.lang;
      const bindings=names.map(key=>key+": number").join(", ");
      const intro=lang==="ts"?"type Lab = {\n  "+fn+"("+bindings+"): number;\n};\n\n":"";
      const src=intro+"function run(wasm"+(lang==="ts"?": Lab":"")+") {\n  return wasm."+fn+"("+args.join(", ")+");\n}\n\n// Returns "+result;
      const el=root.querySelector('code');
      el.dataset.language=lang;
      el.innerHTML=html(src,lang);
      root.querySelector('.bridge-note').textContent="The wasm parameter holds the functions exported by "+module+".wasm. "+note;
    }
  }
  return {html,pane,browserCall};
})();
