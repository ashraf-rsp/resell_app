# Firebase Setup Guide

This guide will walk you through the process of setting up Firebase for your project.

## 1. Create a Firebase Project

1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Click "Add project" or "Create a project".
3.  Follow the on-screen instructions to name your project and enable/disable Google Analytics (recommended to enable).
4.  Once created, click "Continue".

## 2. Add Firebase to your App

Firebase supports various platforms (Web, iOS, Android, Unity, Flutter, C++). Choose the one relevant to your project.

### For Web Applications

1.  In your Firebase project overview, click the "</>" (Web) icon.
2.  Register your app by providing a nickname. Hosting is optional for now.
3.  You will be presented with a Firebase configuration object. Copy this object. It will look something like this:

    ```javascript
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_SENDER_ID",
      appId: "YOUR_APP_ID",
      measurementId: "YOUR_MEASUREMENT_ID"
    };

    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    // Optionally, initialize other Firebase services
    // const analytics = getAnalytics(app);
    ```

4.  In your project, install Firebase SDK:
    ```bash
    npm install firebase
    # OR
    yarn add firebase
    ```

5.  Initialize Firebase in your application (e.g., in `src/firebase.js` or `main.js`):

    ```javascript
    // Import the functions you need from the SDKs you need
    import { initializeApp } from "firebase/app";
    // import { getAnalytics } from "firebase/analytics"; // If using Analytics

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_SENDER_ID",
      appId: "YOUR_APP_ID",
      measurementId: "YOUR_MEASUREMENT_ID" // Only if you enabled Analytics
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    // const analytics = getAnalytics(app); // If using Analytics

    export default app; // Export if you want to use 'app' elsewhere
    ```

## 3. Enable Firebase Services

Now that Firebase is set up, you can enable specific services like Authentication, Firestore, Storage, etc.

### Authentication

1.  In the Firebase Console, navigate to "Authentication" from the left menu.
2.  Click "Get started".
3.  Go to the "Sign-in method" tab.
4.  Enable the authentication providers you want to use (e.g., Email/Password, Google, GitHub). Follow the instructions for each provider.

### Firestore Database

1.  In the Firebase Console, navigate to "Firestore Database" from the left menu.
2.  Click "Create database".
3.  Choose "Start in production mode" (recommended) or "Start in test mode" (easier for initial development but less secure).
4.  Select a Firestore location (this cannot be changed later).
5.  Click "Enable".

    *   **Security Rules:** After creating, review and update your Firestore Security Rules under the "Rules" tab. For development, you might use:
        ```firestore
        rules_version = '2';
        service cloud.firestore {
          match /databases/{database}/documents {
            match /{document=**} {
              allow read, write: if request.auth != null; // Allow only authenticated users
              // Or for public read and write during development (NOT PRODUCTION):
              // allow read, write: if true;
            }
          }
        }
        ```

### Cloud Storage

1.  In the Firebase Console, navigate to "Storage" from the left menu.
2.  Click "Get started".
3.  Review the security rules and click "Next".
4.  Choose a Cloud Storage location (this cannot be changed later).
5.  Click "Done".

    *   **Security Rules:** Similar to Firestore, review and update your Storage Security Rules under the "Rules" tab. For development, you might use:
        ```firestore
        rules_version = '2';
        service firebase.storage {
          match /b/{bucket}/o {
            match /{allPaths=**} {
              allow read, write: if request.auth != null; // Allow only authenticated users
              // Or for public read and write during development (NOT PRODUCTION):
              // allow read, write: if true;
            }
          }
        }
        ```

## 4. Deploy your app (Optional, for Hosting)

If you chose to use Firebase Hosting:

1.  Install the Firebase CLI:
    ```bash
    npm install -g firebase-tools
    ```
2.  Log in to Firebase:
    ```bash
    firebase login
    ```
3.  Initialize your project:
    ```bash
    firebase init
    ```
    *   Select "Hosting: Configure files for Firebase Hosting and (optionally) set up GitHub Action deploys".
    *   Choose your Firebase project.
    *   Specify your public directory (e.g., `build`, `dist`, `public`).
    *   Configure as a single-page app (rewrite all URLs to `/index.html`) if applicable.
    *   Set up automatic builds and deploys with GitHub (optional).
4.  Build your application (if applicable, e.g., `npm run build`).
5.  Deploy to Firebase Hosting:
    ```bash
    firebase deploy --only hosting
    ```

You should now have a basic Firebase setup for your project!


<!-- ======================================================= -->
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA67CPx44fDzfy9xHPuVK6Nu_8p6JShUsw",
  authDomain: "studio-2083750983-3c154.firebaseapp.com",
  projectId: "studio-2083750983-3c154",
  storageBucket: "studio-2083750983-3c154.firebasestorage.app",
  messagingSenderId: "751087215874",
  appId: "1:751087215874:web:803f392df63fd116fd4e1b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
<!-- ======================================================= -->
