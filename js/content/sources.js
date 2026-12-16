RL.sources=[
{id:'ddpm',title:'Ho, Jain & Abbeel: Denoising Diffusion Probabilistic Models (2020)',url:'https://arxiv.org/abs/2006.11239',note:'Forschung · Training durch Rauschvorhersage; Rückwärtsprozess.'},
{id:'ldm',title:'Rombach et al.: Latent Diffusion Models (2022)',url:'https://arxiv.org/abs/2112.10752',note:'Forschung · Latenter Bildraum und Konditionierung über Cross-Attention.'},
{id:'ddim',title:'Song, Meng & Ermon: Denoising Diffusion Implicit Models (2021)',url:'https://arxiv.org/abs/2010.02502',note:'Forschung · Deterministische Samplingpfade bei gleichem Startzustand.'},
{id:'seed',title:'Hugging Face Diffusers: Reproducibility',url:'https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds',note:'Offizielle Dokumentation · Seeds, Generatorzustand und Grenzen der Reproduzierbarkeit.'},
{id:'edit',title:'Hugging Face Diffusers: Inpainting',url:'https://huggingface.co/docs/diffusers/using-diffusers/inpaint',note:'Offizielle Dokumentation · Bild, Maske und Text als Eingaben.'},
{id:'img',title:'Hugging Face Diffusers: Image-to-image',url:'https://huggingface.co/docs/diffusers/using-diffusers/img2img',note:'Offizielle Dokumentation · Stärke der erneuten Verrauschung.'},
{id:'music',title:'Copet et al.: Simple and Controllable Music Generation (2023)',url:'https://arxiv.org/abs/2306.05284',note:'Forschung · MusicGen nutzt komprimierte Audiotokens und Text- oder Melodiebedingungen.'},
{id:'blm',title:'BLM: Halluzinationen',url:'https://www.blm.de/de/wir-foerdern/medienkompetenz/informationsangebote/ki-suchmaschinen/halluzinationen.cfm',note:'Deutschsprachige Medienbildung · Plausibilität, Websuche und Quellenprüfung.'},
{id:'hall',title:'OpenAI: Why language models hallucinate (2025)',url:'https://openai.com/index/why-language-models-hallucinate/',note:'Forschungserläuterung des Herstellers · Raten, Enthaltung und Bewertungsanreize; Herstellerperspektive mitbedenken.'},
{id:'vz',title:'Verbraucherzentrale: Dark Patterns',url:'https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinedienste/dark-patterns-so-wollen-websites-und-apps-sie-manipulieren-58082',note:'Deutschsprachiger Lesetext · Manipulationsmechanismen und Gegenstrategien.'},
{id:'types',title:'Deceptive Patterns: Typen manipulativer Gestaltung',url:'https://deceptive.design/types/',note:'Sammlung von Harry Brignull und Team · Voreinstellungen, Hindernisse und emotionaler Druck.'},
{id:'edpb',title:'Europäischer Datenschutzausschuss: Guidelines 03/2022 (Fassung 2023)',url:'https://www.edpb.europa.eu/documents/guideline/guidelines-032022-on-deceptive-design-patterns-in-social-media-platform_en',note:'Offizielle Leitlinien · Gestaltung von Datenschutzentscheidungen in sozialen Medien.'},
];
RL.sourceLinks=ids=>ids.map(id=>{const s=RL.sources.find(s=>s.id===id);return `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title}</a>`;}).join(' · ');
RL.sources.push(
  {id:'deepfake',title:'Polizeiliche Kriminalprävention · Deepfake-Betrug erkennen',url:'https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/deepfake-betrug/'},
  {id:'piper',title:'Piper · Synthetische Stimme für die Hörbeispiele, Datensatz Thorsten (CC0)',url:'https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD'},
  {id:'tokens',title:'Google · Wie ein Sprachmodell die nächste Einheit vorhersagt',url:'https://developers.google.com/machine-learning/crash-course/llm'},
  {id:'recs',title:'Google · Sortierung und Vielfalt in Empfehlungssystemen',url:'https://developers.google.com/machine-learning/recommendation/dnn/re-ranking'},
  {id:'earthrise',title:'NASA · Apollo 8, Earthrise. Foto von William Anders, 1968',url:'https://www.nasa.gov/mission/apollo-8/'},
  {id:'chorus',title:'NASA und University of Iowa · Chorus, Messdaten der Van-Allen-Sonden',url:'https://www.nasa.gov/missions/mms/nasa-listens-in-as-electrons-whistle-while-they-work/'},
  {id:'spatzen',title:'Christian Morgenstern · Die drei Spatzen, in Klein Irmchen, 1921',url:'https://de.wikisource.org/wiki/Die_drei_Spatzen'}
);
RL.sources.push(
  {id:'sampling',title:'Hugging Face · Temperatur und Zufall bei der Wortauswahl',url:'https://huggingface.co/docs/transformers/v4.52.2/en/internal/generation_utils'},
  {id:'pitch',title:'MDN · Abspieltempo und Tonhöhe',url:'https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/preservesPitch'},
  {id:'sequencer',title:'MDN · Einen Rhythmus mit Web Audio programmieren',url:'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques'}
);
