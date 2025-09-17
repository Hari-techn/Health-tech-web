const canvas=document.getElementById('scene');
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
const geometry=new THREE.SphereGeometry(1,32,32);
const material=new THREE.MeshBasicMaterial({color:0x00ffff,wireframe:true});
const organ=new THREE.Mesh(geometry,material);
scene.add(organ);
camera.position.z=5;
function animate(){requestAnimationFrame(animate);organ.rotation.x+=0.01;organ.rotation.y+=0.01;renderer.render(scene,camera);}animate();
window.addEventListener('resize',()=>{camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);});

// Cursor parallax (lightweight, rAF-throttled)
(function(){
  const root=document.documentElement;
  let targetX=0,targetY=0,curX=0,curY=0;
  let tilX=0,tilY=0,tilCurX=0,tilCurY=0;
  const lerp=(a,b,t)=>a+(b-a)*t;
  function onMove(e){
    const x=(e.clientX/window.innerWidth)*2-1; // -1..1
    const y=(e.clientY/window.innerHeight)*2-1;
    targetX=x; targetY=y;
    tilX=x; tilY=y;
  }
  window.addEventListener('pointermove',onMove,{passive:true});
  function tick(){
    curX=lerp(curX,targetX,0.06);
    curY=lerp(curY,targetY,0.06);
    tilCurX=lerp(tilCurX,tilX,0.08);
    tilCurY=lerp(tilCurY,tilY,0.08);
    root.style.setProperty('--mx', String(curX));
    root.style.setProperty('--my', String(curY));
    root.style.setProperty('--tiltX', String(tilCurX));
    root.style.setProperty('--tiltY', String(tilCurY));
    requestAnimationFrame(tick);
  }
  tick();
})();

// Offline auth store (username/password)
function getUsers(){ try{ return JSON.parse(localStorage.getItem('rha_users')||'[]'); }catch(e){ return []; } }
function setUsers(arr){ localStorage.setItem('rha_users', JSON.stringify(arr)); }
(function ensureDefault(){ const users=getUsers(); if(!users.length){ setUsers([{username:'admin', password:'admin@123'}]); } })();

function showError(msg){ const el=document.getElementById('login-error'); el.textContent=msg||''; }

document.getElementById('login-form').addEventListener('submit',(e)=>{
  e.preventDefault();
  const u=document.getElementById('login-username').value.trim();
  const p=document.getElementById('login-password').value.trim();
  const users=getUsers();
  const found=users.find(x=>x.username===u && x.password===p);
  if(found){ sessionStorage.setItem('rha_user', u); window.location.href='medtech-home.html'; }
  else { showError('Invalid username or password'); }
});

// Google OAuth Configuration
const GOOGLE_CLIENT_ID = '941490931919-4d74d3n7qdrcok6lpnadfqakru3f4qll.apps.googleusercontent.com'; // Your Google Client ID

// Initialize Google Sign-In
function initializeGoogleSignIn() {
  console.log('Initializing Google Sign-In with Client ID:', GOOGLE_CLIENT_ID);
  
  if (typeof google !== 'undefined' && google.accounts) {
    try {
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleSignIn,
        auto_select: false,
        cancel_on_tap_outside: true
      });
      console.log('Google Sign-In initialized successfully');
    } catch (error) {
      console.error('Error initializing Google Sign-In:', error);
      showError('Failed to initialize Google Sign-In. Please check your configuration.');
    }
  } else {
    console.error('Google API not loaded');
    showError('Google Sign-In API not available. Please check your internet connection.');
  }
}

// Handle Google Sign-In response
function handleGoogleSignIn(response) {
  try {
    // Decode the JWT token to get user information
    const payload = JSON.parse(atob(response.credential.split('.')[1]));
    
    // Extract user information
    const userInfo = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
      verified_email: payload.email_verified
    };
    
    // Store user session
    sessionStorage.setItem('rha_user', userInfo.email);
    sessionStorage.setItem('rha_user_info', JSON.stringify(userInfo));
    sessionStorage.setItem('rha_login_method', 'google');
    
    // Redirect to MedTech home page
    window.location.href = 'medtech-home.html';
    
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    showError('Google Sign-In failed. Please try again.');
  }
}

// Google Sign-In button handler
function setupGoogleSignIn() {
  const googleBtn = document.getElementById('login-google');
  const fallbackBtn = document.querySelector('.g_id_signin');
  
  if (googleBtn) {
    console.log('Setting up Google Sign-In button');
    googleBtn.addEventListener('click', () => {
      console.log('Google Sign-In button clicked');
      
      if (typeof google !== 'undefined' && google.accounts) {
        try {
          console.log('Prompting Google Sign-In...');
          google.accounts.id.prompt();
        } catch (error) {
          console.error('Error prompting Google Sign-In:', error);
          // Show fallback button if main method fails
          if (fallbackBtn) {
            fallbackBtn.style.display = 'block';
            googleBtn.style.display = 'none';
          }
          showError('Failed to open Google Sign-In. Please try the button below.');
        }
      } else {
        console.error('Google API not available');
        // Show fallback button if API not available
        if (fallbackBtn) {
          fallbackBtn.style.display = 'block';
          googleBtn.style.display = 'none';
        }
        showError('Google Sign-In is not available. Please try the button below.');
      }
    });
  } else {
    console.error('Google Sign-In button not found');
  }
}

// Initialize Google Sign-In when the page loads
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing Google Sign-In...');
  
  // Wait for Google API to load
  const checkGoogleAPI = setInterval(() => {
    if (typeof google !== 'undefined' && google.accounts) {
      clearInterval(checkGoogleAPI);
      console.log('Google API loaded successfully');
      initializeGoogleSignIn();
      setupGoogleSignIn();
    }
  }, 100);
  
  // Fallback after 5 seconds
  setTimeout(() => {
    clearInterval(checkGoogleAPI);
    if (typeof google === 'undefined' || !google.accounts) {
      console.warn('Google Sign-In API failed to load after 5 seconds');
      showError('Google Sign-In is not available. Please check your internet connection and try refreshing the page.');
    }
  }, 5000);
  
  // Additional check for older Google API
  setTimeout(() => {
    if (typeof gapi !== 'undefined') {
      console.log('Legacy Google API detected');
      // You can add fallback logic here if needed
    }
  }, 2000);
});

// Placeholder handlers for other alt logins
;['login-microsoft','login-hospital'].forEach(id=>{
  const el=document.getElementById(id); if(!el) return; el.addEventListener('click',()=>{ alert('This login method will be configured with your identity provider.'); });
});

// Forgot password / Create account placeholders
const forgot=document.getElementById('forgot-link');
if(forgot){ forgot.addEventListener('click',(e)=>{ e.preventDefault(); alert('Offline mode: password reset is not available. Ask admin to set a new password.'); }); }
const create=document.getElementById('create-account');
if(create){ create.addEventListener('click',(e)=>{ e.preventDefault(); const u=prompt('Choose username/email'); if(!u) return; const p=prompt('Choose a password (min 6 chars)'); if(!p || p.length<6){ alert('Password too short'); return; } const users=getUsers(); if(users.some(x=>x.username===u)){ alert('User exists'); return; } users.push({username:u,password:p}); setUsers(users); alert('Account created. You can login now.'); }); }
