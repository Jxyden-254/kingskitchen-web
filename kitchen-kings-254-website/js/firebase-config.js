/* =====================================================================
   FIREBASE CONFIG — Kitchen King's 254
   =====================================================================
   This site works out of the box using your browser's local storage
   (great for testing on your own computer). To make visitor counts,
   bookings, inquiries and gallery photos visible to EVERY visitor and
   to you as admin from any device, connect a free Firebase project:

   1. Go to https://console.firebase.google.com and create a project
      (it's free).
   2. In the project, click the "</>" (Web) icon to register a web app.
   3. Copy the config object Firebase gives you and paste the values
      below, replacing the placeholders.
   4. In the Firebase Console go to "Firestore Database" and click
      "Create database" (start in test mode, or use these rules):

        rules_version = '2';
        service cloud.firestore {
          match /databases/{database}/documents {
            match /{document=**} {
              allow read: if true;
              allow write: if true; // tighten this once you add real auth
            }
          }
        }

   5. Save this file and re-upload it with your site. That's it —
      no server, no backend code to run.

   Until you do this, the site automatically falls back to storing
   everything in the current browser only (see js/db.js).
   ===================================================================== */

window.KK254_FIREBASE_CONFIG = {
  apiKey: "REPLACE_ME",
  authDomain: "REPLACE_ME.firebaseapp.com",
  projectId: "REPLACE_ME",
  storageBucket: "REPLACE_ME.appspot.com",
  messagingSenderId: "REPLACE_ME",
  appId: "REPLACE_ME"
};
