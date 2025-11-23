# 📱 Bunny Carrot Gun - Android App

## 🎮 What Is This?

Bunny Carrot Gun is a fun, playful hand gesture game similar to Rock-Paper-Scissors. Your React web game has been successfully converted to an Android app ready for Google Play Store deployment!

## ✅ What's Already Done

- ✅ **Capacitor Installed** - Web-to-native bridge configured
- ✅ **Android Project Created** - Native Android app structure at `/app/frontend/android/`
- ✅ **Production Build** - Optimized web assets compiled
- ✅ **Copyright Notices** - Legal protection added
- ✅ **Privacy Policy** - GDPR/COPPA compliant policy created
- ✅ **Terms of Service** - Legal terms document ready
- ✅ **App Configuration** - Package ID: `com.bunnycarrotgun.app`

## 📦 Current Project Structure

```
/app/frontend/
├── android/                    # Android native project (IMPORTANT!)
│   ├── app/
│   │   ├── src/main/
│   │   │   ├── assets/public/  # Your built React app
│   │   │   ├── res/            # Android resources (icons, strings)
│   │   │   └── AndroidManifest.xml
│   │   └── build.gradle        # App build configuration
│   └── gradle/
├── build/                      # Compiled React app
├── public/
│   ├── privacy-policy.html     # ✅ Ready for Play Store
│   ├── terms-of-service.html   # ✅ Ready for Play Store
│   └── index.html              # Updated with copyright
├── src/                        # Your React game code
└── capacitor.config.json       # Capacitor configuration
```

## 🚀 Quick Start Guide

### Prerequisites

Before building the Android app, you need:

1. **Android Studio** - Download from https://developer.android.com/studio
2. **Java JDK 11+** - Usually included with Android Studio
3. **Android SDK** - Installed via Android Studio
4. **5-10 GB Free Space** - For Android Studio and SDK

### Step 1: Install Android Studio

1. Download Android Studio
2. Run installer and follow setup wizard
3. Install Android SDK (API 33 or higher recommended)
4. Accept license agreements

### Step 2: Open Your Android Project

```bash
cd /app/frontend
npx cap open android
```

This opens Android Studio with your project loaded.

### Step 3: Test on Device/Emulator

**Option A: Physical Device**
1. Enable Developer Options on your Android phone
2. Enable USB Debugging
3. Connect via USB
4. Click "Run" (▶️) in Android Studio

**Option B: Emulator**
1. In Android Studio: Tools > Device Manager
2. Create Virtual Device (Pixel 5 recommended)
3. Download system image (Android 13/API 33)
4. Click "Run" (▶️)

### Step 4: Generate Play Store Release

See detailed instructions in `PLAYSTORE_DEPLOYMENT_GUIDE.md`

## 🎨 Customization Checklist

Before submitting to Play Store:

### 1. App Icon (REQUIRED)
Current: Using default Capacitor icon

**To Update:**
1. Create 512x512 px PNG icon
2. In Android Studio: Right-click `res` → New → Image Asset
3. Select "Launcher Icons"
4. Upload your icon
5. Generate all sizes

### 2. Splash Screen (Recommended)
**To Add:**
1. Create 2732x2732 px image
2. Place in `frontend/src/assets/splash.png`
3. Install: `yarn add @capacitor/splash-screen`
4. Configure in `capacitor.config.json`

### 3. App Colors
**Update in** `android/app/src/main/res/values/colors.xml`:
```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#FF8533</color>
    <color name="colorPrimaryDark">#E67326</color>
    <color name="colorAccent">#A855F7</color>
</resources>
```

### 4. App Name
**Update in** `android/app/src/main/res/values/strings.xml`:
```xml
<resources>
    <string name="app_name">Bunny Carrot Gun</string>
    <string name="title_activity_main">Bunny Carrot Gun</string>
</resources>
```

## 📝 Required Legal Documents

### Before Publishing:

1. **Update Privacy Policy** (`public/privacy-policy.html`):
   - Replace `[YOUR-EMAIL@example.com]` with your email
   - Replace `[Your Address]` with your address
   - Host online and add URL to Play Console

2. **Update Terms of Service** (`public/terms-of-service.html`):
   - Replace placeholder email/address
   - Update governing law jurisdiction

3. **Copyright Notice**:
   - Already added to app ✅
   - Format: © 2024 [Your Name/Company]. All Rights Reserved

## 🔐 Security Setup (Critical!)

### Create Signing Key

**One-time setup** (NEVER lose this file!):

```bash
cd /app/frontend
keytool -genkey -v -keystore bunny-carrot-gun.keystore \
  -alias bunny-app \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

**Save these securely:**
- Keystore file: `bunny-carrot-gun.keystore`
- Keystore password
- Key alias: `bunny-app`
- Key password

⚠️ **CRITICAL**: If you lose the keystore, you can NEVER update your app! Back it up to cloud storage.

### Configure Signing

Edit `android/app/build.gradle`, add inside `android {}` block:

```gradle
signingConfigs {
    release {
        storeFile file('../../bunny-carrot-gun.keystore')
        storePassword 'YOUR_KEYSTORE_PASSWORD'
        keyAlias 'bunny-app'
        keyPassword 'YOUR_KEY_PASSWORD'
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled true
        shrinkResources true
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

## 🏗️ Building for Play Store

### Generate App Bundle (Recommended)

```bash
cd /app/frontend/android
./gradlew bundleRelease
```

**Output:** `android/app/build/outputs/bundle/release/app-release.aab`

### Generate APK (Alternative)

```bash
cd /app/frontend/android
./gradlew assembleRelease
```

**Output:** `android/app/build/outputs/apk/release/app-release.apk`

## 📊 Play Store Assets Needed

Create these before submission:

### 1. Screenshots
- **Minimum:** 2 screenshots
- **Recommended:** 4-8 screenshots
- **Size:** 320-3840 px (long side)
- **Take from:** Real device or emulator

### 2. Feature Graphic
- **Size:** 1024 x 500 px
- **Format:** JPG or 24-bit PNG
- **Required:** Yes

### 3. App Icon
- **Size:** 512 x 512 px
- **Format:** 32-bit PNG with alpha
- **Required:** Yes

### 4. Short Description
Max 80 characters:
```
Fun hand gesture game - Bunny eats Carrot, Gun shoots Bunny!
```

### 5. Full Description
Max 4000 characters - highlight features, gameplay, and fun factor!

## 🎯 Google Play Console Setup

### Account Setup
1. Go to https://play.google.com/console
2. Pay $25 one-time fee
3. Complete developer profile
4. Verify identity (may require ID)

### App Listing
1. Create new app
2. Fill in store listing (name, description, screenshots)
3. Set content rating (complete questionnaire)
4. Add privacy policy URL
5. Upload App Bundle (.aab file)
6. Submit for review

**Review Time:** Usually 3-7 days

## 🧪 Testing Checklist

Before submitting:

- [ ] Test on real Android device
- [ ] Test on different screen sizes (phone, tablet)
- [ ] Test on Android 9, 10, 11, 12, 13
- [ ] Verify all game features work
- [ ] Check app icon looks good
- [ ] Test offline functionality
- [ ] Verify no crashes or ANRs
- [ ] Check app size (<50 MB ideal)
- [ ] Test app uninstall/reinstall
- [ ] Verify sounds work (if any)
- [ ] Test with low battery
- [ ] Check network permission usage

## 🐛 Common Issues & Solutions

### Issue: Gradle Build Failed
```bash
cd /app/frontend/android
./gradlew clean
./gradlew build --stacktrace
```

### Issue: Android SDK Not Found
Set environment variables:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Issue: App Won't Install
- Check minimum SDK version in `build.gradle`
- Ensure device has enough space
- Try uninstalling old version first

### Issue: White Screen on Launch
- Run `npx cap sync` to update web assets
- Clear app data and reinstall
- Check browser console in Chrome DevTools

## 📚 Additional Resources

- **Capacitor Docs:** https://capacitorjs.com/docs
- **Android Developer Guide:** https://developer.android.com/guide
- **Play Console Help:** https://support.google.com/googleplay/android-developer
- **App Signing:** https://developer.android.com/studio/publish/app-signing

## 🎓 Learning Path

1. ✅ You've completed: Web → Android conversion
2. Next: Install Android Studio
3. Then: Test on device/emulator
4. After: Create signing key and build release
5. Finally: Submit to Play Store

## 🆘 Need Help?

- **Capacitor Issues:** https://github.com/ionic-team/capacitor/discussions
- **Android Studio:** https://developer.android.com/studio/intro
- **Play Console:** Use in-app support chat

## 🎉 What's Next?

1. **Install Android Studio** (if not done)
2. **Open project:** `npx cap open android`
3. **Test on device** to see your game running natively
4. **Create app icon** (use your game's branding)
5. **Follow deployment guide** in `PLAYSTORE_DEPLOYMENT_GUIDE.md`
6. **Submit to Play Store** and celebrate! 🚀

---

## 📞 Quick Commands Reference

```bash
# Update web assets after code changes
yarn build && npx cap sync

# Open in Android Studio
npx cap open android

# Run on device
npx cap run android

# Build release
cd android && ./gradlew bundleRelease

# View devices
adb devices

# View logs
adb logcat | grep "Capacitor"
```

---

**Good luck with your Play Store launch! 🎮🚀**

Your game is ready - now it's time to share it with the world!
