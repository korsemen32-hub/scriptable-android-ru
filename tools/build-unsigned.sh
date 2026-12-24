#!/usr/bin/env bash
# Build the release payload without a private signing key.
set -euo pipefail
cd "$(dirname "$0")/.."
sdk="${ANDROID_HOME:?Set ANDROID_HOME to your Android SDK}"
export PATH="$sdk/build-tools/36.0.0:$PATH"
platform="$sdk/platforms/android-36/android.jar"
src=app/src/main
mkdir -p build
work=$(mktemp -d build/unsigned.XXXXXXXX)
mkdir -p "$work"/{classes,gen,dex}
sed 's/<manifest /<manifest package="dev.scriptable.android.ru" /;s/${applicationId}/dev.scriptable.android.ru/g' "$src/AndroidManifest.xml" > "$work/AndroidManifest.xml"
aapt2 compile --dir "$src/res" -o "$work/res.zip"
aapt2 link -I "$platform" --manifest "$work/AndroidManifest.xml" --min-sdk-version 26 --target-sdk-version 35 --version-code 5 --version-name 0.2.1-ru3 --java "$work/gen" -A "$src/assets" -o "$work/base.apk" "$work/res.zip"
mapfile -t sources < <(find "$src/java" "$work/gen" -name '*.java')
javac -encoding UTF-8 -source 17 -target 17 -cp "$platform" -d "$work/classes" "${sources[@]}"
jar cf "$work/classes.jar" -C "$work/classes" .
d8 --release --min-api 26 --lib "$platform" --output "$work/dex" "$work/classes.jar"
(cd "$work/dex" && zip -q ../base.apk classes*.dex)
zipalign -f 4 "$work/base.apk" build/Scriptable-RU-unsigned.apk
