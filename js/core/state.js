(() => {
  const key = 'bild-ton-klick-v2';
  let data = {};
  let available = true;
  try {
    data = JSON.parse(localStorage.getItem(key)) || {};
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    available = false;
  }
  RL.saved = {
    get items() { return Object.entries(data); },
    get available() { return available; },
    has(id) { return Object.hasOwn(data, id); },
    set(id, item) { data[id] = item; persist(); },
    remove(id) { delete data[id]; persist(); }
  };
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      available = false;
    }
    document.dispatchEvent(new Event('saved-change'));
  }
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
