#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
NC='\033[0m'

log()  { echo -e "${CYAN}  →${NC} $1"; }
ok()   { echo -e "${GREEN}  ✔${NC} $1"; }
warn() { echo -e "${YELLOW}  ⚠${NC} $1"; }
err()  { echo -e "${RED}  ✘${NC} $1"; exit 1; }

echo ""
echo -e "${CYAN}┌─────────────────────────────────────────────┐${NC}"
echo -e "${CYAN}│         Project Setup Wizard                │${NC}"
echo -e "${CYAN}└─────────────────────────────────────────────┘${NC}"
echo ""

# ---- Prerequisites ----
command -v node >/dev/null 2>&1 || err "Node.js is required (>= 18)"
command -v pnpm >/dev/null 2>&1 || err "pnpm is required (>= 9)"

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
[ "$NODE_VERSION" -ge 18 ] || err "Node.js >= 18 required (found v$(node -v))"

# ---- Gather inputs ----
PROJECT_NAME="${1:-}"

if [ -z "$PROJECT_NAME" ]; then
  read -r -p "$(echo -e "${CYAN}  Project name:${NC} ")" PROJECT_NAME
  PROJECT_NAME="${PROJECT_NAME:-my-app}"
fi

AUTH="${2:-}"
if [ -z "$AUTH" ]; then
  echo -e "${CYAN}  Authentication:${NC}"
  echo "    1) Single tenant (JWT) [default]"
  echo "    2) Multi-tenant (JWT + organizations)"
  echo "    3) None"
  read -r -p "$(echo -e "    Choose [1]: ")" AUTH_CHOICE
  case "${AUTH_CHOICE:-1}" in
    1|"") AUTH="single-tenant" ;;
    2)    AUTH="multi-tenant" ;;
    3)    AUTH="none" ;;
    *)    err "Invalid choice" ;;
  esac
fi

STORAGE="${3:-}"
if [ -z "$STORAGE" ]; then
  echo -e "${CYAN}  File storage:${NC}"
  echo "    1) GridFS (MongoDB) [default]"
  echo "    2) MinIO (S3-compatible)"
  echo "    3) Redis"
  echo "    4) None"
  read -r -p "$(echo -e "    Choose [1]: ")" STORAGE_CHOICE
  case "${STORAGE_CHOICE:-1}" in
    1|"") STORAGE="gridfs" ;;
    2)    STORAGE="minio" ;;
    3)    STORAGE="redis" ;;
    4)    STORAGE="none" ;;
    *)    err "Invalid choice" ;;
  esac
fi

CACHE="${4:-}"
if [ -z "$CACHE" ]; then
  echo -e "${CYAN}  Cache / queue:${NC}"
  echo "    1) None [default]"
  echo "    2) Redis"
  read -r -p "$(echo -e "    Choose [1]: ")" CACHE_CHOICE
  case "${CACHE_CHOICE:-1}" in
    1|"") CACHE="none" ;;
    2)    CACHE="redis" ;;
    *)    err "Invalid choice" ;;
  esac
fi

FRONTEND="${5:-}"
if [ -z "$FRONTEND" ]; then
  read -r -p "$(echo -e "${CYAN}  Include frontend? (Y/n):${NC} ")" FRONTEND_CHOICE
  case "${FRONTEND_CHOICE:-y}" in
    y|Y|"") FRONTEND="true" ;;
    n|N)     FRONTEND="false" ;;
    *)       err "Invalid choice" ;;
  esac
fi

echo ""
log "Configuring project '${PROJECT_NAME}'..."
log "  Auth:         ${AUTH}"
log "  File storage: ${STORAGE}"
log "  Cache:        ${CACHE}"
log "  Frontend:     ${FRONTEND}"
echo ""

# ---- Run hygen generator ----
log "Running code generator..."
HYGEN_OVERWRITE=true npx hygen new init \
  --projectName "$PROJECT_NAME" \
  --auth "$AUTH" \
  --fileStorage "$STORAGE" \
  --cache "$CACHE" \
  --includeFrontend "$FRONTEND" << ""
ok "Generator complete"

# ---- Clean up ----
log "Cleaning up template tooling..."
rm -rf _templates init.sh
ok "Removed generator templates"

# ---- Install dependencies ----
log "Installing dependencies..."
pnpm install
ok "Dependencies installed"

# ---- Init git ----
if ! [ -d .git ]; then
  log "Initializing git repository..."
  git init
  ok "Git initialized"
fi

# ---- Done ----
echo ""
echo -e "${GREEN}┌─────────────────────────────────────────────┐${NC}"
echo -e "${GREEN}│  Project '${PROJECT_NAME}' is ready!          ${NC}"
echo -e "${GREEN}└─────────────────────────────────────────────┘${NC}"
echo ""
echo -e "  ${CYAN}Start developing:${NC}"
echo -e "    cd ${SCRIPT_DIR}"
echo -e "    pnpm dev"
echo ""
echo -e "  ${CYAN}API docs:${NC}"
echo -e "    http://localhost:3001/api"
echo ""

if [ "$FRONTEND" = "true" ]; then
  echo -e "  ${CYAN}Frontend:${NC}"
  echo -e "    http://localhost:3000"
  echo ""
fi
