#!/usr/bin/env bash
# Despliega el perfil público en Cloud Run desde el código fuente (Cloud Build construye el Dockerfile).
# Uso: PROJECT_ID=mi-proyecto ./deploy/deploy.sh
set -euo pipefail

PROJECT_ID="${PROJECT_ID:?Define PROJECT_ID}"
REGION="${REGION:-northamerica-south1}"   # Querétaro, la región más cercana a CDMX
SERVICE="${SERVICE:-rolando-profile}"
# Etiquetas FinOps obligatorias (Nova Code)
LABELS="app=rolando-profile,environment=production,business-unit=marketing,owner=rolando,managed-by=bootstrap-script"

cd "$(dirname "$0")/.."

gcloud run deploy "$SERVICE" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --source=. \
  --allow-unauthenticated \
  --port=8080 \
  --cpu=1 --memory=256Mi \
  --concurrency=250 \
  --min-instances=0 --max-instances=3 \
  --cpu-boost \
  --update-labels="$LABELS"

gcloud run services describe "$SERVICE" --project="$PROJECT_ID" --region="$REGION" --format='value(status.url)'
