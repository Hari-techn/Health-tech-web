# Google OAuth Setup Guide

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API (or Google Identity API)

## Step 2: Configure OAuth Consent Screen

1. In Google Cloud Console, go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in the required information:
   - App name: "Rural Health Assistant"
   - User support email: your email
   - Developer contact information: your email
4. Add scopes:
   - `../auth/userinfo.email`
   - `../auth/userinfo.profile`
   - `openid`

## Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Add authorized JavaScript origins:
   - `http://localhost:3000` (for local development)
   - `https://yourdomain.com` (for production)
5. Add authorized redirect URIs:
   - `http://localhost:3000/login.html` (for local development)
   - `https://yourdomain.com/login.html` (for production)

## Step 4: Update Configuration

1. Copy your Client ID from Google Cloud Console
2. Replace `YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com` in `login.js` with your actual Client ID

## Step 5: Test the Integration

1. Open `login.html` in your browser
2. Click "Continue with Google"
3. Complete the Google sign-in flow
4. You should be redirected to the main application with your Google profile displayed

## Security Notes

- Never commit your actual Client ID to public repositories
- Use environment variables for production deployments
- Consider implementing server-side token validation for production use
- The current implementation is for demo purposes and should be enhanced for production

## Production Considerations

- Implement proper error handling
- Add token refresh logic
- Validate tokens on the server side
- Implement proper session management
- Add CSRF protection
- Consider implementing proper user database integration
