const CATS = {base:'Outils de base', langages:'Langages', donnees:'Données', conteneurs:'Conteneurs', kubernetes:'Kubernetes', iac:'Infrastructure as Code', cloud:'Cloud', cicd:'CI/CD', qualite:'Qualité du code', securite:'Sécurité et défense', pentest:'Audit et pentest', reseau:'Réseau', stockage:'Stockage et sauvegarde', prevu:'Prévus'};
const NAMES = {developpeur:'Développeur', fullstack:'Fullstack', devops:'DevOps / SRE', dataops:'DataOps', cybersecurite:'Cybersécurité', reseau:'Réseau', complet:'Complet'};
const METHODS = {apt:'les dépôts Ubuntu (APT)', repo:'le dépôt officiel de l’éditeur', pipx:'PyPI, avec pipx', github:'une release GitHub, vérifiée par SHA-256', script:'une procédure d’installation dédiée'};
const $ = s => document.querySelector(s);
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));

const tool = TOOLS.find(t => t[0] === new URLSearchParams(location.search).get('nom'));
if (!tool) {
  $('#detail').innerHTML = '<h1>Logiciel introuvable</h1><p><a href="outils.html">Retour à la liste des logiciels</a></p>';
} else {
  const [name, cat, ready, method] = tool;
  const inside = Object.keys(PROFILES).filter(p => PROFILES[p].includes(name)).map(p => NAMES[p]);
  const related = TOOLS.filter(t => t[1] === cat && t[0] !== name);
  document.title = `${name} : description | devtools`;
  $('#detail').innerHTML = `<p><a href="outils.html">← Tous les logiciels</a></p>
<h1>${name}</h1><p class="tag">${CATS[cat]}</p>
<h2>Présentation</h2><p>${DESC[name]}.</p>
<h2>À quoi il sert</h2><ul>${USES[name].map(u => `<li>${u[0].toUpperCase() + u.slice(1)}</li>`).join('')}</ul>`
  + (ready ? `<h2>Exemple de commande</h2><pre>${EX[name]}</pre>
<h2>Installation avec devtools</h2><pre>devtools install ${name}</pre>
<p>devtools l’installe depuis ${METHODS[method]}.</p>
<h2>Profils qui l’incluent</h2><p>${inside.join(', ')}</p>`
  : '<h2>Disponibilité</h2><p>devtools n’installe pas encore ce logiciel automatiquement.</p>')
  + (cat === 'pentest' ? '<p><strong>À utiliser uniquement sur des systèmes que vous possédez ou avec une autorisation écrite.</strong></p>' : '')
  + `<h2>Dans la même catégorie</h2><div class="related">${related.map(t => `<a href="outil.html?nom=${t[0]}">${t[0]}</a>`).join('')}</div>`;
}
