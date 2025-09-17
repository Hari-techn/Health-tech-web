# How to Get Your Google Client ID

## What You Have vs What You Need

**What you have:** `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` (This is your **Client Secret**)

**What you need:** Your **Client ID** (looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`)

## Step 1: Get Your Client ID

### Method 1: From Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to **APIs & Services** > **Credentials**
4. Click on your **OAuth 2.0 Client ID**
5. You'll see:
   - **Client ID**: `123456789-abcdefghijklmnop.apps.googleusercontent.com` ← **This is what we need**
   - **Client Secret**: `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` ← **This is what you have**

### Method 2: From the Credentials Page
1. In the Credentials page, you'll see a list of your OAuth clients
2. Click on the one that shows your Client Secret
3. The Client ID will be displayed at the top

## Step 2: Update the Code

Once you have your Client ID, I'll update the code with the correct one.

## Step 3: Common Issues to Check

### Issue 1: Wrong Project
- Make sure you're in the correct Google Cloud project
- The Client ID should match the project you're working with

### Issue 2: Domain Not Authorized
- Under **Authorized JavaScript origins**, add:
  - `http://localhost:8000`
  - `http://127.0.0.1:8000`
  - `http://localhost:3000`
  - `http://127.0.0.1:3000`

### Issue 3: OAuth Consent Screen
- Go to **APIs & Services** > **OAuth consent screen**
- Make sure it's configured for "External" users
- Add your email as a test user

## Step 4: Test the Setup

1. Get your Client ID from Google Cloud Console
2. Tell me what it is
3. I'll update the code with the correct Client ID
4. Test the login

## Security Note

**Never use Client Secret in client-side code!**
- Client Secret is for server-side authentication only
- Client ID is safe to use in client-side code
- Keep your Client Secret secure and private

## What to Do Next

1. **Go to Google Cloud Console**
2. **Find your Client ID** (not the Client Secret)
3. **Copy the Client ID** (it should end with `.apps.googleusercontent.com`)
4. **Tell me what it is** so I can update the code
5. **Test the login**

The Client ID should look something like:
`941490931919-l2cusk1it1g2upkkseq80ilvqqbmt35b.apps.googleusercontent.com`

But yours might be different. Please get the correct one from Google Cloud Console!
