import*as $ from"node:fs";
const Y={e:"#VALUE!"},Z={e:"#DIV/0!"},J={e:"#NUM!"},X={e:"#N/A"},R={e:"#REF!"},C={e:"#CIRC!"},Q={e:"#NAME?"},NR=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/,I=v=>v!=null&&typeof v=="object"&&typeof v.e=="string",f=x=>isFinite(x)?x:J;
const N=v=>typeof v=="number"?v:v===null?0:I(v)?(()=>{throw v})():typeof v=="boolean"?v?1:0:(m=>m?+m[1]/(m[4]?100:1):(()=>{throw Y})())(NR.exec(v)),T=v=>typeof v=="string"?v:v===null?"":I(v)?(()=>{throw v})():typeof v=="boolean"?v?"TRUE":"FALSE":""+ +v.toPrecision(15),B=v=>typeof v=="boolean"?v:I(v)?(()=>{throw v})():v===null?false:typeof v=="number"?v!==0:(u=>u==="TRUE"?true:u==="FALSE"?false:(()=>{throw Y})())(v.toUpperCase()),K=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const O=(a,b)=>{a??=[0,"",false][K(b)];b??=[0,"",false][K(a)];const x=K(a),y=K(b);return x!==y?x<y?-1:1:x===1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0;},EP=Date.UTC(1899,11,30),G=a=>N(Ev(a))|0;
const TR=/ *(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RS,RG;
const Tk=s=>{const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)break;a=TR.lastIndex;let j=1;while(m[j]===undefined)j++;o.push([j,m[j]]);}return o;};
const Pa=s=>{RS=[];RG=[];const t=Tk(s);let i=0;
const io=v=>t[i]?.[0]===5&&t[i][1]===v,bi=(nx,ops)=>()=>{let a=nx();while(t[i]?.[0]===5&&ops.includes(t[i][1])){const o=t[i++][1];a=[7,o,a,nx()];}return a;};
const pr=()=>{const x=t[i++];if(x[0]<3)return[0,x[0]===1?+x[1]:x[1].slice(1,-1).replaceAll('""','"')];
if(x[0]===3){const p=x[1].replaceAll("$","").split(":"),a=p[0],c1=a.charCodeAt()-64,r1=+a.slice(1);if(p[1]===undefined){const n=[1,c1,r1,c1,r1];RS.push(n);return n;}const b=p[1],c2=b.charCodeAt()-64,r2=+b.slice(1),n=[2,c1<c2?c1:c2,r1<r2?r1:r2,c1>c2?c1:c2,r1>r2?r1:r2];RG.push(n);return n;}
if(x[0]===4){const w=x[1].toUpperCase();if(io("(")){i++;const g=[];for(;!io(")");){g.push(cm());if(io(","))i++;}i++;return[6,w,g];}if(w==="TRUE"||w==="FALSE")return[0,w==="TRUE"];return[3,w];}
if(x[1]==="("){const e=cm();if(!io(")"))throw 0;i++;return e;}throw 0;};
const un=()=>io("-")||io("+")?[4,t[i++][1],un()]:pr(),pc=()=>{let a=un();while(io("%")){i++;a=[5,a];}return a;};
let cm=pc;for(const o of["^","*/","+-","&","=<><><=>="])cm=bi(cm,o);return cm();};
let CV;
const rc=n=>n[0]===1||n[0]===2?n:null,cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(CV(c,r));return o;};
const lk=(v,ls,t)=>{let fd=-1,k=-1;for(const x of ls){k++;if(x===null||I(x)||K(x)!==K(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)fd=k;else break;}return fd;},nb=gs=>{const o=[];for(const a of gs){const q=rc(a);for(const v of q?cs(q):[N(Ev(a))]){if(I(v))throw v;if(typeof v==="number")o.push(v);}}return o;},Co=s=>s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+\.?\d*$/.test(s)?+s:s,Sh=cells=>{const at=[],fs=[];
for(const cl of cells){const f=cl[3][0]==="=";let a=null,s=[],g=[];
if(f){try{a=Pa(cl[3].slice(1));s=RS;g=RG;}catch(e){a=[0,Y];}}
const x={c:cl[1],r:cl[2],a,s,g,d:[],v:f?undefined:Co(cl[3])};
at[cl[2]*32+cl[1]]=x;if(f)fs.push(x);}
for(const x of fs){for(const n of x.s){const y=at[n[2]*32+n[1]];if(y&&y.a)x.d.push(y);}for(const q of x.g)for(const y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])x.d.push(y);}
let U=0;for(const x of fs){U++;const st=[...x.d];let b=false;while(st.length){const w=st.pop();if(w===x){b=true;break;}if(w.u===U)continue;w.u=U;for(const z of w.d)st.push(z);}if(b)x.z=1;}
CV=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a||x.z)return x.z?C:x.v;if(x.v===undefined)try{x.v=Ev(x.a)??0;}catch(e){x.v=I(e)?e:Y;}return x.v;};
return CV;};
const sd=(a,l)=>{const t=T(Ev(a[0]));const n=a[1]?G(a[1]):1;if(n<0)return Y;return l?t.slice(0,n):n===0?"":t.slice(-n);},pt=(a,k)=>{let n=N(Ev(a[0]))|0;if(n<61||n>2958465)return J;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];},ag=(a,m)=>{const x=nb(a);let s=m<2?0:x[0]||0;for(const v of x){if(m<2)s+=v;else if(m===2?v<s:v>s)s=v;}return m===1?!x.length?Z:f(s/x.length):m<2?f(s):s;};
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);let vs;try{vs=q?cs(q):[Ev(x)];}catch(e){continue;}for(const v of vs)if(typeof v==="number")n++;else if(!q&&(typeof v==="boolean"||(typeof v==="string"&&NR.test(v))))n++;}return n;},IF:a=>{const c=B(Ev(a[0]));return c?Ev(a[1]):a[2]?Ev(a[2]):false;},VLOOKUP:a=>{const v=Ev(a[0]);if(I(v))return v;if(v===null)return X;const q=rc(a[1]);if(!q)return Y;const c=G(a[2]);const p=a[3]?B(Ev(a[3])):true;if(c<1)return Y;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return X;return CV(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return Y;let r=G(a[1]),c=1;if(a[2])c=G(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return Y;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return CV(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=Ev(a[0]);if(I(v))return v;if(v===null)return X;const q=rc(a[1]);if(!q)return Y;let t=a[2]?Math.sign(G(a[2])):1;if(q[2]!==q[4]&&q[1]!==q[3])return X;const k=lk(v,cs(q),t);return k<0?X:k+1;},
CONCAT:a=>{let s="";for(const x of a){const q=rc(x);for(const v of q?cs(q):[Ev(x)])s+=T(v);}return s;},LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>T(Ev(a[0])).length,
DATE:a=>{if(a.length!==3)return Y;const[y,m,d]=a.map(G);if(y<1900||y>9999)return J;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?J:s;},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const Ev=n=>{const k=n[0];
if(k===4){const v=Ev(n[2]);return n[1]==="+"?v:N(v)===0?0:-N(v);}
if(k===5)return N(Ev(n[1]))/100;
if(k===6)return FN[n[1]]?FN[n[1]](n[2]):Q;
if(k===7)return Bi(n[1],Ev(n[2]),Ev(n[3]));
return k===0?n[1]:k===1?CV(n[1],n[2]):k===2?Y:Q;},Bi=(o,a,b)=>{
if(o==="&")return T(a)+T(b);
if("=<>".includes(o[0])){if(I(a))return a;if(I(b))return b;const r=O(a,b);return[r===0,r!==0,r<0,r>0,r<=0,r>=0][["=","<>","<",">","<=",">="].indexOf(o)];}
const x=N(a),y=N(b);
if(o==="/")return y===0?Z:f(x/y);
if(o==="^"){if(x===0&&y===0)return J;if(x===0&&y<0)return Z;const p=Math.pow(x,y);return p!==p?J:f(p);}
return f(o==="+"?x+y:o==="-"?x-y:x*y);},Fm=v=>I(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+v;
const IN=process.env.MAKEFUN_INPUT_DIR||"/input",OU=process.env.MAKEFUN_OUTPUT_DIR||"/output";
for(const id of $.readdirSync(IN)){let wb;try{wb=$.readFileSync(IN+"/"+id+"/workbook.txt","utf8");}catch(e){continue;}
const cells=[];
for(const ln of wb.split("\n")){if(!ln)continue;const p=ln.split("\t");cells.push([p[0],p[0].charCodeAt(0)-64,+p[0].slice(1),p[1]]);}
const fl=cells.filter(cl=>cl[3][0]==="=");
let out="";try{const sh=Sh(cells);for(const cl of fl)out+=cl[0]+"\t"+Fm(sh(cl[1],cl[2]))+"\n";}catch(e){out="";for(const cl of fl)out+=cl[0]+"\t"+Y.e+"\n";}
$.mkdirSync(OU+"/"+id,{recursive:true});$.writeFileSync(OU+"/"+id+"/values.txt",out);}
