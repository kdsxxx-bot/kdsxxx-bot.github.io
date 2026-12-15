#!/usr/bin/env bash
# Installa sul server di casa l'esecutore del banco di Parnassum (prove automatiche a ogni pubblicazione).
# Uso, nel terminale del server:   bash <(curl -fsSL https://kdsxxx-bot.github.io/strumenti/installa-banco-parnassum.sh)
# Si può rilanciare: se l'esecutore c'è già, lo riaccende soltanto.
set -euo pipefail

REPO="kdsxxx-bot/ravel-master"
DIR="$HOME/esecutore-parnassum"
NOME="casa-parnassum"
say() { printf '\n\033[1m%s\033[0m\n' "$*"; }

# 1. Già installato? Allora basta riaccenderlo.
if [ -f "$DIR/.runner" ]; then
  say "L'esecutore c'è già: lo installo come servizio (se manca) e lo riaccendo."
  cd "$DIR"
  sudo ./svc.sh status >/dev/null 2>&1 || sudo ./svc.sh install "$USER"
  sudo ./svc.sh start || true
  sudo ./svc.sh status | head -5
  say "Fatto. Su GitHub, in Runners, «$NOME» deve avere il pallino verde."
  exit 0
fi

# 2. Programmi che servono al banco: Node 20 o più, Python con venv, curl, tar.
say "Controllo i programmi che servono..."
NEED=()
command -v curl >/dev/null || NEED+=(curl)
command -v python3 >/dev/null || NEED+=(python3)
python3 -c 'import venv' 2>/dev/null || NEED+=(python3-venv)
if [ ${#NEED[@]} -gt 0 ]; then sudo apt-get update -qq && sudo apt-get install -y -qq "${NEED[@]}"; fi
NODE_OK=0
if command -v node >/dev/null; then [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ] && NODE_OK=1; fi
if [ "$NODE_OK" = 0 ]; then
  say "Installo Node 20..."
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - >/dev/null
  sudo apt-get install -y -qq nodejs
fi

# 3. Codice di registrazione: da gh, se è collegato a GitHub; altrimenti lo si incolla.
TOKEN=""
if command -v gh >/dev/null && gh auth status >/dev/null 2>&1; then
  TOKEN="$(gh api -X POST "repos/$REPO/actions/runners/registration-token" --jq .token 2>/dev/null || true)"
fi
if [ -z "$TOKEN" ]; then
  say "Serve un codice da GitHub (vale un'ora). Aprilo da qui:"
  echo "   https://github.com/$REPO/settings/actions/runners/new"
  echo "   Nella riga che comincia con ./config.sh, copia il testo dopo --token"
  read -r -p "Incolla qui il codice e premi Invio: " TOKEN </dev/tty
fi
[ -n "$TOKEN" ] || { echo "Nessun codice: mi fermo."; exit 1; }

# 4. Scarica l'esecutore di GitHub, ultima versione.
say "Scarico l'esecutore di GitHub..."
VER="$(curl -fsSL https://api.github.com/repos/actions/runner/releases/latest | python3 -c 'import sys,json; print(json.load(sys.stdin)["tag_name"].lstrip("v"))')"
case "$(uname -m)" in x86_64) ARCH=x64;; aarch64|arm64) ARCH=arm64;; *) ARCH=x64;; esac
mkdir -p "$DIR" && cd "$DIR"
curl -fsSL -o runner.tgz "https://github.com/actions/runner/releases/download/v$VER/actions-runner-linux-$ARCH-$VER.tar.gz"
tar xzf runner.tgz && rm runner.tgz

# 5. Registra, installa come servizio, accende.
say "Registro e accendo l'esecutore..."
./config.sh --url "https://github.com/$REPO" --token "$TOKEN" --labels parnassum --name "$NOME" --unattended --replace
sudo ./svc.sh install "$USER"
sudo ./svc.sh start
sudo ./svc.sh status | head -5

say "Fatto. Su GitHub, in Settings › Actions › Runners, «$NOME» deve avere il pallino verde. Dillo a Claude."
