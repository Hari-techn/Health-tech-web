# Google OAuth Fix - Step by Step

## The Most Common Issues & Solutions

### Issue 1: Domain Not Authorized
**Problem**: Your domain is not in the authorized JavaScript origins
**Solution**: Add your domain to Google Cloud Console

### Issue 2: OAuth Consent Screen Not Configured
**Problem**: The consent screen is not set up properly
**Solution**: Configure the OAuth consent screen

### Issue 3: APIs Not Enabled
**Problem**: Required Google APIs are not enabled
**Solution**: Enable the necessary APIs

## Step-by-Step Fix

### Step 1: Test Current Setup
1. Open `test-google-login.html` in your browser
2. Check what errors appear in the test
3. This will tell us exactly what's wrong

### Step 2: Fix Google Cloud Console

#### A. Go to Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project (or create one if needed)

#### B. Configure OAuth Consent Screen
1. Go to **APIs & Services** > **OAuth consent screen**
2. Choose **External** user type
3. Fill in required fields:
   - **App name**: `Rural Health Assistant`
   - **User support email**: Your email
   - **Developer contact**: Your email
4. Click **Save and Continue**
5. On **Scopes** page, add these scopes:
   - `../auth/userinfo.email`
   - `../auth/userinfo.profile`
   - `openid`
6. Click **Save and Continue**
7. On **Test users** page, add your email address
8. Click **Save and Continue**

#### C. Configure Credentials
1. Go to **APIs & Services** > **Credentials**
2. Click on your OAuth 2.0 Client ID
3. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000`
   - `http://localhost:8000`
   - `http://127.0.0.1:5500` (if using Live Server)
   - `https://yourdomain.com` (if you have a domain)
4. Under **Authorized redirect URIs**, add:
   - `http://localhost:3000/login.html`
   - `http://localhost:8000/login.html`
   - `http://127.0.0.1:5500/login.html`
   - `https://yourdomain.com/login.html`
5. Click **Save**

#### D. Enable Required APIs
1. Go to **APIs & Services** > **Library**
2. Search for and enable these APIs:
   - **Google+ API** (or **Google Identity API**)
   - **Google Sign-In API**

### Step 3: Test the Fix
1. Open `test-google-login.html` in your browser
2. Check if all tests pass
3. Try the Google Sign-In button

### Step 4: Test Original Login
1. Open `login.html` in your browser
2. Open browser console (F12)
3. Look for success messages
4. Try the "Continue with Google" button

## Quick Debug Commands

Open browser console and run these commands:

```javascript
// Check if Google API is loaded
console.log('Google:', typeof google);
console.log('Google accounts:', typeof google?.accounts);

// Check your Client ID
console.log('Client ID:', '941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com');

// Test manual initialization
if (typeof google !== 'undefined' && google.accounts) {
  google.accounts.id.initialize({
    client_id: '941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com',
    callback: function(response) {
      console.log('Success:', response);
    }
  });
  google.accounts.id.prompt();
}
```

## Common Error Messages & Solutions

### "Error 400: redirect_uri_mismatch"
**Solution**: Add your domain to Authorized redirect URIs in Google Cloud Console

### "Error 403: access_denied"
**Solution**: Check OAuth consent screen configuration and add test users

### "Error 400: invalid_client"
**Solution**: Check that your Client ID is correct and the project is active

### "popup_blocked"
**Solution**: Allow popups for your domain in browser settings

## Alternative: Use a Different Approach

If the above doesn't work, we can try a different Google Sign-In method:

```html
<!-- Alternative Google Sign-In -->
<div id="g_id_onload"
     data-client_id="941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com"
     data-callback="handleGoogleSignIn">
</div>
<div class="g_id_signin" data-type="standard"></div>
```

## Test Files Created

1. **`test-google-login.html`** - Comprehensive test page
2. **`google-oauth-fix.md`** - This fix guide

## Next Steps

1. **Run the test file first** to see what's failing
2. **Follow the Google Cloud Console steps** exactly
3. **Test again** after making changes
4. **Let me know what errors you see** in the test file

The test file will show you exactly what's wrong and guide you through the fix!
