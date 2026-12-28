const fs=require("node:fs"), assert=require("node:assert/strict"), dir=process.argv[2];
function load(id){
 const m=new WebAssembly.Module(fs.readFileSync(dir+"/"+id+".wasm"));
 assert.deepEqual(WebAssembly.Module.imports(m),[]);
 const x=new WebAssembly.Instance(m).exports;x.__wasm_call_ctors?.();return x;
}
let count=0;
function eq(got,target){assert.deepEqual(got,target);count++}
const x=load("episode"),tm=load("timing"),orig=load("origins");
for(let i=1;i<=300;i++)eq(x.effort(20,i/10),20/(i/10));
for(let i=0;i<4;i++)eq(x.order(i),Number(i!==3));
for(let m=0;m<4;m++)for(let j=0;j<4;j++)eq(orig.allows(m,j),Number(!(m &[1,1,2,0][j])));
for(let n=0;n<3;n++){
 eq(x.valid(n,true),Number(n===1));eq(x.valid(n,false),Number(n<=1));eq(x.consume(n),n);
}
for (let n of [1,2,1000,9999,10000]){eq(x.fixed(n),42*n);eq(x.sample(n),1000*n)}
for(let a=1;a<=12;a++)for(let h=1;h<=8;h++)for(let k=1;k<=6;k++)eq(x.copies(a,h,k),a*h*k);
const expected=[["ADA","GRACE","EDSGER"],["ada2","grace2","edsger1"],["ada","ecarg","regsde"]];
for(let op=0;op<=2;op++)for(let stage=0;stage<=2;stage++)for(let i=0;i<=2;i++){
 let s="";
 for(let j=0;j<8;j++){let c=x.letters(op,stage,i,j);if(!c)break;s+=String.fromCharCode(c)}
 eq(s,expected[op][i])
}
for(let a=1;a<=100;a++)for(let b=1;b<=100;b++){
 eq(tm.finish(a,b,0),Math.max(a,b));eq(tm.finish(a,b,1),Math.min(a,b));eq(tm.winner(a,b),a<=b?1:2);
}
for(let s=0;s<=3;s++)eq(x.can_change(s),Number(s!==1));
for(const n of [0,1,5,123,1000,99999,100000])for(let p=0;p<=100;p++)eq(x.share(n,p),Math.round(n*p/100));
console.log(count,'WebAssembly assertions passed across ten labs.');
