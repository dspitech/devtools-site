const CATS = {base:'Outils de base', langages:'Langages', donnees:'Données', conteneurs:'Conteneurs', kubernetes:'Kubernetes', iac:'Infrastructure as Code', cloud:'Cloud', cicd:'CI/CD', qualite:'Qualité du code', securite:'Sécurité et défense', pentest:'Audit et pentest', reseau:'Réseau', stockage:'Stockage et sauvegarde', prevu:'Prévus, pas encore automatisés'};
const NAMES = {tous:'Tout le catalogue', developpeur:'Développeur', fullstack:'Fullstack', devops:'DevOps / SRE', dataops:'DataOps', cybersecurite:'Cybersécurité', reseau:'Réseau', complet:'Complet'};
const $ = s => document.querySelector(s);
const asked = new URLSearchParams(location.search).get('profil');
let profile = Object.hasOwn(NAMES, asked) ? asked : 'tous';

function render() {
  const q = $('#search').value.trim().toLowerCase();
  const shown = TOOLS.filter(([name]) => (profile === 'tous' || PROFILES[profile].includes(name)) && name.includes(q));
  $('#list').innerHTML = Object.entries(CATS).map(([id, label]) => {
    const items = shown.filter(t => t[1] === id);
    if (!items.length) return '';
    return `<section class="cat"><h2>${label} <span>${items.length}</span></h2><ul>${items.map(([name]) =>
      `<li><a href="outil.html?nom=${name}"><code>${name}</code></a></li>`).join('')}</ul></section>`;
  }).join('');
  const ready = shown.filter(t => t[2]).length;
  $('#total').textContent = shown.length
    ? `${ready} logiciels installables` + (shown.length > ready ? ` et ${shown.length - ready} prévus` : '') + (profile === 'tous' || q ? '' : `, avec devtools install --profile ${profile}`)
    : 'Aucun logiciel trouvé. Essayez un autre nom ou le filtre « Tout le catalogue ».';
  document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === profile));
}

Object.entries(NAMES).forEach(([id, name]) => {
  const b = document.createElement('button');
  b.dataset.p = id;
  b.textContent = name;
  b.onclick = () => { profile = id; render(); };
  $('#filters').append(b);
});
$('#search').oninput = render;
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
render();

