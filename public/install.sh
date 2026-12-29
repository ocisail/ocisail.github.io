#!/usr/bin/env sh
# install.sh: One-line installer for prebuilt zero-dependency `ocisail` binary (no Rust or Docker required).
# Usage: curl -fsSL https://ocisail.github.io/install.sh | sh
set -eu

REPO="${OCISAIL_RELEASE_REPO:-ocisail/ocisail}"
VERSION="${OCISAIL_VERSION:-latest}"
INSTALL_DIR="${OCISAIL_INSTALL_DIR:-$HOME/.local/bin}"

OS="$(uname -s)"
ARCH="$(uname -m)"

case "$OS" in
  Darwin) OS_PART="apple-darwin" ;;
  Linux)  OS_PART="unknown-linux-gnu" ;;
  *)
    echo "Unsupported OS: $OS (download Windows .zip from https://github.com/$REPO/releases)" >&2
    exit 1
    ;;
esac

case "$ARCH" in
  x86_64|amd64)  ARCH_PART="x86_64" ;;
  arm64|aarch64) ARCH_PART="aarch64" ;;
  *)
    echo "Unsupported CPU architecture: $ARCH" >&2
    exit 1
    ;;
esac

TARGET="${ARCH_PART}-${OS_PART}"
ARCHIVE="ocisail-${TARGET}.tar.gz"

if [ "$VERSION" = "latest" ]; then
  URL="https://github.com/${REPO}/releases/latest/download/${ARCHIVE}"
else
  URL="https://github.com/${REPO}/releases/download/${VERSION}/${ARCHIVE}"
fi

TMP_DIR="$(mktemp -d)"
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

echo "Downloading ocisail (${TARGET}) from ${URL}..."
curl -fsSL "$URL" -o "${TMP_DIR}/${ARCHIVE}"
tar -xzf "${TMP_DIR}/${ARCHIVE}" -C "$TMP_DIR"

mkdir -p "$INSTALL_DIR"
install -m 755 "${TMP_DIR}/ocisail-${TARGET}/ocisail" "${INSTALL_DIR}/ocisail"

echo "Installed ocisail to ${INSTALL_DIR}/ocisail"
case ":${PATH}:" in
  *":${INSTALL_DIR}:"*) ;;
  *)
    echo "Note: add ${INSTALL_DIR} to your PATH:"
    echo "  export PATH=\"${INSTALL_DIR}:\$PATH\""
    ;;
esac
echo "Ready! Run 'ocisail dispatch --help' (cloud sync without local Docker) or 'ocisail sync --help' (direct sync)."
