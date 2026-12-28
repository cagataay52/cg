#!/usr/bin/env bash
# skoragi.web.app kurulumu. Google Cloud Shell'de bir kez çalıştırılır:
#   bash <(curl -fsSL https://raw.githubusercontent.com/cagataay52/cg/main/kurulum/firebase.sh)
# Yaptıkları: Hosting sitesini açar; yalnız bu deponun main dalına, yalnız siteyi yayınlama izni verir.
# Şifre ya da anahtar üretmez. Baştan çalıştırmak zararsızdır.
set -euo pipefail
SITE="${1:-skoragi}"; DEPO="cagataay52/cg"; DEPO_ID="984960652"; HESAP="site-yayin"; HAVUZ="github"
dur() { printf '\n!! %s\n' "$*" >&2; exit 1; }
adim() { printf '\n> %s\n' "$*"; }
dene() { local i; for i in 1 2 3 4 5 6; do "$@" >/dev/null 2>/tmp/kurulum-hata && return 0; sleep 5; done; cat /tmp/kurulum-hata >&2; dur "Bu adım olmadı. Bu ekranın görüntüsünü gönder."; }

mapfile -t PROJELER < <(gcloud projects list --filter='lifecycleState=ACTIVE' --format='value(projectId)')
case ${#PROJELER[@]} in
  0) dur "Proje bulunamadı. Önce https://console.firebase.google.com adresinde bir proje oluştur." ;;
  1) P="${PROJELER[0]}" ;;
  *) echo "Hangi proje? Numarasını yazıp Enter'a bas:"; select P in "${PROJELER[@]}"; do [ -n "$P" ] && break; done </dev/tty ;;
esac
N=$(gcloud projects describe "$P" --format='value(projectNumber)')
echo "Proje: $P"

adim "Gerekli Google hizmetleri açılıyor (bir dakika sürebilir)"
dene gcloud services enable firebase.googleapis.com firebasehosting.googleapis.com iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com serviceusage.googleapis.com cloudresourcemanager.googleapis.com --project "$P"

adim "$SITE.web.app adresi alınıyor"
api() { curl -sS -H "Authorization: Bearer $(gcloud auth print-access-token)" -H "x-goog-user-project: $P" -H 'Content-Type: application/json' "$@"; }
U="https://firebasehosting.googleapis.com/v1beta1/projects/$P/sites"
if ! api "$U/$SITE" | grep -q '"defaultUrl"'; then
  Y=$(api -X POST -d '{}' "$U?siteId=$SITE")
  grep -q '"defaultUrl"' <<<"$Y" || { echo "$Y" >&2; dur "$SITE.web.app alınamadı. Ad dolu olabilir ya da bu proje Firebase projesi değildir. Bu ekranın görüntüsünü gönder."; }
fi

adim "Yayınlama izni hazırlanıyor"
E="$HESAP@$P.iam.gserviceaccount.com"
gcloud iam service-accounts describe "$E" --project "$P" >/dev/null 2>&1 || dene gcloud iam service-accounts create "$HESAP" --display-name "Site yayını (GitHub)" --project "$P"
for R in firebasehosting.admin serviceusage.serviceUsageConsumer serviceusage.apiKeysViewer; do
  dene gcloud projects add-iam-policy-binding "$P" --member "serviceAccount:$E" --role "roles/$R" --condition=None --quiet
done
gcloud iam workload-identity-pools describe "$HAVUZ" --location global --project "$P" >/dev/null 2>&1 || dene gcloud iam workload-identity-pools create "$HAVUZ" --location global --display-name GitHub --project "$P"
gcloud iam workload-identity-pools providers describe "$HAVUZ" --workload-identity-pool "$HAVUZ" --location global --project "$P" >/dev/null 2>&1 || dene gcloud iam workload-identity-pools providers create-oidc "$HAVUZ" \
  --workload-identity-pool "$HAVUZ" --location global --project "$P" --issuer-uri https://token.actions.githubusercontent.com \
  --attribute-mapping 'google.subject=assertion.sub,attribute.repository_id=assertion.repository_id' \
  --attribute-condition "assertion.repository_id=='$DEPO_ID' && assertion.repository=='$DEPO' && assertion.ref=='refs/heads/main'"
dene gcloud iam service-accounts add-iam-policy-binding "$E" --project "$P" --role roles/iam.workloadIdentityUser \
  --member "principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/$HAVUZ/attribute.repository_id/$DEPO_ID"

printf '\n============================================\nBitti. Şu satırı kopyalayıp Claude'"'"'a gönder:\n\nFIREBASE %s %s %s\n============================================\n' "$P" "$N" "$SITE"
