const profiles = [
  ['Développeur', 'developpeur', 42, 'git, docker, python3, nodejs, golang, java'],
  ['Fullstack', 'fullstack', 52, 'nodejs, psql, redis-cli, nginx, aws-cli'],
  ['DevOps / SRE', 'devops', 65, 'kubectl, helm, terraform, ansible, trivy'],
  ['DataOps', 'dataops', 35, 'python3, jupyterlab, duckdb, dvc, psql'],
  ['Cybersécurité', 'cybersecurite', 80, 'nmap, nuclei, lynis, sqlmap, gitleaks'],
  ['Réseau', 'reseau', 42, 'nmap, tcpdump, wireguard, openvpn, iperf3'],
  ['Complet', 'complet', 129, 'tous les outils automatisés']
];
const commands = [
  ['setup', 'Menu interactif'], ['profiles', 'Liste les profils'],
  ['list [categorie]', 'Liste les outils'], ['install --profile devops', 'Installe un profil'],
  ['install terraform kubectl', 'Installe des outils précis'], ['install --dry-run docker', 'Simule sans modifier'],
  ['install -y docker', 'Installe sans confirmation'], ['install --upgrade k9s', 'Réinstalle un outil présent'],
  ['install -v docker', 'Affiche les détails'], ['doctor', 'Vérifie la machine'],
  ['report [--json]', 'Relit le dernier rapport'], ['auth login|status|logout', 'Gère le jeton GitHub']
];
const $ = s => document.querySelector(s);

$('#profiles').innerHTML = profiles.map(p => `<tr><td>${p[0]}</td><td><code>${p[1]}</code></td><td>${p[2]}</td></tr>`).join('');
$('#commands').innerHTML = commands.map(c => `<tr><td><code>devtools ${c[0]}</code></td><td>${c[1]}</td></tr>`).join('');

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function show(i) {
  const [, id, count, sample] = profiles[i];
  const text = `$ devtools install --profile ${id}\n\n${count} outils à installer :\n${sample}${id === 'complet' ? '' : '…'}\n\nContinuer ? [o/N]`;
  clearInterval(timer);
  let n = calm ? text.length : 0;
  $('#out').textContent = text.slice(0, n);
  timer = setInterval(() => {
    $('#out').textContent = text.slice(0, ++n);
    if (n >= text.length) clearInterval(timer);
  }, 18);
  document.querySelectorAll('#choices button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
profiles.forEach((p, i) => {
  const b = document.createElement('button');
  b.textContent = p[0];
  b.onclick = () => show(i);
  $('#choices').append(b);
});
show(2);

document.querySelectorAll('[data-tab]').forEach(tab => tab.onclick = () => {
  document.querySelectorAll('[data-tab]').forEach(t => t.setAttribute('aria-pressed', t === tab));
  document.querySelectorAll('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== tab.dataset.tab);
});

document.querySelectorAll('.code').forEach(block => {
  const b = document.createElement('button');
  b.className = 'copy';
  b.textContent = 'Copier';
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(block.querySelector('pre').textContent);
      b.textContent = 'Copié';
    } catch {
      b.textContent = 'Sélectionnez le texte';
    }
    setTimeout(() => b.textContent = 'Copier', 2000);
  };
  block.append(b);
});

$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => { $('nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); };

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  let current = '';
  document.querySelectorAll('section[id]').forEach(s => { if (s.getBoundingClientRect().top < 160) current = '#' + s.id; });
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === current));
}, { passive: true });

function count(el) {
  const end = +el.dataset.count, start = performance.now();
  const step = now => {
    const t = Math.min((now - start) / 1200, 1);
    el.textContent = Math.round(end * t);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(count);
    seen.unobserve(e.target);
  }), { threshold: 0.05 });
  document.querySelectorAll('main > section:not(.hero), .stats').forEach(el => {
    el.classList.add('reveal');
    seen.observe(el);
  });
}
