# SafeAlert 🛡️
### Real-Time Emergency Response & Tracking System for Women's Safety

SafeAlert is a premium, production-ready web application designed for hackathons, focusing on code quality, security, and meaningful integration of Google Services and AI.

---

## 🚀 Features

- **Big SOS Button**: One-tap emergency trigger with pulsing visual feedback.
- **Discreet Trigger**: Triple-tap anywhere on the screen to trigger an alert silently.
- **Situational AI Intelligence**: Powered by **Groq (Llama 3 70B)**, providing real-time threat assessment and suggested actions.
- **Live Location Tracking**: Real-time GPS tracking integrated with **Google Maps**.
- **Multilingual Support**: Dynamic translation into 5 languages via **Google Cloud Translation API**.
- **Fake Call**: Schedule a distraction call to escape uncomfortable situations.
- **Evidence Recording**: Automatic 30s audio recording stored securely in **Firebase Storage**.
- **Emergency Contacts**: Automatic notifications via **Firebase Cloud Messaging**.

---

## 🏗️ Architecture

```text
[Frontend: React/Vite] <---> [Groq API: Situation Analysis]
        |
        +---> [Google Maps SDK: Real-time Tracking]
        |
        +---> [Google Cloud Translation: i18n]
        |
        +---> [Firebase Auth: Google Sign-In]
        |
        +---> [Firestore: Alert History & Metadata]
        |
        +---> [Firebase Storage: Audio Evidence]
        |
        +---> [Firebase Hosting: Deploy Target]
```

---

## 🛠️ Setup Instructions

### 1. Clone & Install
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file with the following keys:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

VITE_GROQ_API_KEY=...
VITE_GOOGLE_MAPS_API_KEY=...
VITE_GOOGLE_TRANSLATE_API_KEY=...
```

### 3. Firebase Configuration
1. Enable **Firestore**, **Authentication (Google)**, and **Storage** in the Firebase Console.
2. Add your `firebaseConfig` to `src/services/firebase.js`.
3. Deploy Firestore rules (see below).

### 4. Run Locally
```bash
npm run dev
```

### 5. Deployment
```bash
npm run deploy
```

---

## 🧠 Groq AI Integration
When an SOS is triggered, the system captures:
- Current Latitude/Longitude
- Local Timestamp
- Battery Percentage (Context for emergency)
- Recent Accelerometer status (Simulated)

This data is sent to the **Groq Llama 3 70B** model, which returns a JSON response containing a threat level, a suggested message for contacts, and a recommended immediate action (e.g., "Move towards the nearest Metro station").

---

## 🌍 Google Services Usage
- **Google Maps API**: Visualizes the user's location and tracks movement.
- **Google Translation API**: Detects browser language and translates the entire UI and AI messages dynamically.
- **Firebase Auth**: Secure, one-tap login using Google accounts.
- **Firebase Firestore**: Scalable NoSQL database for alert history.
- **Firebase Storage**: Secure bucket for storing high-quality audio evidence.

---

## 🔒 Security
- **Firestore Rules**: Users can only access their own history and data.
- **Sanitization**: All user inputs are sanitized before being written to the database.
- **Environment Safety**: All API keys are stored in environment variables and excluded from version control.

---

## 📐 Assumptions
1. Browser supports **Geolocation API** and **MediaRecorder API**.
2. User has a stable internet connection for real-time tracking.
3. Google Services and Groq API keys are valid and have sufficient quota.
