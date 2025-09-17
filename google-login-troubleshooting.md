# Google Login Troubleshooting Guide

## Issues Fixed

### 1. **Client ID Typo Fixed**
- **Problem**: Extra 'h' at the end of Client ID
- **Fixed**: `941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com`

### 2. **Added Comprehensive Debugging**
- Console logs for each step
- Error handling with user feedback
- API loading detection

## Testing Steps

### Step 1: Open Browser Console
1. Open `login.html` in your browser
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Look for these messages:
   - "DOM loaded, initializing Google Sign-In..."
   - "Google API loaded successfully"
   - "Google Sign-In initialized successfully"

### Step 2: Check for Errors
Look for any red error messages in console:
- "Google API not loaded"
- "Error initializing Google Sign-In"
- "Google Sign-In button not found"

### Step 3: Test Google Sign-In
1. Click "Continue with Google" button
2. Check console for:
   - "Google Sign-In button clicked"
   - "Prompting Google Sign-In..."

## Common Issues & Solutions

### Issue 1: "Google API not loaded"
**Causes:**
- No internet connection
- Ad blockers blocking Google scripts
- Firewall blocking Google domains

**Solutions:**
- Check internet connection
- Disable ad blockers temporarily
- Check firewall settings
- Try different browser

### Issue 2: "Error initializing Google Sign-In"
**Causes:**
- Invalid Client ID
- Wrong domain configuration
- OAuth consent screen not configured

**Solutions:**
- Verify Client ID is correct
- Check Google Cloud Console settings
- Ensure domain is added to authorized origins

### Issue 3: Google Sign-In popup doesn't appear
**Causes:**
- Popup blocked by browser
- JavaScript errors
- CORS issues

**Solutions:**
- Allow popups for your domain
- Check browser console for errors
- Try incognito/private mode

## Google Cloud Console Configuration

### 1. OAuth Consent Screen
- Go to Google Cloud Console
- APIs & Services > OAuth consent screen
- Make sure it's configured for "External" users
- Add your domain to authorized domains

### 2. Credentials
- Go to APIs & Services > Credentials
- Click on your OAuth 2.0 Client ID
- Under "Authorized JavaScript origins", add:
  - `http://localhost:3000` (for local testing)
  - `https://yourdomain.com` (for production)
- Under "Authorized redirect URIs", add:
  - `http://localhost:3000/login.html`
  - `https://yourdomain.com/login.html`

### 3. Required APIs
Make sure these APIs are enabled:
- Google+ API (or Google Identity API)
- Google Sign-In API

## Testing Checklist

- [ ] Client ID is correct (no typos)
- [ ] Google Cloud Console is properly configured
- [ ] Domain is added to authorized origins
- [ ] OAuth consent screen is set up
- [ ] Internet connection is working
- [ ] No ad blockers are interfering
- [ ] Browser allows popups
- [ ] Console shows no errors
- [ ] Google API loads successfully

## Debug Commands

Open browser console and run these commands to debug:

```javascript
// Check if Google API is loaded
console.log('Google API:', typeof google);
console.log('Google accounts:', typeof google?.accounts);

// Check Client ID
console.log('Client ID:', '941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com');

// Check if button exists
console.log('Google button:', document.getElementById('login-google'));

// Test manual initialization
if (typeof google !== 'undefined' && google.accounts) {
  google.accounts.id.initialize({
    client_id: '941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com',
    callback: function(response) {
      console.log('Manual test successful:', response);
    }
  });
}
```

## Next Steps

1. **Test the login page** with the fixes applied
2. **Check browser console** for any error messages
3. **Verify Google Cloud Console** configuration
4. **Try different browsers** if issues persist
5. **Check network tab** in DevTools for failed requests

If issues persist, share the console error messages for further assistance.
