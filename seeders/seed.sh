#!/bin/bash
# ============================================================
# SCRIPT DE SEED - Plateforme GRC
# ============================================================
# Execute tous les fichiers SQL de seed dans l'ordre correct
# pour initialiser la base de donnees avec les donnees de base.
#
# Usage:
#   ./seeders/seed.sh              (connexion locale port 1003)
#   ./seeders/seed.sh --docker     (connexion via docker exec)
#
# Pre-requis:
#   - PostgreSQL accessible (via docker ou local)
#   - Les tables doivent exister (lancer le backend une fois avec synchronize:true)
#
# Premier utilisateur admin:
#   Email: koffi.dossou@example.bj
#   NPI:   10020030040
#   MDP:   Dossou@2026
# ============================================================

set -e

# Couleurs
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration base de donnees
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-1003}"
DB_USER="${DB_USER:-grc_user}"
DB_PASSWORD="${DB_PASSWORD:-grc_password}"
DB_NAME="${DB_NAME:-grc_db}"
DOCKER_CONTAINER="${DOCKER_CONTAINER:-app-grc-db-1}"

# Repertoire du script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}============================================================${NC}"
echo -e "${BLUE}       SEED - Plateforme GRC                                ${NC}"
echo -e "${BLUE}============================================================${NC}"
echo ""

# Fonction d'execution SQL
run_sql() {
    local file="$1"
    local filename=$(basename "$file")

    if [ "$USE_DOCKER" = true ]; then
        docker exec -i "$DOCKER_CONTAINER" psql -U "$DB_USER" -d "$DB_NAME" < "$file" > /dev/null 2>&1
    else
        PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -f "$file" > /dev/null 2>&1
    fi

    if [ $? -eq 0 ]; then
        echo -e "  ${GREEN}OK${NC}  $filename"
    else
        echo -e "  ${RED}ERREUR${NC}  $filename"
        # Retry with output for debugging
        if [ "$USE_DOCKER" = true ]; then
            docker exec -i "$DOCKER_CONTAINER" psql -U "$DB_USER" -d "$DB_NAME" < "$file" 2>&1 | tail -5
        else
            PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -f "$file" 2>&1 | tail -5
        fi
        return 1
    fi
}

# Detecter le mode de connexion
USE_DOCKER=false
if [ "$1" = "--docker" ]; then
    USE_DOCKER=true
    echo -e "${YELLOW}Mode: Docker (container: $DOCKER_CONTAINER)${NC}"
else
    echo -e "${YELLOW}Mode: Connexion directe ($DB_HOST:$DB_PORT)${NC}"
fi

# Tester la connexion
echo ""
echo -e "${BLUE}Test de connexion...${NC}"
if [ "$USE_DOCKER" = true ]; then
    docker exec "$DOCKER_CONTAINER" psql -U "$DB_USER" -d "$DB_NAME" -c "SELECT 1;" > /dev/null 2>&1
else
    PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "SELECT 1;" > /dev/null 2>&1
fi

if [ $? -ne 0 ]; then
    echo -e "${RED}Impossible de se connecter a la base de donnees.${NC}"
    echo -e "Verifiez que le service PostgreSQL est demarre et accessible."
    echo -e "  Host: $DB_HOST  Port: $DB_PORT  User: $DB_USER  DB: $DB_NAME"
    exit 1
fi
echo -e "${GREEN}Connexion OK${NC}"

# Execution des seeds dans l'ordre
echo ""
echo -e "${BLUE}Execution des seeds...${NC}"
echo ""

ERRORS=0

for sqlfile in "$SCRIPT_DIR"/[0-9]*.sql; do
    if [ -f "$sqlfile" ]; then
        run_sql "$sqlfile" || ERRORS=$((ERRORS + 1))
    fi
done

echo ""

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}============================================================${NC}"
    echo -e "${GREEN}  Tous les seeds ont ete executes avec succes !             ${NC}"
    echo -e "${GREEN}============================================================${NC}"
    echo ""
    echo -e "${YELLOW}Compte administrateur:${NC}"
    echo -e "  Email:      ${GREEN}koffi.dossou@example.bj${NC}"
    echo -e "  NPI:        ${GREEN}10020030040${NC}"
    echo -e "  Mot de passe: ${GREEN}Dossou@2026${NC}"
    echo -e "  Role:       ${GREEN}Administrateur (toutes permissions)${NC}"
    echo ""
else
    echo -e "${RED}============================================================${NC}"
    echo -e "${RED}  $ERRORS seed(s) en erreur. Verifiez les messages ci-dessus.${NC}"
    echo -e "${RED}============================================================${NC}"
    exit 1
fi
