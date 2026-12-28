# devtools

![CI](https://github.com/dspitech/devtools/actions/workflows/ci.yml/badge.svg)
![Ubuntu](https://img.shields.io/badge/Ubuntu-22.04%20%7C%2024.04-E95420)
![Licence](https://img.shields.io/badge/licence-MIT-blue)

**Préparez un poste Ubuntu complet en une commande, selon votre métier.**

`devtools` installe les outils dont vous avez besoin (développement, DevOps, données, cybersécurité, réseau), puis affiche un rapport de ce qui a réussi ou échoué.

<img width="1887" height="652" alt="image" src="https://github.com/user-attachments/assets/316f1d6f-e0cc-4e3e-bf5d-a3037b5c9fdd" />

## Sommaire

- [À quoi sert devtools](#à-quoi-sert-devtools)
- [Avantages](#avantages)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Première utilisation](#première-utilisation)
- [Profils](#profils)
- [Commandes](#commandes)
- [Jeton GitHub](#jeton-github)
- [Rapports et journaux](#rapports-et-journaux)
- [Mise à jour](#mise-à-jour)
- [Désinstallation](#désinstallation)
- [Dépannage](#dépannage)
- [Questions fréquentes](#questions-fréquentes)
- [Sécurité](#sécurité)
- [Contribuer](#contribuer)

## À quoi sert devtools

Configurer une nouvelle machine prend du temps : chercher chaque documentation, ajouter des dépôts, télécharger des binaires, vérifier les versions. `devtools` regroupe ces étapes. Vous choisissez un profil, il installe les outils correspondants.

Il convient aux développeurs, aux équipes DevOps, aux étudiants et aux formateurs qui préparent des machines de TP.

## Avantages

- **Un menu par métier :** vous installez seulement ce qui vous concerne.
- **Sources officielles :** dépôts Ubuntu, dépôts des éditeurs, PyPI et releases GitHub.
- **Téléchargements contrôlés :** les binaires GitHub sont vérifiés par leur empreinte SHA-256.
- **Relançable :** les outils déjà présents ne sont pas réinstallés.
- **Tolérant aux pannes :** un échec n'arrête pas les autres installations.
- **Traçable :** rapport texte et JSON, journal détaillé.
- **Sobre :** il ne démarre aucun serveur exposé, ne crée aucun mot de passe par défaut et ne modifie pas le pare-feu.
- **Simulation :** `--dry-run` montre ce qui serait fait, sans rien modifier.

## Prérequis

| Élément | Exigence |
|---|---|
| Système | Ubuntu 22.04 ou 24.04 |
| Processeur | amd64 (`x86_64`) recommandé ; les binaires GitHub ne fonctionnent pas sur arm64 |
| Droits | Un compte avec `sudo` |
| Disque | 3 Go libres au minimum, bien davantage pour le profil complet |
| Réseau | Accès à Internet |

## Installation

### Méthode 1 : dépôt APT (recommandée)

Copiez le bloc entier dans un terminal :

```bash
sudo apt update
sudo apt install -y curl ca-certificates
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://dspitech.github.io/devtools/devtools.gpg | sudo tee /etc/apt/keyrings/devtools.gpg >/dev/null
echo "deb [signed-by=/etc/apt/keyrings/devtools.gpg] https://dspitech.github.io/devtools stable main" | sudo tee /etc/apt/sources.list.d/devtools.list
sudo apt update
sudo apt install -y devtools
```

Vérifiez :

```bash
devtools version
devtools doctor
```

Toutes les lignes de `doctor` doivent afficher `OK`.

### Méthode 2 : fichier `.deb`

Sans ajouter de dépôt (les mises à jour restent manuelles) :

```bash
wget https://github.com/dspitech/devtools/releases/download/v1.0.0/devtools_1.0.0_all.deb
sudo apt install -y ./devtools_1.0.0_all.deb
```

### Méthode 3 : depuis le code source

```bash
sudo apt install -y git make dpkg-dev
git clone https://github.com/dspitech/devtools.git
cd devtools
make deb
sudo apt install -y ./dist/devtools_*_all.deb
```

## Première utilisation

```bash
devtools setup
```

1. Choisissez le numéro de votre profil.
2. Relisez la liste des outils et confirmez avec `o`.
3. Si vous n'avez pas de jeton GitHub, `devtools` vous propose d'en ajouter un.
4. Saisissez votre mot de passe `sudo`.
5. Patientez, puis lisez le rapport.

Lancez `devtools` avec votre compte habituel, **sans `sudo` devant** : il demande les droits quand il en a besoin, et vos rapports restent dans votre dossier personnel.

Après l'installation, ouvrez un nouveau terminal.

## Profils

| N° | Profil | Nom en ligne de commande | Outils |
|---|---|---|---|
| 1 | Développeur (langages, Git, Docker) | `developpeur` | 42 |
| 2 | Développeur fullstack (développeur + web, bases de données, cloud) | `fullstack` | 52 |
| 3 | DevOps / SRE (Kubernetes, IaC, CI/CD, cloud) | `devops` | 65 |
| 4 | DataOps (Python, Jupyter, DuckDB, bases de données) | `dataops` | 35 |
| 5 | Cybersécurité (audit, reconnaissance, pentest, défense) | `cybersecurite` | 80 |
| 6 | Administrateur réseau | `reseau` | 42 |
| 7 | Complet (tous les outils automatisés) | `complet` | 129 |

Le catalogue compte **129 outils installables**.

<details>
<summary><b>Développeur (langages, Git, Docker)</b> : 42 outils</summary>

git, curl, wget, vim, nano, htop, tmux, tree, zip, unzip, jq, make, build-essential, zsh, fzf, bat, fd-find, ripgrep, btop, ncdu, direnv, rsync, yq, python3, pipx, python3-venv, golang, java, maven, nodejs, npm, rustc, cargo, docker, compose, buildx, lazydocker, lazygit, gh, pre-commit, shellcheck, sqlite3

</details>

<details>
<summary><b>Développeur fullstack (développeur + web, bases de données, cloud)</b> : 52 outils</summary>

git, curl, wget, vim, nano, htop, tmux, tree, zip, unzip, jq, make, build-essential, zsh, fzf, bat, fd-find, ripgrep, btop, ncdu, direnv, rsync, yq, python3, pipx, python3-venv, golang, java, maven, nodejs, npm, rustc, cargo, psql, redis-cli, sqlite3, jupyterlab, dvc, streamlit, duckdb, docker, compose, buildx, lazydocker, lazygit, gh, pre-commit, shellcheck, nginx, certbot, aws-cli, azure-cli

</details>

<details>
<summary><b>DevOps / SRE (Kubernetes, IaC, CI/CD, cloud)</b> : 65 outils</summary>

git, curl, wget, vim, nano, htop, tmux, tree, zip, unzip, jq, make, build-essential, zsh, fzf, bat, fd-find, ripgrep, btop, ncdu, direnv, rsync, yq, docker, compose, buildx, podman, lazydocker, dive, kubectl, kubeadm, helm, kubectx, k9s, kind, kustomize, kubeconform, popeye, stern, terraform, packer, vagrant, ansible, ansible-lint, terragrunt, tflint, terraform-docs, aws-cli, azure-cli, gcloud, gh, argocd, act, lazygit, shellcheck, pre-commit, hadolint, python3, pipx, vault, trivy, gitleaks, checkov, cosign, conftest

</details>

<details>
<summary><b>DataOps (Python, Jupyter, DuckDB, bases de données)</b> : 35 outils</summary>

git, curl, wget, vim, nano, htop, tmux, tree, zip, unzip, jq, make, build-essential, zsh, fzf, bat, fd-find, ripgrep, btop, ncdu, direnv, rsync, yq, psql, redis-cli, sqlite3, jupyterlab, dvc, streamlit, duckdb, python3, pipx, python3-venv, docker, compose

</details>

<details>
<summary><b>Cybersécurité (audit, reconnaissance, pentest, défense)</b> : 80 outils</summary>

git, curl, wget, vim, nano, htop, tmux, tree, zip, unzip, jq, make, build-essential, zsh, fzf, bat, fd-find, ripgrep, btop, ncdu, direnv, rsync, yq, vault, age, fail2ban, ufw, lynis, clamav, auditd, checkov, semgrep, gitleaks, trivy, conftest, cosign, nikto, hydra, sqlmap, john, sslscan, dirb, nbtscan, whatweb, binwalk, radare2, masscan, tshark, netdiscover, arp-scan, nuclei, subfinder, httpx, naabu, dnsx, katana, ffuf, gobuster, feroxbuster, nginx, certbot, nmap, net-tools, traceroute, tcpdump, dnsutils, whois, mtr-tiny, iperf3, netcat-openbsd, socat, httpie, sshpass, autossh, openvpn, wireguard, python3, pipx, golang, docker

</details>

<details>
<summary><b>Administrateur réseau</b> : 42 outils</summary>

git, curl, wget, vim, nano, htop, tmux, tree, zip, unzip, jq, make, build-essential, zsh, fzf, bat, fd-find, ripgrep, btop, ncdu, direnv, rsync, yq, nginx, certbot, nmap, net-tools, traceroute, tcpdump, dnsutils, whois, mtr-tiny, iperf3, netcat-openbsd, socat, httpie, sshpass, autossh, openvpn, wireguard, ufw, fail2ban

</details>

Encore non automatisés : k3s, minikube, helmfile, skaffold, opentofu, pulumi, azd, bicep, oci-cli, doctl, gitlab-runner, jenkins, flux, grype, syft, sops, prometheus, grafana, loki, metasploit, amass, crowdsec, osquery.

## Commandes

| Commande | Effet |
|---|---|
| `devtools setup` | Menu interactif |
| `devtools profiles` | Liste les profils |
| `devtools list [categorie]` | Liste les outils du catalogue |
| `devtools install --profile devops` | Installe un profil sans menu |
| `devtools install terraform kubectl` | Installe des outils précis |
| `devtools install --dry-run docker` | Simule, sans rien modifier |
| `devtools install -y docker` | Installe sans demander de confirmation |
| `devtools install --upgrade k9s` | Relance l'installation d'un outil présent |
| `devtools install -v docker` | Affiche tous les détails |
| `devtools doctor` | Vérifie la machine |
| `devtools report [--json]` | Relit le dernier rapport |
| `devtools auth login` | Enregistre un jeton GitHub |

## Jeton GitHub

Sans jeton, GitHub limite à 60 requêtes par heure, ce qui peut bloquer les gros profils.

1. Ouvrez <https://github.com/settings/personal-access-tokens/new>.
2. Donnez un nom et une date d'expiration.
3. Choisissez l'accès aux dépôts publics uniquement, sans ajouter de permission.
4. Générez le jeton et copiez-le.

```bash
devtools auth login
devtools auth status
devtools auth logout
```

La saisie est masquée. La variable d'environnement `GITHUB_TOKEN` est aussi reconnue. Ne partagez jamais votre jeton.

## Rapports et journaux

Ils se trouvent dans `~/.local/state/devtools/`.

| État | Signification |
|---|---|
| `OK` | Installé pendant cette exécution |
| `DEJA` | Déjà présent, non modifié |
| `ECHEC` | Non installé, voir le journal |

## Mise à jour

`devtools` lui-même, avec la méthode 1 :

```bash
sudo apt update
sudo apt install --only-upgrade devtools
```

Les outils installés par APT suivent `sudo apt upgrade`. Pour les binaires GitHub et AWS CLI, utilisez `devtools install --upgrade <outil>`. Pour les outils pipx : `sudo PIPX_HOME=/opt/pipx PIPX_BIN_DIR=/usr/local/bin pipx upgrade-all`.

## Désinstallation

Retirer `devtools` et son dépôt :

```bash
devtools auth logout
sudo apt purge -y devtools
sudo rm -f /etc/apt/sources.list.d/devtools.list /etc/apt/keyrings/devtools.gpg
rm -rf ~/.local/state/devtools ~/.config/devtools
sudo apt update
```

**Les outils installés restent en place.** Retirez-les selon leur origine, par exemple `sudo apt purge <paquet>` ou `sudo rm /usr/local/bin/<outil>`. Les dépôts ajoutés sont les fichiers `/etc/apt/sources.list.d/devtools-*.list`.

## Dépannage

| Problème | Solution |
|---|---|
| `curl` répond 404 à l'installation | La publication n'est pas disponible : essayez plus tard ou ouvrez une issue |
| `n'est pas signé` ou `NO_PUBKEY` | Retéléchargez la clé avec la commande de la méthode 1 |
| `devtools: command not found` | Ouvrez un nouveau terminal, puis vérifiez avec `dpkg -l devtools` |
| `API GitHub refusée` | `devtools auth status`, puis `devtools auth login` |
| Un outil affiche `ECHEC` | Lisez le journal indiqué, puis relancez `devtools install <outil>` |
| `Une autre installation devtools est en cours` | Attendez la fin de la première |
| Docker demande `sudo` | `sudo usermod -aG docker "$USER"`, puis reconnectez-vous |

Le groupe `docker` donne des droits équivalents à `root`. N'y ajoutez que des comptes de confiance.

## Questions fréquentes

**Puis-je relancer `devtools setup` avec un autre profil ?** Oui. Seuls les outils manquants sont ajoutés.

**Fonctionne-t-il sur Debian ou WSL ?** Seul Ubuntu est pris en charge. WSL n'a pas été testé.

**Les versions sont-elles figées ?** Non. Vous obtenez celles disponibles au moment de l'installation.

**Puis-je utiliser les outils de sécurité librement ?** Uniquement sur des systèmes que vous possédez ou pour lesquels vous avez une autorisation écrite.

## Sécurité

Essayez d'abord sur une machine de test. Les garanties et les limites sont décrites dans [SECURITY.md](SECURITY.md).

## Contribuer

Consultez [CONTRIBUTING.md](CONTRIBUTING.md), le [journal des modifications](CHANGELOG.md), l'[architecture](docs/ARCHITECTURE.md) et le [guide de publication](PUBLIER.md).

## Licence

[MIT](LICENSE). Chaque outil installé conserve sa propre licence.
