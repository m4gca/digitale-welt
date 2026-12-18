// A finite Gaussian mixture is denoised at low resolution. The final state selects
// a photographic plate and crop. No neural network or remote inference is involved.
(()=>{
  const W=864,H=576,w=36,h=24,N=w*h*3,bank=[],cache=new Map();
  const surface=(width=W,height=H)=>Object.assign(document.createElement('canvas'),{width,height});
  const micro=surface(w,h),small=micro.getContext('2d',{willReadFrequently:true});
  const names=['Am Waldrand','Am Fenster','Aus Papier'];
  // Curated pairs share a setting. One composition per side, even across
  // browsers with different image decoders. The seed still controls the crop.
  const layouts=new Map([[24,2],[25,0],[26,1],[30,5],[31,3],[45,4]]);
  const seeds=(place=-1)=>[...layouts.keys()].filter(n=>place===-1||layouts.get(n)%3===place);
  const runs=new Map();
  let pending;
  function ready(){
    if(pending)return pending;
    const load=RL.winterImages?Promise.resolve():new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.src='assets/winter/szenen.js?v=7';tag.onload=resolve;tag.onerror=reject;document.head.append(tag);
    });
    pending=load.then(()=>Promise.all(RL.winterImages.map(async path=>{
      const image=new Image();image.src=path;await image.decode();return image;
    }))).then(images=>{
      for(let i=0;i<24;i++){
        const image=images[i%6];
        const crops=i%6<3 ? [[0,0,1],[.08,.04,.90],[.007,.015,.94],[.10,.06,.89]]
                          : [[0,0,1],[.035,.007,.96],[.01,.008,.98],[.077,.01,.92]];
        const crop=crops[Math.floor(i/6)];
        const [x,y,z]=crop.map((v,j)=>v*(j===1?image.height:image.width));
        const source=[image,x,y,z,z*2/3];
        small.drawImage(...source,0,0,w,h);
        const data=small.getImageData(0,0,w,h).data;
        const pixels=Float32Array.from({length:N},(_,j)=>data[j+Math.floor(j/3)]/127.5-1);
        bank.push({i,source,pixels});
      }
    });
    return pending;
  }
  // Estimate the conditional mean of all candidate layouts at this noise level.
  function estimate(x,a,choices){
    const scale=Math.sqrt(a);
    const scores=choices.map(({pixels})=>{
      let d=0;
      for(let j=0;j<N;j++)d+=(x[j]-scale*pixels[j])**2;
      return -d/(2*(1-a));
    });
    const best=Math.max(...scores),weights=scores.map(v=>Math.exp(v-best));
    const total=weights.reduce((x,y)=>x+y,0),prediction=new Float32Array(N);
    weights.forEach((v,i)=>{
      if(v/total<1e-8)return;
      const p=choices[i].pixels;
      for(let j=0;j<N;j++)prediction[j]+=p[j]*v/total;
    });
    return {prediction,id:choices[scores.indexOf(best)].i,confidence:1/total};
  }
  function scene(id=0,type=0){return {id,type,step:24,name:names[id%3]};}
  function sample(seed,type=0,place=-1){
    if(!layouts.has(seed))throw new RangeError('Unbekannte Bild-Startzahl');
    const target=layouts.get(seed);
    if(place!==-1&&place!==target%3)throw new RangeError('Startzahl passt nicht zur Szene');
    if(!runs.has(seed))runs.set(seed,denoise(seed,target));
    return runs.get(seed).map(f=>({...f,type,place}));
  }
  function denoise(seed,plateId){
    const type=0,r=RL.rng(seed),choices=bank.filter(b=>b.i%6===plateId);
    const frames=[],alpha=t=>Math.max(.00001,Math.sin(t*Math.PI/48)**2);
    let x=Float32Array.from({length:N},()=>RL.normal(r));
    for(let step=0;step<24;step++){
      const a=alpha(step),next=alpha(step+1),{prediction,id,confidence}=estimate(x,a,choices);
      frames.push({...scene(id,type),step,seed,x,confidence});
      const y=new Float32Array(N),factor=Math.sqrt((1-next)/(1-a));
      for(let j=0;j<N;j++)y[j]=Math.sqrt(next)*prediction[j]+factor*(x[j]-Math.sqrt(a)*prediction[j]);
      x=y;
    }
    frames.push({...scene(frames.at(-1).id,type),seed,confidence:1});
    return frames;
  }
  // Tight 6-vertex gift silhouettes in normalized (u, v) coordinates per plate.
  const boxPolys=[
    [[.658,.728],[.82,.732],[.822,.83],[.814,.91],[.638,.898],[.635,.798]],
    [[.616,.766],[.786,.753],[.822,.803],[.819,.886],[.642,.898],[.614,.85]],
    [[.651,.674],[.851,.717],[.85,.825],[.805,.928],[.592,.871],[.592,.771]],
    [[.167,.697],[.321,.685],[.365,.74],[.362,.888],[.195,.908],[.166,.852]],
    [[.182,.73],[.36,.705],[.418,.743],[.417,.871],[.219,.899],[.183,.845]],
    [[.182,.731],[.327,.703],[.389,.781],[.386,.894],[.226,.928],[.181,.848]]
  ];
  const boxBounds=boxPolys.map(poly=>[
    Math.min(...poly.map(p=>p[0])),Math.max(...poly.map(p=>p[0])),
    Math.min(...poly.map(p=>p[1])),Math.max(...poly.map(p=>p[1]))
  ]);
  const minRed=[1.42,1.48,1.48,1.42,1.62,1.62];
  function inPoly(u,v,poly){
    let hit=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [xi,yi]=poly[i],[xj,yj]=poly[j];
      if(((yi>v)!==(yj>v))&&(u<(xj-xi)*(v-yi)/(yj-yi)+xi))hit=!hit;
    }
    return hit;
  }
  // Chroma keys follow the paper and needles. Restrict the search to each object,
  // keep luminance and highlights so the fabric ribbon and lights remain legible.
  function plate({id,type}){
    const key=id*10+type;
    if(cache.has(key))return cache.get(key);
    const canvas=surface(),ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(...bank[id].source,0,0,W,H);
    const image=ctx.getImageData(0,0,W,H),p=image.data;
    if(type!==0){
      const sourceId=id%6,right=sourceId>=3;
      const poly=boxPolys[sourceId],[u0,u1,v0,v1]=boxBounds[sourceId],redRatio=minRed[sourceId];
      const firMaxU=sourceId===4?.96:1;
      const firMaxV=sourceId===1?.71:.87;
      // Paper, needles in sunlight and a backlit tree have different hues.
      const minGreen=[.95,.85,.95,.89,.76,.89][sourceId];
      const maxBlue=[.93,.74,.91,.9,.61,.62][sourceId];
      const [ox,oy,z]=bank[id].source.slice(1,4);
      const iw=bank[id].source[0].width,ih=bank[id].source[0].height;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const k=(y*W+x)*4,u=(ox+x*z/W)/iw,v=(oy+y*z/W)/ih;
        const r=p[k],g=p[k+1],b=p[k+2];
        const box=u>=u0&&u<=u1&&v>=v0&&v<=v1&&r>g*redRatio&&r>b*1.28&&(r-g)>14&&inPoly(u,v,poly);
        const fir=(right?u>.54&&u<firMaxU&&v>.06&&v<.88:u<.54&&v>.12&&v<firMaxV)&&g>=r*minGreen&&b<g*maxBlue;
        let rgb;
        if(box&&[2,3,4].includes(type))rgb=type===4?[r,r*.77,g]:[g*.84,r*.64,r*1.2];
        if(fir&&(type===1||type===3))rgb=[b*.84,g*1.12,g*1.95];
        if(rgb){p[k]=rgb[0];p[k+1]=rgb[1];p[k+2]=rgb[2];}
        if(type===5)p[k]=p[k+1]=p[k+2]=.25*r+.65*g+.10*b;
      }
      ctx.putImageData(image,0,0);
    }
    const item={canvas,p};if(cache.size>=8)cache.delete(cache.keys().next().value);
    cache.set(key,item);return item;
  }
  const pixels=state=>state.p||plate(state).p;
  const cell=(x,y)=>Math.floor(y*8/H)*12+Math.floor(x*12/W);
  function composite(original,replacement,mask,strength=1){
    const p=pixels(original).slice(),other=pixels(replacement);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      if(mask&&!mask[cell(x,y)])continue;
      const k=(y*W+x)*4;
      for(let c=k;c<k+3;c++)p[c]+=(other[c]-p[c])*strength;
    }
    return {p,step:24};
  }
  function difference(original,result,mask=[],map){
    const a=pixels(original),b=pixels(result);
    let changed=0,outside=0;
    const ctx=map?.getContext('2d'),image=ctx?.createImageData(W,H);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const k=(y*W+x)*4,d=Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]));
      if(d){changed++;if(!mask[cell(x,y)])outside++;}
      if(image){
        const p=image.data;p[k]=d?Math.min(255,60+4*d):18;p[k+1]=d?Math.min(225,50+2*d):24;p[k+2]=d?44:43;p[k+3]=255;
      }
    }
    if(map){map.width=W;map.height=H;ctx.putImageData(image,0,0);}
    return {changed,outside,total:W*H};
  }
  const noise=surface(360,240),pen=noise.getContext('2d'),dots=pen.createImageData(360,240);
  const detail=surface(1,1);
  let noiseSeed;
  function draw(canvas,state){
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
    const ctx=canvas.getContext('2d'),step=state.step;
    if(state.p){ctx.putImageData(new ImageData(state.p,W,H),0,0);return;}
    if(step===24){ctx.drawImage(plate(state).canvas,0,0);return;}
    // Decode the low frequency estimate, then progressively reveal fine texture.
    const image=small.createImageData(w,h);
    for(let j=0;j<N;j++)image.data[j+Math.floor(j/3)]=(1+state.x[j])*127.5;
    for(let k=3;k<image.data.length;k+=4)image.data[k]=255;
    small.putImageData(image,0,0);
    ctx.drawImage(micro,0,0,W,H);
    if(step>2){
      const size=Math.round(36+W*(step/24)**3);
      detail.width=size;detail.height=Math.round(size*2/3);
      detail.getContext('2d').drawImage(plate(state).canvas,0,0,detail.width,detail.height);
      ctx.globalAlpha=Math.min(1,(step-2)/18);ctx.drawImage(detail,0,0,W,H);
    }
    if(noiseSeed!==state.seed){
      noiseSeed=state.seed;
      const r=RL.rng(noiseSeed);
      for(let i=0;i<dots.data.length;i++)dots.data[i]=i%4===3?255:r()*255;
      pen.putImageData(dots,0,0);
    }
    ctx.globalAlpha=(1-step/24)**1.6;
    ctx.drawImage(noise,0,0,W,H);ctx.globalAlpha=1;
  }
  RL.imageModel={ready,W,H,seeds,sample,scene,draw,composite,difference,names};

// Hand-authored transition probabilities, intentionally not a trained music model.
const midi=[60,62,64,65,67,69,71,72];
function melody(seed,temp=1,mood=0,prefix=[]){const r=RL.rng(seed),notes=prefix.slice(0,16);while(notes.length<16){const last=notes.length?notes[notes.length-1]:0;const pos=notes.length;const weights=midi.map((_,i)=>{let w=Math.exp(-Math.abs(i-last)/(mood===1?2.3:1.2));if([0,2,4,7].includes(i))w*=mood===0?2.7:1.2;if(pos%4===3&&i===0)w*=3;if(mood===2&&i===last)w*=3;return Math.pow(w,1/temp);});notes.push(RL.pick(weights,r));}return notes;}
RL.musicModel={midi,melody,names:['C4','D4','E4','F4','G4','A4','H4','C5']};
})();
