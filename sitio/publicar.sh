#!/bin/sh
# Publica sitio/publicar en Netlify (https://negociosmasia.netlify.app). La clave la pone el proxy del entorno.
set -e
cd "$(dirname "$0")" && python3 armar.py >/dev/null
Z=$(mktemp -d)/sitio.zip; (cd publicar && zip -qr "$Z" .)
curl -s -X POST https://api.netlify.com/api/v1/sites/247b0a40-8578-41da-ba84-d992714ef8ed/deploys -H "Authorization: Bearer proxy-injected" -H "Content-Type: application/zip" --data-binary @"$Z" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('state'),d.get('ssl_url'))"
