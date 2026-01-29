// setAdmin.js

const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

// Function to grant admin privileges
const grantAdminPrivileges = async (uid) => {
  try {
    await admin.auth().setCustomUserClaims(uid, { admin: true });
    console.log('Admin privileges granted to user:', uid);
  } catch (error) {
    console.error('Error granting admin privileges:', error);
  }
};

// Replace with the UID of the user you want to make an admin
const uid = 'USER_UID';
grantAdminPrivileges(uid);
