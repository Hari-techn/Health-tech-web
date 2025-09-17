# MedTech Data Storage Guide

## 📊 Data Storage Overview

The MedTech application stores data in multiple locations for different purposes. This guide explains where data is stored and how you can view, manage, and understand it.

## 🗄️ Storage Locations

### **1. Browser localStorage (Persistent Storage)**

**Purpose**: Data that persists across browser sessions and survives browser restarts.

**Key Data Stored**:
- `rha_cases` - Patient diagnosis cases (up to 100 cases)
- `rha_theme` - UI theme preference (light/dark)
- `rha_lang` - Language preference
- `rha_patient_info` - Patient information (only for logged-in users)
- `rha_learn_symptoms` - Learned symptoms from user input
- `rha_learn_drugs` - Learned drugs from user input
- `rha_learn_history` - Learned medical history terms
- `rha_learn_allergies` - Learned allergy terms
- `medtech_lang` - MedTech home page language preference

**Location**: Browser's localStorage
**Persistence**: Survives browser restarts, computer restarts
**Access**: Available across all tabs of the same domain

### **2. Browser sessionStorage (Temporary Storage)**

**Purpose**: Data that exists only for the current browser session.

**Key Data Stored**:
- `rha_user` - Logged-in user email/identifier
- `rha_user_info` - Complete user information (name, picture, etc.)
- `rha_login_method` - Login method used (google, regular)

**Location**: Browser's sessionStorage
**Persistence**: Cleared when browser closes
**Access**: Available only in current tab

### **3. External Data Files**

**Purpose**: Static data files loaded by the application.

**Files**:
- `mentalhealth.csv` - Mental health conditions database
- `mental-health-data.js` - Mental health data processor
- `chatbot-knowledge-base.js` - Chatbot knowledge base
- `diagnostic-guide.js` - Diagnostic guides for diseases

**Location**: Server filesystem
**Persistence**: Files on server
**Access**: Loaded via HTTP requests

## 🔍 How to View Stored Data

### **Method 1: Data Viewer Tool (Recommended)**

1. **Open Data Viewer**: Navigate to `data-viewer.html`
2. **View All Data**: See localStorage, sessionStorage, and external files
3. **Export Data**: Download all data as JSON file
4. **Manage Data**: Clear specific or all data

### **Method 2: Browser Developer Tools**

1. **Open Developer Tools**: Press F12 or right-click → Inspect
2. **Go to Application Tab**: (Chrome) or Storage Tab (Firefox)
3. **View Storage**:
   - **Local Storage**: Application → Storage → Local Storage
   - **Session Storage**: Application → Storage → Session Storage

### **Method 3: Browser Console**

```javascript
// View all localStorage data
console.log('LocalStorage:', localStorage);

// View all sessionStorage data
console.log('SessionStorage:', sessionStorage);

// View specific data
console.log('Cases:', JSON.parse(localStorage.getItem('rha_cases')));
console.log('User:', sessionStorage.getItem('rha_user'));
```

## 📋 Data Structure Examples

### **Patient Cases (`rha_cases`)**
```json
[
  {
    "id": "case_1234567890",
    "timestamp": "2024-01-15T10:30:00.000Z",
    "patient": {
      "age": "35",
      "sex": "female",
      "weight": "65",
      "pregnant": "no",
      "history": "diabetes",
      "allergies": "penicillin"
    },
    "symptoms": ["fever", "headache", "cough"],
    "vitals": {
      "temperature": "38.5",
      "bp": "120/80",
      "pulse": "85",
      "spo2": "98"
    },
    "results": {
      "diagnosis": ["viral infection", "common cold"],
      "confidence": [0.75, 0.65],
      "treatments": ["rest", "hydration", "paracetamol"]
    }
  }
]
```

### **User Information (`rha_user_info`)**
```json
{
  "id": "google_user_123",
  "email": "user@example.com",
  "name": "John Doe",
  "picture": "https://lh3.googleusercontent.com/...",
  "verified_email": true
}
```

### **Learned Data (`rha_learn_symptoms`)**
```json
["fever", "headache", "cough", "nausea", "fatigue"]
```

## 🛠️ Data Management Operations

### **Viewing Data**
- **Data Viewer Tool**: Complete interface for viewing all data
- **Browser DevTools**: Native browser storage inspection
- **Console Commands**: Quick data access via JavaScript

### **Exporting Data**
- **Data Viewer**: Export all data as JSON file
- **Manual Export**: Copy data from browser DevTools
- **Backup**: Regular exports for data preservation

### **Clearing Data**
- **Clear All**: Remove all localStorage and sessionStorage
- **Clear Session**: Remove only sessionStorage (login data)
- **Clear Specific**: Remove individual data items

### **Data Recovery**
- **Backup Files**: Restore from exported JSON files
- **Browser Sync**: Some browsers sync localStorage across devices
- **Manual Restore**: Re-enter data manually

## 🔒 Data Security & Privacy

### **Data Protection**
- **Local Storage**: Data stays on user's device
- **No Server Storage**: Patient data not sent to servers
- **Session Isolation**: Data isolated to user's browser
- **Clear on Logout**: Session data cleared on logout

### **Privacy Considerations**
- **Patient Data**: Stored locally, not transmitted
- **User Information**: Minimal data stored (email, name, picture)
- **No Tracking**: No analytics or tracking data stored
- **User Control**: Users can clear all data anytime

## 📊 Data Usage Statistics

### **Storage Limits**
- **localStorage**: Typically 5-10MB per domain
- **sessionStorage**: Typically 5-10MB per domain
- **Current Usage**: Usually <1MB for typical usage

### **Data Growth**
- **Cases**: Limited to 100 most recent cases
- **Learned Terms**: Grows with user input
- **Settings**: Minimal storage for preferences

## 🚨 Troubleshooting

### **Common Issues**

**Data Not Saving**:
- Check if user is logged in (required for patient data)
- Verify browser supports localStorage
- Check if storage quota is exceeded

**Data Missing**:
- Check if data was cleared manually
- Verify correct browser/device
- Check if private/incognito mode was used

**Login Issues**:
- Clear sessionStorage and re-login
- Check if Google login is properly configured
- Verify browser cookies are enabled

### **Recovery Steps**

1. **Check Data Viewer**: Use `data-viewer.html` to inspect current data
2. **Export Current Data**: Save current data before troubleshooting
3. **Clear and Reset**: Clear problematic data and restart
4. **Re-login**: Clear session data and log in again
5. **Restore from Backup**: Import previously exported data

## 📱 Cross-Device Data

### **Data Synchronization**
- **localStorage**: Not synced across devices
- **sessionStorage**: Not synced across devices
- **User Accounts**: Google login provides cross-device access
- **Manual Sync**: Export/import data manually

### **Best Practices**
- **Regular Backups**: Export data regularly
- **Account Login**: Use Google login for cross-device access
- **Data Export**: Export before clearing browser data
- **Multiple Devices**: Use same Google account on all devices

## 🔧 Technical Details

### **Storage APIs Used**
- **localStorage**: Persistent key-value storage
- **sessionStorage**: Session-based key-value storage
- **JSON.stringify/parse**: Data serialization
- **Blob API**: Data export functionality

### **Data Validation**
- **JSON Parsing**: All stored data validated as JSON
- **Error Handling**: Graceful handling of corrupted data
- **Default Values**: Fallback values for missing data
- **Type Checking**: Data type validation before storage

## 📈 Future Enhancements

### **Planned Features**
- **Cloud Sync**: Optional cloud storage for data backup
- **Data Analytics**: Usage statistics and insights
- **Advanced Export**: Multiple export formats
- **Data Migration**: Easy data transfer between devices
- **Backup Scheduling**: Automatic data backups

The MedTech data storage system is designed to be secure, private, and user-controlled while providing comprehensive data management capabilities.
