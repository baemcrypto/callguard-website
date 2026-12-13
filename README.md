# CallGuard MY website
Static responsive Malay-language website for GitHub Pages. Based on the section layout of SUJUD, with CallGuard Forest Glass visual identity. The mock phone uses fictional contacts. The supplied QR is copied from the Android source without modification; it contains the developer's recipient name and will be public when deployed.

## Publish
Create a new **public**, empty repository `callguard-website` on GitHub under `baemcrypto`. Do not change the private Android source repo. In Termux:

```
cd ~
unzip -o ~/storage/downloads/CallGuard-Website.zip
cd ~/callguard-website
git init -b main
git config user.name "BaemHM"
git config user.email "baemcrypto@users.noreply.github.com"
git add .
git commit -m "Publish CallGuard MY website"
git remote add origin https://github.com/baemcrypto/callguard-website.git
git push -u origin main
```

GitHub repository Settings > Pages > Deploy from a branch > main / (root) > Save. URL once published: https://baemcrypto.github.io/callguard-website/

## APK download
No APK is included, as the 3.0 signed build has not been provided or verified. Download the signed APK from your own Actions artifacts, extract it and copy it to this folder as `CallGuard-MY.apk`. Then commit and push. The site checks whether this file is present and activates the direct download. If missing, it offers the developer's email instead. Keep the source repo private, and never include keystore/secrets. If APK exceeds GitHub's file size limit, publish it via a suitable public release and modify the download URL in site.js.

## Before launch
Review the privacy page, contact address, donation QR and beta notices. Verify the recipient in a bank app, and test the signed APK on a device. Inbound SMS is still unresolved and is not marketed as reliable. Update the version in index.html and privacy.html for future releases.
