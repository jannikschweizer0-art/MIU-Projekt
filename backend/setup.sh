#!/bin/sh
# Laedt PocketBase fuer macOS / Linux herunter.
# Ausfuehren im Ordner backend:  sh setup.sh
set -e
VERSION="0.40.6"
case "$(uname -s)" in
  Darwin) OS=darwin ;;
  *) OS=linux ;;
esac
case "$(uname -m)" in
  arm64|aarch64) ARCH=arm64 ;;
  *) ARCH=amd64 ;;
esac
ZIP="pocketbase_${VERSION}_${OS}_${ARCH}.zip"

cd "$(dirname "$0")"
echo "Lade $ZIP ..."
curl -L -o "$ZIP" "https://github.com/pocketbase/pocketbase/releases/download/v${VERSION}/${ZIP}"
unzip -o "$ZIP" pocketbase
rm "$ZIP"
chmod +x pocketbase
echo "Fertig. Starten mit:  ./pocketbase serve"
