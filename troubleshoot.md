# Troubleshooting Guide

This document outlines common issues encountered during Firebase integration and their solutions.

---

## 1. Hardcoded Firebase Configuration

*   **Problem**: Firebase API keys and configuration details were directly embedded in `src/lib/firebase.ts`, posing a security risk.
*   **Solution**:
    1.  Moved sensitive `firebaseConfig` values to environment variables (`.env.local` file).
    2.  Modified `src/lib/firebase.ts` to read these values from `process.env`.
    3.  Ensured `.env.local` is listed in `.gitignore` to prevent accidental commitment to version control.

---

## 2. Firebase Admin SDK Setup

*   **Problem**: Need to perform server-side Firebase operations (e.g., setting custom user claims).
*   **Solution**:
    1.  Installed `firebase-admin` package.
    2.  Created `src/lib/firebase-admin.ts` to initialize the Firebase Admin SDK.
    3.  Configured the Admin SDK to use service account credentials, stored securely as environment variables (`FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`).

---

## 3. Shared State in Login/Signup Forms

*   **Problem**: The `email` and `password` state variables in `src/app/login/page.tsx` were shared between the login and signup forms, leading to inconsistent input.
*   **Solution**: Implemented separate state variables (`loginEmail`, `loginPassword`, `signupEmail`, `signupPassword`) for each form to ensure independent input handling.

---

## 4. Unauthorized OAuth Domain for `signInWithPopup`

*   **Problem**: Error message: `The current domain is not authorized for OAuth operations. This will prevent signInWithPopup, signInWithRedirect...`. This prevented Google Sign-in and similar methods from working.
*   **Solution**:
    1.  Navigated to Firebase Console -> Authentication -> Settings -> Authorized domains.
    2.  Added the development domain (`3000-firebase-studio-1768135852899.cluster-edb2jv34dnhjisxuq5m7l37ccy.cloudworkstations.dev`) to the list of authorized domains.

---

## 5. Firebase Sign-up (or Login) 400 Error

*   **Problem**: `Failed to load resource: the server responded with a status of 400 ()` when attempting email/password sign-up (or login).
*   **Solution**:
    1.  Navigated to Firebase Console -> Authentication -> Sign-in method.
    2.  Ensured that **"Email/Password"** provider is enabled.

---

## 6. Firestore Security Rules (Backend Data Access Control)

*   **Problem**: Lack of proper backend rules to control who can read/write data in Firestore, leading to potential data exposure or unauthorized modifications.
*   **Solution**:
    1.  Provided guidance on creating Firestore Security Rules in the Firebase Console.
    2.  Proposed specific rules for the `sales` collection to allow authenticated users to only read/write their *own* records (`request.auth.uid == request.resource.data.userId`).
    3.  Emphasized the use of `request.auth.token.role` for implementing role-based access control (e.g., for 'admin' or 'reseller' specific data).
    4.  Advised on using the Firebase Rules Playground for testing.

---

This document should help you understand and resolve common Firebase-related issues within your project.
