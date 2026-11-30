#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
build_dir=$(mktemp -d "${TMPDIR:-/tmp}/tarot-native.XXXXXX")
trap 'rm -rf "$build_dir"' EXIT HUP INT TERM
sdk=$(xcrun --sdk macosx --show-sdk-path)

for arch in arm64 x86_64; do
  xcrun swiftc -target "$arch-apple-macos12.0" -sdk "$sdk" \
    -module-cache-path "$build_dir/modules" overlay/main.swift -o "$build_dir/$arch"
done

xcrun lipo -create "$build_dir/arm64" "$build_dir/x86_64" -output overlay/tarot-overlay-macos
chmod 755 overlay/tarot-overlay-macos
codesign --force --sign - overlay/tarot-overlay-macos
codesign --verify overlay/tarot-overlay-macos
