// Tiny stack VM: T packs [imm,pops,pushes]; '#' = unknown.
import{mkdirSync,readFileSync,readdirSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',T="$5e(*./3########-------)---)---#---#############DHHD$###########),##############((%(";
function run(p,q){
 const n=p.length,D=new Int32Array(256);let s=0;const C=new Int32Array(64);let c=0;const M=new Int32Array(256),o=Buffer.alloc(65536);let l=0,g=0,pc=0,t=0;
 const d=e=>({out:o.subarray(0,l),exit:e});
 for(;;){
  if(t==1e6)return d(10);
  if(pc<0||pc>=n)return d(9);
  const op=p[pc],m=T.charCodeAt(op);
  if(op>83||m<36)return d(5);
  const v=m-36,im=v>>4,pp=v>>2&3,pu=v&3;
  if(pc+im>=n)return d(9);
  t++;
  const nx=pc+1+im;
  if(s<pp)return d(2);
  if(s-pp+pu>256)return d(3);
  pc=nx;
  if(op==0)return d(0);
  else if(op==1)D[s++]=(p[nx-1]<<24)>>24;
  else if(op==2)D[s++]=p[nx-4]|p[nx-3]<<8|p[nx-2]<<16|p[nx-1]<<24;
  else if(op==3)s--;
  else if(op==4){D[s]=D[s-1];s++;}
  else if(op==5){const x=D[s-1];D[s-1]=D[s-2];D[s-2]=x;}
  else if(op==6){D[s]=D[s-2];s++;}
  else if(op==7){const a=D[s-3];D[s-3]=D[s-2];D[s-2]=D[s-1];D[s-1]=a;}
  else if(op==23)D[s-1]=-D[s-1]|0;
  else if(op==27)D[s-1]=~D[s-1];
  else if(op>=16&&op<35){
   const b=D[s-1],a=D[s-2];
   if(!b&&op>18&&op<23)return d(4);
   const r=op==16?a+b|0:op==17?a-b|0:op==18?Math.imul(a,b):op==19?a==-2147483648&&b==-1?a:(a/b)|0:op==20?b==-1?0:a%b|0:op==21?Math.floor((a>>>0)/(b>>>0))|0:op==22?(a>>>0)%(b>>>0)|0:op==24?a&b:op==25?a|b:op==26?a^b:op==28?a<<(b&31):op==29?a>>(b&31):op==30?(a>>>(b&31))|0:op==32?a==b?1:0:op==33?a<b?1:0:(a>>>0)<(b>>>0)?1:0;
   s-=2;D[s++]=r;
  }
  else if(op<51){
   const r=(p[nx-2]|p[nx-1]<<8)<<16>>16;
   let k=1;
   if(op>48){const v=D[--s];k=op==49?v==0:v!=0;}
   if(k)pc=nx+r;
  }
  else if(op==51){
   if(c==64)return d(7);
   C[c++]=nx;pc=p[nx-2]|p[nx-1]<<8;
  }
  else if(op==52){
   if(!c)return d(8);
   pc=C[--c];
  }
  else if(op==64){
   const a=D[s-1];
   if(a<0||a>255)return d(6);
   D[s-1]=M[a];
  }
  else if(op==65){
   const a=D[s-1],v=D[s-2];
   if(a<0||a>255)return d(6);
   s-=2;M[a]=v;
  }
  else if(op==80){
   const x=''+D[--s];
   if(l+x.length>65536)return d(11);
   l+=o.write(x,l);
  }
  else if(op==81){
   if(l>=65536)return d(11);
   o[l++]=D[--s]&255;
  }
  else if(op==82)D[s++]=g<q.length?q[g++]:-1;
  else return d(D[--s]&255);
 }
}
for(const id of readdirSync(I).sort()){
 const{out,exit}=run(readFileSync(I+'/'+id+'/program.bin'),readFileSync(I+'/'+id+'/input.bin'));
 mkdirSync(O+'/'+id,{recursive:true});
 writeFileSync(O+'/'+id+'/stdout.bin',out);
 writeFileSync(O+'/'+id+'/exit.txt',exit+'\n');
}
