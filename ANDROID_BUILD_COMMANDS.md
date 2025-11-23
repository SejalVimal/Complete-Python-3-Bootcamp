# 🔧 Quick Reference: Android Build Commands

## Essential Commands for Building Your Android App

### 1. Update Web Assets
After making changes to your React app:
```bash
cd /app/frontend
yarn build
npx cap sync
```

### 2. Open in Android Studio
```bash
cd /app/frontend
npx cap open android
```

### 3. Run on Device/Emulator
```bash
cd /app/frontend
npx cap run android
```

### 4. Build Debug APK (for testing)
```bash
cd /app/frontend/android
./gradlew assembleDebug
```
Output: `android/app/build/outputs/apk/debug/app-debug.apk`

### 5. Build Release APK (for Play Store)
```bash
cd /app/frontend/android
./gradlew assembleRelease
```
Output: `android/app/build/outputs/apk/release/app-release.apk`

### 6. Build App Bundle (Recommended for Play Store)
```bash
cd /app/frontend/android
./gradlew bundleRelease
```
Output: `android/app/build/outputs/bundle/release/app-release.aab`

### 7. Clean Build
If you encounter build issues:
```bash
cd /app/frontend/android
./gradlew clean
./gradlew build
```

### 8. Check Connected Devices
```bash
adb devices
```

### 9. Install APK on Device
```bash
adb install /path/to/app-debug.apk
```

### 10. View Logs
```bash
adb logcat | grep "Capacitor"
```

## 🔐 Signing Configuration

### Create Keystore (One-time)
```bash
keytool -genkey -v -keystore bunny-carrot-gun.keystore \
  -alias bunny-app \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

### Configure Signing in `android/app/build.gradle`
Add this inside `android` block:
```gradle
signingConfigs {
    release {
        storeFile file('path/to/bunny-carrot-gun.keystore')
        storePassword 'your_keystore_password'
        keyAlias 'bunny-app'
        keyPassword 'your_key_password'
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled true
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

## 📱 Version Management

Update version in `android/app/build.gradle`:
```gradle
android {
    defaultConfig {
        versionCode 1      // Increment for each release
        versionName "1.0"  // User-visible version
    }
}
```

## 🐛 Troubleshooting

### Gradle Build Failed
```bash
cd /app/frontend/android
chmod +x ./gradlew
./gradlew clean
./gradlew build --stacktrace
```

### Android SDK Not Found
Set environment variable:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Clear Cache
```bash
cd /app/frontend/android
./gradlew cleanBuildCache
rm -rf .gradle
rm -rf app/build
```

## 📦 What You Need

- [ ] Android Studio installed
- [ ] Android SDK (API 33 or higher recommended)
- [ ] Java Development Kit (JDK 11 or higher)
- [ ] Gradle (included with Android Studio)
- [ ] Physical device or emulator for testing

## 🎯 Pre-Submission Checklist

- [ ] Test on multiple Android versions
- [ ] Test on different screen sizes
- [ ] Check all game features work
- [ ] Verify app icon displays correctly
- [ ] Test with poor network conditions
- [ ] Check battery usage
- [ ] Verify app size is reasonable (<50MB ideal)
- [ ] Test app reinstall (data persistence)
- [ ] Screenshots taken from real device

## 💡 Pro Tips

1. **Always test release builds** - Debug builds behave differently
2. **Keep keystore safe** - Store in secure location with backups
3. **Version control** - Never commit keystore to git
4. **Test on real devices** - Emulators don't catch everything
5. **Monitor app size** - Larger apps have lower download rates

---

**Need Android Studio?**
Download: https://developer.android.com/studio

**Capacitor Documentation:**
https://capacitorjs.com/docs/android
