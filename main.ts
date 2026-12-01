import{readdirSync as rD,readFileSync as rF,writeFileSync as rW,mkdirSync as rM}from'node:fs';
import{join as rJ}from'node:path';
let rS=String.raw`rI=process.env.MAKEFUN_INPUT_DIR??'/input',rO=process.env.MAKEFUN_OUTPUT_DIR??'/output';
zC='#CIRC!',zD='#DIV/0!',zN='#NAME?',zR='#REF!',zU='#NUM!',zV='#VALUE!',zA='#N/A';
aF=u=>({e:u}),Xv!&&v=='object'&&v.e=='string',zBv=='boolean',zQv=='number',zSv=='string';
zE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
zT=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
aC=u=>({c:u.charCodeAt()-64,r:+u1)});aE(qy,qm,qd){t=new Date(0);t.setUTCFullYear(qy,qm-1,qd);t.setUTCHours(0,0,0,0);t.getTime()/864e5}aB(qz){t=new Date(864e5*qz);[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]}
ah=aE(1899,12,30),an=61,al=2958465;
zK(s)s[0]=="'")s1)s==||s=='FALSE')s==;/^-?\d+(\.\d+)?$/.test(s)?+s:s}
zW(tt=)tr')bat);tg')aXt);tb'){zW(t[2];zW(t[3]}tm'||tp')zW(t[2];tf')at[2])zW(a}
zI(qd){qb=[];qA=0,qO;while(qA<qd)!qdqA).trim())break;zT.lastIndex=qA;qO=zT.exec(qd)qO==);qA=zT.lastIndex;qbqO[1]!?['n',+qO[1]]:qO[2]!?['s',qO[2]1,-1).replaceAll('""','"')]:qO[3]!?['r',qO[3].replaceAll('$','')]:qO[4]!?['w',qO[4].toUpperCase()]:['o',qO[5]])}i=0;
qoqb[i]!&&qb[i]o'&&qb[i][1]==v;qX!qo(v));++i};
qw=()=>{x=qb[i++]x=)xn'||xs')['l',x[1]]xr'){const[p,q]=x[1].split(':')q=){a=aC(p);['r',a.c,a.r]}a=aC(p),b=aC(q);['g',min(a.c,b.c),min(a.r,b.r),max(a.c,b.c),max(a.r,b.r)]}if(xw')qo('(')){++i;g=[]!qo(')')){gqH());while(qo(',')){++i;gqH())}}qX(')');['f',x[1],g]}if(x[1]==||x[1]=='FALSE')['l',x[1]==];['u']}if(x[1]=='('){e=qH();qX(')');e}};
qu=()=>qo('-')||qo('+')?['m',qb[i++][1],qu()]:qw();qv=()=>{a=qu();while(qo('%')){++i;a=['p',a]}a};
qE=(qR,qW)=>()=>{a=qR();while(qb[i]!&&qb[i]o'&&qW.includes(qb[i][1]))a=['b',qb[i++][1],a,qR()];a};
qH=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((f,o)=>qE(f,o),qv);qe=qH()qb[i]!);qe}
am(qD){aA=new Map(),qG=[];cqD)c.content='){c.f=1;c.ast=zI(c.content1));c.v=void 0;qGc)}else{c.f=0;c.v=zK(c.content)}aA.set(32*c.r+c.c,c)}qI=new Map();qG.forEach((f,k)=>qI.set(f,k));qJ=[];fqG){ba=[],aX=[];zW(f.ast;s=new Set();xba){g=aA.get(32*x[2]+x[1])g!&&g.f)s.add(g)}qaX)gqG)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])s.add(g);qJ[...s].map(g=>qI.get(g)))}
qF=new Set();for(k=0;k<qG;k++){q=[...qJ[k]],v=new Set();while(q){z=q.pop()z==k){qF.add(qG[k]);break}if(!v.has(z)){v.add(z);q...qJ[z])}}}
pF=x=>isFinite(x)?x:aF(zU);
pNzQ(v==)0X(zB(?1:0;m=zE.exec(v);m=?aF(zV):m[2]=='%'?+m[1]/100:+m[1]};
pSzS(v)?v:v==?'':X(v)?v:zB(v)?v?:'FALSE':(v===0?'0':String(+v.toPrecision(15)));
pBzB(v)||X(v)||v==)X(v)?v:v==?false:vzQ(!==0;u=v.toUpperCase();u==?true:u=='FALSE'?false:aF(zV)};
pTzQ(v)?0:zS(v)?1:2;
pC=(a,b)=>a==||b==)a==&&b==)0a==)a=b=='number'?0:b=='string'?'':false;else b=a=='number'?0:a=='string'?'':false}qT=pT(a),qU=pT(b)qT!==qU)qT<qU?-1:1qT==1){qC=a.toLowerCase(),qK=b.toLowerCase();qC<qK?-1:qC>qK?1:0}a<b?-1:a>b?1:0};
pE=(a,b)=>a!&&b!&&!X(a)&&!X(b)&&pT(a)===pT(b);
E=qn=>qng'?{c1:qn[1],r1:qn[2],c2:qn[3],r2:qn[4]}:qnr'?{c1:qn[1],r1:qn[2],c2:qn[1],r2:qn[2]}:null;
H=q=>{o=[];for(r=q.r1;r<=q.r2;r++)for(c=q.c1;c<=q.c2;c++)oaH(c,r));o};aH(c,r){x=aA.get(32*r+c);x=?null:bg(x)}bg(x)!x.f)x.vqF.has(x)zC)x.v=)x.v=ai(x.ast);v=x.v;v==?0:v}
T=a=>{o=[];qa){r=E(q)r!=){vH(r))X(zQ(v))ov)}}else{v=pN(ai(q);ov)}}o};
S=(v,l,t)=>{f=-1;for(k=0;k<l;k++){x=l[k]!pE(x,v))continue;o=pC(x,v)t===0)o===0)k}t===1?o<=0:o>=0)f=k;else break}f};
pIX(v)?v:v|0,pY=a=>pI(pN(ai(a)));
pX=(a,qL)=>{t=pS(0])t))t;n=a[1]?pY(a[1]):1X(n))nn<0zV);qL?t0,n):n?t-n):''};
aS=(a,k)=>{n=pN(0])n))n;n=floor(n)n<an||n>alzU);aB(n+ah)[k]};
ak={SUMpF(L.reduce((p,q)=>p+q,0))},AVERAGEL?pF(L.reduce((p,q)=>p+q,0)/L):aF(zD)},MINL?min(...L):0},MAXL?max(...L):0},COUNT{n=0;ga){q=E(g)q!=){vH(q))if(zQ(v))n++;continue}v=ai(g)zQ(v))n++;zB(v)||(zS(v)&&!X(pN(v))))n++}n},IF{z=pB(0])z))zz)1]);a[2]?2]):false},VLOOKUP{v=0]v==zA);q=E(a[1])q==zV);M=pY(a[2]M))M;az=a[3]?pB(3])):trueX(az))azM<1zV)M>q.c2-q.c1+1zR);k=S(v,H({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),az?1:0)k<0zA);aH(q.c1+M-1,q.r1+k)},INDEX{q=E(a[0])q==zV);ab=pY(a[1]ab))ab;M=1a[2]){M=pY(a[2]M))M}q.r1===q.r2&&q.c2>q.c1){M=ab;ab=1}if(ab<1||M<1zV)ab>q.r2-q.r1+1||M>q.c2-q.c1+1zR);aH(q.c1+M-1,q.r1+ab-1)},MATCH{v=0]v==zA);q=E(a[1])q==zV);t=1a[2]){t=pY(a[2]t))t;t=sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2zA);k=S(v,H(q),t);k<0?aF(zA):k+1},CONCAT{s='';ga){q=E(g);vq?H(q):[ai(g)]){t=pS(vt))t;s+=t}}s},LEFTpX(a,true),RIGHTpX(a,false),LEN{t=pS(0]));X(t)?t:t},DATE{p=a.map(pY),x=p.find(X)x)x;const[y,m,d]=py<1900||y>9999zU);aP=y*12+(m-1),bi=floor(aP/12),aZ=aE(bi,aP-bi*12+1,1)+(d-1)-ahaZ<an||aZ>alzU);aZ},YEARaS(a,0),MONTHaS(a,1),DAYaS(a,2)};ai(n){switch(n[0]){case'l':n[1];case'r':aH(n[1],n[2]);case'g':aF(zV);case'u':aF(zN);case'm':n[1]=='+')ai(n[2]);x=pN(ai(n[2]));X(x)?x:x===0?0:-x}case'p':{x=pN(ai(n[1]));X(x)?x:x/100}case'f':{f=ak[n[1]];f=?aF(zN):f(n[2])}case'b':aw(n[1],ai(n[2]),ai(n[3]))}}aw(o,a,b)&'){s=pS(as))s;t=pS(b);X(t)?t:s+t}if(='||<>'||<'||>'||<='||>=')X(a))aX(b))b;c=pC(a,b);='?c===0:<>'?c!==0:<'?c<0:>'?c>0:<='?c<=0:c>=0}x=pN(ax))x;y=pN(by))y+')pF(x+y)-')pF(x-y)*')pF(x*y)/')y?pF(x/y):aF(zD)x==0&&y==0zU)x==0&&y<0zD);p=pow(x,y);isNaN(p)?aF(zU):pF(p)}r=>{x=aA.get(aC(r).r*32+aC(r).c);x=?null:bg(x)}}pZ(v){X(v)?v.e:zB(v)?v?:'FALSE':zS(v)?JSON.stringify(v):v==?'0':v===0?0:''+v}pW(t){qD=[];qMt.split('\n'))qM==='')continue;k=qM.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(qM0,k));qD{ref:m[0],c:m[1].charCodeAt()-64,r:+m[2],content:qMk+1),f:0,ast:null,v:null})}qD}pO(t){qD=pW(t),g=am(qD);qD.filter(x=>x.content=').map(x=>x.ref+'\t'+pZ(g(x.ref))+'\n').join('')}rBrD(rI).sort()){rM(rJ(rO,rB),{recursive:true});rW(rJ(rO,rB,'values.txt'),pO(rF(rJ(rI,rB,'workbook.txt'),'utf8')))}
`,P=["return ","const ",";if(","=null","\nfunction ","[0]=='",")\u0001aF(",":a=>{\u0002L=T(a);\u0001X(L)?L:",".push(","for(\u0002","typeof ",".slice(","{if(",".length","o=='","else if(","let ","==void 0","return"," of ",")\u0003X(","Math.",":a=>","ai(a[","=v=>","'TRUE'",",ba,aX)","throw 0","v))\u0001v"],K=[1,2,3,4,5,6,7,8,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,127];for(let rN=P.length;rN--;)rS=rS.split(String.fromCharCode(K[rN])).join(P[rN]);eval(rS)
