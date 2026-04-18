# Implementation Plan - SafeAlert

SafeAlert is a premium real-time emergency response system designed for women's safety. It integrates Google Services (Maps, Translation, Firebase) with Groq AI for situational analysis.

## User Review Required

> [!IMPORTANT]
> **API Keys Required**: The user must provide the following keys in `.env.local`:
> - `VITE_FIREBASE_API_KEY`
> - `VITE_GROQ_API_KEY`
> - `VITE_GOOGLE_MAPS_API_KEY`
> - `VITE_GOOGLE_TRANSLATE_API_KEY`

> [!WARNING]
> **Firebase Setup**: The user needs to enable Firestore, Auth (Google), Storage, and Cloud Messaging in the Firebase Console.

## Proposed Changes

### Project Scaffolding
- Initialize Vite + React.
- Install dependencies: `firebase`, `groq-sdk`, `framer-motion`, `lucide-react`, `react-router-dom`, `tailwindcss`, `axios`.

### 1. Core Services & Auth
- `src/services/firebase.js`: Initialize Firebase Apps.
- `src/services/groqService.js`: Integration with llama3-70b.
- `src/services/translationService.js`: Google Translation API wrapper.

### 2. Emergency Trigger & Recording
- `SOSButton.jsx`: Large red button with pulse effect.
- `useGeolocation.js`: Custom hook for continuous tracking.
- Audio recording logic using `MediaRecorder`.

### 3. AI Situational Analysis
- `useGroq.js`: Hook to send context to Groq and get threat assessment.
- `AIAnalysisCard.jsx`: Premium UI card for AI suggestions.

### 4. Real-time Maps & Location
- `LiveMap.jsx`: Google Maps integration showing user location and nearby safe zones (Police/Hospitals).

### 5. Multilingual Support
- `LanguageSwitcher.jsx`: Dropdown for language selection.
- `useTranslation.js`: Hook to handle dynamic UI translation.

### 6. Fake Call Feature
- `FakeCall.jsx`: Modal that simulates an incoming call with audio.

### 7. History & Contacts
- `AlertHistory.jsx`: Timeline view of past alerts.
- `ContactList.jsx`: Management for trusted contacts.

## Verification Plan

### Automated Tests
- Unit tests for Groq service responses.
- Validation for Firestore security rules (simulated).

### Manual Verification
- Trigger SOS and verify Firestore data entry.
- Verify audio upload to Firebase Storage.
- Verify AI suggestion card appearance.
- Test translation switcher with different languages.
