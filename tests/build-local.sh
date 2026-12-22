#!/bin/bash
# Builds a signed APK without Gradle, from Ubuntu's packaged Android tools.
set -e; cd "$(dirname "$0")/.."; unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS
J=/usr/lib/android-sdk/platforms/android-23/android.jar; J8=/usr/lib/jvm/java-8-openjdk-amd64/bin; O=/tmp/dhbuild; K=/home/claude/private/doodlehorn; V=${1:-1}
rm -rf $O; mkdir -p $O/cls
$J8/javac -nowarn -source 1.7 -target 1.7 -bootclasspath $J -d $O/cls app/src/main/java/com/theboyjones/doodlehorn/*.java 2>&1 | grep -v warning || true
dalvik-exchange --dex --min-sdk-version=26 --output=$O/classes.dex $O/cls
mkdir $O/assets; cp -r app/src/main/assets/. $O/assets
sed 's/<manifest /<manifest package="com.theboyjones.doodlehorn" /' app/src/main/AndroidManifest.xml > $O/AndroidManifest.xml
aapt package -f -M $O/AndroidManifest.xml -S app/src/main/res -A $O/assets -I $J --min-sdk-version 26 --target-sdk-version 36 --version-code $V --version-name 3.0 -F $O/u.apk
(cd $O && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 $O/u.apk $O/a.apk
P=$(cut -d= -f2 $K/keystore.properties); apksigner sign --ks $K/release.jks --ks-pass pass:$P --min-sdk-version 26 --out Doodlehorn.apk $O/a.apk; rm -f Doodlehorn.apk.idsig
apksigner verify --min-sdk-version 26 -v Doodlehorn.apk | head -5; zipalign -c -p 4 Doodlehorn.apk && echo aligned; ls -la Doodlehorn.apk
