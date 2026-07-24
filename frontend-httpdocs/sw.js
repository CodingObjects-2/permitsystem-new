importScripts('https://www.gstatic.com/firebasejs/7.14.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/7.14.0/firebase-messaging.js');
var firebaseConfig = {
apiKey: "AIzaSyBFHW5WurvlJitqYy7nXxLAG02TWT7VBiA",
  authDomain: "permit-19b82.firebaseapp.com",
  projectId: "permit-19b82",
  storageBucket: "permit-19b82.firebasestorage.app",
  messagingSenderId: "672805544612",
  appId: "1:672805544612:web:392b420f9f2cded47b3c31",
  measurementId: "G-9JH0PNN2C8"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();


messaging.setBackgroundMessageHandler(function (payload) {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    // Customize notification here
    const notificationTitle = 'Background Message Title';
    const notificationOptions = {
        body: 'Background Message body.',
        icon: '/firebase-logo.png'
    };

    return self.registration.showNotification(notificationTitle,
        notificationOptions);
});
// [END background_handler]

// messaging.onBackgroundMessage((payload) => {
//     console.log('Message received.onBackgroundMessage ', payload);
// });