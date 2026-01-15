# Firebase Setup Guidance

This document provides guidance on enabling Google Sign-in and setting up Firebase Security Rules to match your application's functions and user roles (admin, reseller, user).

---

## 1. Enabling Google Sign-in Provider in Firebase Console

You've already integrated the client-side code for Google Sign-in in `src/app/login/page.tsx`. To make it functional, you must enable Google as an authentication provider in your Firebase project settings.

**Steps:**

1.  Go to the [Firebase Console](https://console.firebase.google.com/) and select your project.
2.  In the left-hand navigation, under the "Build" section, click on **"Authentication"**.
3.  Navigate to the **"Sign-in method"** tab.
4.  Find **"Google"** in the list of sign-in providers and click the pencil icon to edit.
5.  Toggle the **"Enable"** switch to turn on Google Sign-in.
6.  (Optional) You can choose a project support email and a public-facing project name if prompted.
7.  Click **"Save"**.

Google Sign-in should now be active for your project.

---

## 2. Firebase Security Rules Guidance

Firestore Security Rules are crucial for securing your data and enforcing access control based on user authentication and roles.

### General Principles for Writing Rules

*   **Who**: Identify who is making the request (e.g., `request.auth.uid` for authenticated users, `request.auth.token.role` for custom claims).
*   **What**: Determine what data they are trying to access (e.g., `match /collection/{documentId}`).
*   **When**: Define conditions for access (e.g., `if request.time < timestamp.date('2024-01-01')`).
*   **How**: Specify the operation (read, write, create, update, delete).

### Using User Roles (Custom Claims) in Rules

We've set up your application to assign custom claims (`admin`, `reseller`, `user`) to users. You can access these claims within your security rules using `request.auth.token.role`.

**Example:** To check if a user is an admin:

```firestore
// ... other rules
match /adminData/{document} {
  allow read, write: if request.auth != null && request.auth.token.role == 'admin';
}
```

### Example Rules for the `sales` Collection

We've already implemented frontend logic for the `sales` collection where users manage their own sales records. Here are the security rules to enforce that:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // --- Rules for 'sales' collection ---
    match /sales/{saleId} {
      // Allow authenticated users to read and create their own sales records
      // A user can create a document if:
      // 1. They are authenticated (`request.auth != null`)
      // 2. The 'userId' field in the new document (`request.resource.data.userId`)
      //    matches their own authenticated UID (`request.auth.uid`).
      allow read, create: if request.auth != null && request.auth.uid == request.resource.data.userId;

      // Allow authenticated users to update or delete their own sales records
      // A user can update/delete a document if:
      // 1. They are authenticated (`request.auth != null`)
      // 2. The 'userId' field in the *existing* document (`resource.data.userId`)
      //    matches their own authenticated UID (`request.auth.uid`).
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }

    // --- Placeholder Rules for other Collections (e.g., 'users' profiles) ---
    // If you have a 'users' collection storing user profiles, you might want rules like:
    match /users/{userId} {
      // Allow authenticated users to read and write their own user profile
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // --- Role-Based Access Control Example ---
    // If you have data only admins can access, e.g., an 'adminSettings' collection:
    match /adminSettings/{documentId} {
      allow read, write: if request.auth != null && request.auth.token.role == 'admin';
    }

    // If you have a collection where resellers can only read but admins can write:
    match /resellerProducts/{productId} {
      allow read: if request.auth != null && (request.auth.token.role == 'admin' || request.auth.token.role == 'reseller');
      allow write: if request.auth != null && request.auth.token.role == 'admin';
    }


    // --- Default Deny Rule ---
    // This catch-all rule explicitly denies read and write access to any document
    // not covered by a more specific `match` rule above. This ensures security by default.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

**Deployment of Security Rules:**

1.  Go to your [Firebase Console](https://console.firebase.google.com/) and select your project.
2.  In the left-hand navigation, under the "Build" section, click on **"Firestore Database"**.
3.  Click on the **"Rules"** tab.
4.  Replace the current rules with the full set of rules provided above (including the general and specific examples, adapted to your needs).
5.  Click the **"Publish"** button.

### Testing Your Rules

Firebase provides a "Rules Playground" within the "Rules" tab of your Firestore Database. You can use this to simulate requests and verify that your rules behave as expected. Test various scenarios:
*   Unauthenticated read/write.
*   Authenticated user reading/writing their own data.
*   Authenticated user trying to read/write another user's data.
*   Admin user trying to access admin-only data.

---

## 3. Summary of Current Setup

To recap, your project's Firebase backend integration now includes:

*   **Secure Firebase Configuration**: API keys are managed via environment variables (`.env.local`).
*   **Firebase Admin SDK**: Configured for server-side operations (e.g., in `/api/set-role`).
*   **Functional Login/Signup**: Users can authenticate using email/password or Google (once enabled in console).
*   **Logout Functionality**: Available in the app header.
*   **Role-Based Access Control (Foundations)**:
    *   `useAuth` hook retrieves user roles (custom claims).
    *   `src/app/api/set-role/route.ts` (secured for admins) allows setting user roles.
    *   Client-side routing (`src/app/(app)/layout.tsx`) protects authenticated routes.
    *   Admin pages (`src/app/(app)/admin/users/page.tsx`) are protected, and the sidebar (`src/components/layout/sidebar.tsx`) conditionally displays admin links.
*   **Firestore Data Interaction**:
    *   `src/app/(app)/sales-records/_components/sales-records-client.tsx` now fetches, displays, and allows adding user-specific sales records to Firestore. This directly demonstrates a functional connection to your Firebase database.

This setup provides a robust foundation for your web application with Firebase. Let me know if you have any further questions or specific functionality you'd like to implement!
