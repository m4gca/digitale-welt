(() => {
  const notes = new Set(), done = new Set(), bonus = new Set();
  const key = 'dw_lernen_v1';
  const online = location.protocol==='https:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  const flags = '; Path=/; SameSite=Strict'+(location.protocol==='https:'?'; Secure':'');
  let active=false, groups, last='';
  function read() {
    return document.cookie.split('; ').find(x=>x.startsWith(key+'='))?.slice(key.length+1)||'';
  }
  // One stable, non-identifying code per curriculum item. Do not store free text.
  function code(id){
    let n=2166136261;
    for(const c of id)n=Math.imul(n^c.charCodeAt(0),16777619);
    return (n>>>0).toString(36);
  }
  function sync(){
    if(!online)return;
    try {
      const raw=read();
      if(raw===last)return;
      last=raw;
      const parts=raw.split('~');
      active=/^[a-z0-9.]*~[a-z0-9.]*~[a-z0-9.]*$/.test(raw);
      groups.forEach(([set,ids],i)=>{
        set.clear();
        if(active){
          const known=new Set(parts[i].split('.'));
          for(const id of ids)if(known.has(code(id)))set.add(id);
        }
      });
      return true;
    } catch {active=false;}
  }
  function save(first=false){
    if(!online || (!active && !first))return;
    try{
      if(!first && read()!==last){sync();return;}
      const value=groups.map(([set])=>[...set].map(code).join('.')).join('~');
      if(value.length>3900)throw Error();
      document.cookie=key+'='+value+'; Max-Age=7776000'+flags;
      if(read()!==value)throw Error();
      last=value;active=true;
    } catch {
      active=false;
      window.alert('Cookie konnte nicht gespeichert werden. Du kannst im Tab weiterlernen.');
    }
  }
  RL.storage={done,bonus,save,online,get active(){return active;},
    init(refresh){
      groups=[[done,RL.progress.units],[bonus,RL.labs.map(l=>l.id)],[notes,[...RL.tools.keys()]]];
      sync();
      window.addEventListener('focus',()=>{if(sync())refresh();});
    },
    toggle(){
      if(!active)return save(true);
      try {
        document.cookie=key+'=; Max-Age=0'+flags;
        if(read())throw Error();
        active=false;last='';
      } catch {window.alert('Bitte lösche das Cookie in den Website-Einstellungen deines Browsers.');}
    }
  };
  RL.saved = {
    get items() { return [...notes].map(id=>[id,RL.tools.get(id)]); },
    has: id=>notes.has(id),
    toggle(id) {
      if (!RL.tools.has(id)) return;
      if (notes.has(id)) notes.delete(id);
      else notes.add(id);
      save();
      document.dispatchEvent(new Event('saved-change'));
    }
  };
  RL.download = (filename, content) => {
    const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  RL.copy = async (value, status, fallbackName) => {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = 'Kopiert.';
    } catch {
      RL.download(fallbackName, value);
      status.textContent = 'Als Textdatei heruntergeladen.';
    }
  };
})();
