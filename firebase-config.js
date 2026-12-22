// Firebase project used to sync events between devices (see README, "Syncing between devices").
// These values only identify the project; who can read and write is set by the rules in firestore.rules.
// Set to null to keep events in each browser only.
window.CHRONOGLOBE_FIREBASE = {
  apiKey: "AIzaSyD4SjJHb_PO3PANQKaVz0LLl6cmGClDado",
  authDomain: "chronoglobe-22cd5.firebaseapp.com",
  projectId: "chronoglobe-22cd5",
  storageBucket: "chronoglobe-22cd5.firebasestorage.app",
  messagingSenderId: "1013000382281",
  appId: "1:1013000382281:web:efa9017564b81ddb411c98",
};

// The account whose logbook signed-out visitors see, read-only (its Firebase Authentication "User UID").
// The daily quiz is drawn from it for everyone, signed in or not. Its events must also be made readable in firestore.rules. Set to null to give signed-out visitors
// their own logbook in the browser instead.
window.CHRONOGLOBE_SHOWCASE = "FPnusBVo3Yb2wdAtc46KwBdqeXs2";
