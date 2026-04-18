# Walkthrough - SafeAlert

SafeAlert is a comprehensive safety system that combines real-time tracking, AI situational awareness, and emergency response features.

## Project Structure
- **Frontend**: Built with React and Vite for high performance.
- **Styling**: Tailwind CSS with custom emergency-themed tokens.
- **AI**: Groq SDK for instant situational analysis using Llama 3 70B.
- **Database/Auth**: Firebase suite for real-time data and secure login.

## Key Features

### 1. Emergency SOS
The core of the app is the **SOS Button**. It features a pulsing animation that grows in intensity when active. The button triggers:
- GPS capture
- 30-second audio recording to Firebase Storage
- Firestore alert record creation
- AI analysis request to Groq

### 2. Situational AI
The **AI Analysis Card** displays results from Groq. It provides a threat assessment and suggested actions. The UI uses a "glass-morphism" effect with a blue bot icon to feel high-tech and reassuring.

### 3. Real-Time Maps
The **Live Map** uses the Google Maps JavaScript API. It features a custom dark mode theme to match the app's premium aesthetic and shows the user's current location with a red pulsing marker.

### 4. Discreet Safety
- **Triple-Tap Trigger**: Users can tap anywhere on the screen three times to trigger an alert without looking at the phone.
- **Fake Call**: A distraction tool that simulates an incoming call with a realistic caller UI and decline/accept buttons.

### 5. Multilingual Support
The **Language Switcher** allows users to change the UI language instantly. The app supports English, Hindi, Gujarati, Tamil, and Bengali, leveraging the Google Cloud Translation API.

## How to Test
1. **Login**: Use the "Continue with Google" button (simulated for demo).
2. **Trigger SOS**: Press the large red button. Watch the AI analysis card populate.
3. **Check History**: Go to the History page to see past alerts retrieved from Firestore.
4. **Try Fake Call**: Accessible via Settings or the dashboard to test the simulation.
