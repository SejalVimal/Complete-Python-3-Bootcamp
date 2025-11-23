# 📱 Bunny Carrot Gun - Play Store Deployment Guide

## ✅ What's Been Set Up

Your React web game has been converted to an Android app using Capacitor. The Android project is ready at `/app/frontend/android/`

## 🎯 Current Status

- ✅ Capacitor installed and configured
- ✅ Android platform added
- ✅ App ID: `com.bunnycarrotgun.app`
- ✅ App Name: `Bunny Carrot Gun`
- ✅ Production build created

## 🚀 Next Steps to Deploy to Play Store

### Step 1: Install Android Studio (Required)

You need Android Studio to build the APK/AAB file:

1. Download Android Studio: https://developer.android.com/studio
2. Install Android Studio and Android SDK
3. Open Android Studio
4. Open existing project: `/app/frontend/android/`

### Step 2: Configure App Details

**Update App Icon:**
1. In Android Studio, right-click `res` folder
2. Select `New > Image Asset`
3. Upload your app icon (512x512 px recommended)
4. Generate all icon sizes

**Update App Information:**
Edit `/app/frontend/android/app/build.gradle`:
- Set `versionCode` (increment for each update)
- Set `versionName` (visible version like "1.0.0")

### Step 3: Add Copyright & Legal Information

Create these files in `/app/frontend/public/`:
- `privacy-policy.html` - Your privacy policy
- `terms-of-service.html` - Terms of service

Update `/app/frontend/public/index.html` to add copyright notice:
```html
<meta name="copyright" content="© 2024 Your Name. All Rights Reserved">
```

### Step 4: Generate Signed APK/AAB

**Create Keystore (One-time setup):**
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

⚠️ **CRITICAL**: Save this keystore file and password securely! You'll need it for all future updates.

**Sign the App:**
1. In Android Studio: `Build > Generate Signed Bundle/APK`
2. Select `Android App Bundle` (AAB) for Play Store
3. Choose your keystore file
4. Enter passwords
5. Select `release` build type
6. Wait for build to complete

Output: `/app/frontend/android/app/release/app-release.aab`

### Step 5: Create Google Play Console Account

1. Go to: https://play.google.com/console
2. Pay $25 one-time registration fee
3. Complete developer profile
4. Verify identity

### Step 6: Create App Listing

In Play Console, create new app:

**Store Listing:**
- App name: Bunny Carrot Gun
- Short description: (50 chars) "Fun hand gesture game - Bunny, Carrot, Gun showdown!"
- Full description: (up to 4000 chars) Describe your game
- Category: Games > Casual
- Add screenshots (at least 2, recommend 4-8)
- Feature graphic (1024x500 px)
- App icon (512x512 px)

**Content Rating:**
- Complete questionnaire
- Your game is likely "Everyone" or "PEGI 3"

**Privacy Policy:**
- Required! Host your privacy policy online
- Add URL to Play Console

**App Content:**
- Declare ads (if any)
- Target audience
- COVID-19 contact tracing (No)
- Data safety section

### Step 7: Upload APK/AAB

1. Go to `Production > Create new release`
2. Upload your `.aab` file
3. Add release notes
4. Review and rollout

### Step 8: Submit for Review

- Complete all required sections (marked with red !)
- Submit app for review
- Review typically takes 3-7 days

## 📋 Pre-Submission Checklist

- [ ] App icon added (512x512 px)
- [ ] Screenshots taken (minimum 2, max 8)
- [ ] Feature graphic created (1024x500 px)
- [ ] Privacy policy created and hosted
- [ ] Terms of service created
- [ ] Copyright notice added to app
- [ ] App signed with release keystore
- [ ] Tested on real Android device
- [ ] Content rating completed
- [ ] Data safety form filled
- [ ] All Play Console sections completed

## 🔐 Security & Copyright

**Keystore Security:**
- Store keystore file securely (cloud backup recommended)
- Never commit keystore to version control
- If lost, you can't update your app!

**Copyright Protection:**
- Add © notice in app and store listing
- Consider trademarking "Bunny Carrot Gun"
- Register copyright with US Copyright Office: https://www.copyright.gov/

## 🎨 Required Assets for Play Store

Create these assets before submission:

1. **App Icon**: 512x512 px, PNG, no transparency
2. **Feature Graphic**: 1024x500 px, JPG or PNG
3. **Screenshots**: 
   - Phone: Min 2 (320-3840 px on long side)
   - Tablet: Optional but recommended
   - Take from Android emulator or real device
4. **Promotional Video**: Optional, YouTube URL

## 🛠️ Testing Your APK Locally

Before submitting, test your APK:

```bash
# Install on connected Android device
cd /app/frontend
npx cap run android
```

Or:
1. Build APK in Android Studio
2. Transfer APK to Android device
3. Enable "Install from Unknown Sources"
4. Install and test

## 📞 Support Resources

- **Capacitor Docs**: https://capacitorjs.com/docs
- **Play Console Help**: https://support.google.com/googleplay/android-developer
- **Android Studio Guide**: https://developer.android.com/studio/intro

## ⚠️ Common Issues

**Build Errors:**
- Update Android SDK to latest version
- Sync Gradle files in Android Studio
- Clean and rebuild project

**App Rejected:**
- Most common: Missing privacy policy
- Ensure all content ratings completed
- Follow Google Play Policies

## 🎉 After Approval

Once approved (3-7 days):
- App will be live on Play Store
- Share the link: `https://play.google.com/store/apps/details?id=com.bunnycarrotgun.app`
- Monitor reviews and ratings
- Update regularly with new features

## 💡 Pro Tips

1. **Soft Launch**: Release in select countries first
2. **Beta Testing**: Use Google Play's internal testing track
3. **ASO (App Store Optimization)**: Research keywords for better discovery
4. **Updates**: Plan to update at least once per month
5. **Engagement**: Respond to user reviews

## 📈 Next Steps After Launch

1. Monitor Google Play Console analytics
2. Track downloads and user retention
3. Gather user feedback
4. Plan feature updates
5. Consider iOS version (App Store requires different process)

---

**Need Help?**
- Android Studio issues: Check Android Developer documentation
- Play Store questions: Contact Google Play Console support
- Capacitor issues: Check Capacitor GitHub discussions

**Good Luck! 🚀**
