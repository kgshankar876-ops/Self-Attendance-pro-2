# Self-Attendance Pro
वर्कर्स की दैनिक उपस्थिति, वेतन और मासिक रिपोर्ट मैनेज करने के लिए एक simple और fast Progressive Web App।

## Android APK

इस repository में यही app Android APK के रूप में build करने के लिए Capacitor project शामिल है। Android में Gmail login native Google sign-in से होता है; पुराने APK का WebView popup login काम नहीं करेगा।

- **पहली बार Firebase setup:** Firebase Console में `self-attendance-sync` project खोलें और `com.kgshankar.attendancepro` package name से Android app जोड़ें। Google sign-in provider enable करें।
- GitHub Actions में build चलाने से पहले एक स्थायी debug signing key बनाएँ:

  ```bash
  keytool -genkeypair -v -keystore attendance-debug.keystore \
    -storepass android -alias androiddebugkey -keypass android \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US"
  keytool -list -v -keystore attendance-debug.keystore \
    -storepass android -alias androiddebugkey
  ```

- `keytool` के output में दिखने वाला **SHA1** Firebase Console में Android app के SHA certificate fingerprints में जोड़ें। उसके बाद नया `google-services.json` download करें।
- Repository की **Settings → Secrets and variables → Actions** में दो secrets जोड़ें: `FIREBASE_GOOGLE_SERVICES_JSON` में पूरी JSON फ़ाइल का content और `ANDROID_DEBUG_KEYSTORE_BASE64` में `base64 -w0 attendance-debug.keystore` का output। Signing key सुरक्षित रखें और उसे repository में commit न करें।
- अब **Build Android APK** workflow हर `main` push पर और manually run करने पर debug APK बनाता है।
- APK डाउनलोड करने के लिए repository के **Actions** में सफल workflow run खोलें और `self-attendance-pro-debug-apk` artifact डाउनलोड करें।
- Locally build करने के लिए Node.js 22+, Java 21 और Android SDK आवश्यक हैं। `google-services.json` को `android/app/` में और वही signing key `~/.android/debug.keystore` पर रखें:

  ```bash
  npm ci
  npm run android:sync
  cd android
  ./gradlew assembleDebug
  ```

- APK `android/app/build/outputs/apk/debug/app-debug.apk` पर मिलेगा। यह debug-signed APK है; Play Store distribution के लिए release signing अलग से configure करनी होगी।

App के web assets `scripts/build-web.mjs` से `www/` में copy होते हैं। मूल web app files repository root में रखी जाती हैं।

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_App-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white)](https://kgshankar876-ops.github.io/Self-Attendance-pro/)
[![Owner](https://img.shields.io/badge/Owner-kgshankar876--ops-181717?style=for-the-badge&logo=github)](https://github.com/kgshankar876-ops)
[![Date](https://img.shields.io/badge/Date-18_Dec_2026-0a66c2?style=for-the-badge&logo=calendar&logoColor=white)](#)
[![All Workers Report](https://img.shields.io/badge/All_Workers_Report-Available-7952b3?style=for-the-badge&logo=googleanalytics&logoColor=white)](#all-workers-report)
[![PDF](https://img.shields.io/badge/PDF-Print_Export-d93025?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](#pdf-report)
[![Features](https://img.shields.io/badge/Features-View_All-f59e0b?style=for-the-badge&logo=rocket&logoColor=white)](#features)
[![App Interface](https://img.shields.io/badge/App_Interface-View_Screenshots-0969da?style=for-the-badge&logo=googlechrome&logoColor=white)](#screenshots)

## Live Demo

👉 **[App अभी खोलें](https://kgshankar876-ops.github.io/Self-Attendance-pro/)**

## App Interface

![Self-Attendance Pro App Interface](./screenshot/app-interface.png)

Attendance card की मुख्य स्क्रीन में वर्कर स्विच, तारीख, P/Half/A status, OT hours, advance, salary calculation और signature fields दिखाई देते हैं।

## All Workers Report

![All Workers Monthly Salary Report](./screenshot/all-workers-report.png)

**All Workers Report** में सभी वर्कर्स की monthly salary sheet दिखाई जाती है। इसमें worker name, rate, present, half-day, absent, effective days, overtime, gross salary, advance और net salary शामिल हैं।

## PDF Report

![PDF और Print Report](./screenshot/all-workers-report.png)

- Individual attendance card को **Print / PDF** में export करें।
- Monthly all-workers salary sheet को भी **PDF** बटन से print/export करें।
- PDF print layout में signatures और totals साफ दिखाई देते हैं।

## Features

- 👷 Multiple workers add, edit और delete
- 🔄 Worker और month switch
- 📅 1 से 31 तारीख का daily attendance card
- ✅ Present, Half Day और Absent status
- ⏱️ Overtime hours और salary calculation
- 💰 Advance/उपादेयता और net salary calculation
- 📊 सभी वर्कर्स की monthly salary report
- 🖨️ Individual और all-workers report का PDF/Print export
- 💬 WhatsApp पर summary share
- 💾 JSON backup और restore
- ☁️ Gmail login और Google Drive auto backup
- 📱 Mobile-friendly PWA interface
- 🗓️ 3 महीने तक local data retention
- ✍️ Prepared और authorized signature fields

## Screenshots

| App Interface | All Workers Report |
|---|---|
| ![App Interface](./screenshot/app-interface.png) | ![All Workers Report](./screenshot/all-workers-report.png) |

### Additional Screenshot Folder

Owner के लिए screenshots को repository के [`screenshot`](./screenshot/) folder में रखें।

अन्य दिखाने वाली screenshots के लिए सुझाए गए नाम:

- `screenshot/app-interface.png`
- `screenshot/all-workers-report.png`
- `screenshot/pdf-report.png`
- `screenshot/features.png`

## Technology

- HTML
- CSS
- JavaScript
- Progressive Web App (PWA)
- Firebase
- Google Drive sync

## Owner

- **GitHub:** [kgshankar876-ops](https://github.com/kgshankar876-ops)
- **Live App:** [kgshankar876-ops.github.io/Self-Attendance-pro](https://kgshankar876-ops.github.io/Self-Attendance-pro/)

---

<p align="center">Made for easy worker attendance and salary management.</p>
<span class="badge badge--solid">नया</span>
<span class="badge badge--outline">Draft</span>
<span class="badge badge--soft">PRO</span>
<span class="badge badge--success">सक्रिय</span>
<span class="badge badge--warning">लंबित</span>
<span class="badge badge--danger">रद्द</span>
<span class="badge badge--info">जानकारी</span>
<span class="badge badge--gradient">विशेष</span>
