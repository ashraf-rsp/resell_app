# Comprehensive Firestore Security Rules

These rules provide a secure foundation for your application, incorporating user-specific data access, role-based controls for admin and reseller users, and a default-deny policy.

**Instructions:**
1.  Go to your [Firebase Console](https://console.firebase.google.com/) and select your project.
2.  In the left-hand navigation, under the "Build" section, click on **"Firestore Database"**.
3.  Click on the **"Rules"** tab.
4.  **Replace all existing content** in the rules editor with the rules provided below.
5.  Click the **"Publish"** button.

---

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // --- Core Authentication Check ---
    // Function to check if a user is authenticated.
    function isAuthenticated() {
      return request.auth != null;
    }

    // --- Role-Based Access Control Functions ---
    // Function to check if the authenticated user has a specific role.
    function hasRole(role) {
      return isAuthenticated() && request.auth.token.role == role;
    }

    // --- Rules for 'sales' collection ---
    // Allows authenticated users to only read, create, update, or delete their own sales records.
    match /sales/{saleId} {
      // Allow read/create if authenticated AND the new document's userId matches the user's UID.
      allow read, create: if isAuthenticated() && request.auth.uid == request.resource.data.userId;

      // Allow update/delete if authenticated AND the existing document's userId matches the user's UID.
      allow update, delete: if isAuthenticated() && request.auth.uid == resource.data.userId;
    }

    // --- Rules for 'users' collection (User Profiles) ---
    // Assuming you have a 'users' collection where each document ID is the user's UID.
    // Allows authenticated users to read and write their own user profile data.
    match /users/{userId} {
      allow read, write: if isAuthenticated() && request.auth.uid == userId;
    }

    // --- Role-Specific Collection Examples ---
    // Example: A collection accessible only by 'admin' users.
    // Replace 'adminSettings' with your actual admin-only collection name.
    match /adminSettings/{documentId} {
      allow read, write: if hasRole('admin');
    }

    // Example: A collection where 'resellers' can read, but only 'admins' can write.
    // Replace 'resellerProducts' with your actual reseller-specific collection name.
    match /resellerProducts/{productId} {
      allow read: if hasRole('admin') || hasRole('reseller');
      allow write: if hasRole('admin');
    }

    // --- Admin API Endpoint for Setting Roles (Important Context) ---
    // Note: The /api/set-role endpoint (which uses the Firebase Admin SDK)
    // is a server-side function. Firestore rules do NOT directly apply to it.
    // Its security is managed by verifying the admin's ID token within the API route itself.
    // This section is for contextual understanding, not a rule to be added here.

    // --- Default Deny Rule (CRITICAL for security) ---
    // This catch-all rule explicitly denies all read and write access to any document
    // not covered by a more specific `match` rule above.
    // This ensures that any new collections or documents are secure by default until
    // you explicitly define rules for them.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

### Key Considerations:

*   **Testing**: After publishing, always use the Firebase Rules Playground in the console to test various scenarios (e.g., unauthenticated access, user accessing their own data, user accessing another's data, admin accessing restricted data).
*   **Adaptation**: This is a template. You **must** adapt the `match` paths (e.g., `/users/{userId}`, `/adminSettings/{documentId}`, `/resellerProducts/{productId}`) to precisely match the collection and document structure of *your* application's data.
*   **Security by Default**: The `match /{document=**} { allow read, write: if false; }` rule is paramount. It ensures that if you create new collections in the future, they are automatically secured until you explicitly define rules for them.
