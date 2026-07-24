////importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
////importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');


////if ('serviceWorker' in navigator) {
////    navigator.serviceWorker.register('/firebase-messaging-sw.js')
////        .then((registration) => {
////            console.log('Service Worker registered with scope:', registration.scope);
////        })
////        .catch((err) => {
////            console.error('Service Worker registration failed:', err);
////        });
////} else {
////    console.error('Service workers are not supported in this browser.');
////}

////firebase.initializeApp({
////    apiKey: "AIzaSyBFHW5WurvlJitqYy7nXxLAG02TWT7VBiA",
////    authDomain: "permit-19b82.firebaseapp.com",
////    projectId: "permit-19b82",
////    storageBucket: "permit-19b82.appspot.com",
////    messagingSenderId: "672805544612",
////    appId: "1:672805544612:web:392b420f9f2cded47b3c31",
////    measurementId: "G-9JH0PNN2C8"
////});


////const messaging = firebase.messaging();
////messaging.onBackgroundMessage((payload) => {
////    console.log(
////        '[firebase-messaging-sw.js] Received background message ',
////        payload
////    );
    
////});


/*-----------------new----------------------------------*/
//importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
//importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

////if ('serviceWorker' in navigator) {
////    navigator.serviceWorker.register('/firebase-messaging-sw.js')
////        .then(function (registration) {
////            console.log('Service Worker registered with scope:', registration.scope);
////        }).catch(function (error) {
////            console.error('Service Worker registration failed:', error);
////        });
////} else {
////    console.error('Service workers are not supported in this browser.');
////}
//firebase.initializeApp({
//    apiKey: "AIzaSyBFHW5WurvlJitqYy7nXxLAG02TWT7VBiA",
//    authDomain: "permit-19b82.firebaseapp.com",
//    projectId: "permit-19b82",
//    storageBucket: "permit-19b82.appspot.com",
//    messagingSenderId: "672805544612",
//    appId: "1:672805544612:web:392b420f9f2cded47b3c31",
//    measurementId: "G-9JH0PNN2C8"
//});

//const messaging = firebase.messaging();

//messaging.onBackgroundMessage(function (payload) {
  
//    console.log('[firebase-messaging-sw.js] Received background message ', payload);
   
//});



importScripts('https://www.gstatic.com/firebasejs/7.14.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/7.14.0/firebase-messaging.js');
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./firebase-messaging-sw.js?n=13').then(res => {
        // console.log("Register Success");
        //   console.log(res);
        messaging.useServiceWorker(res);
    }).catch(e => {
        console.log(e);
    });
}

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
    debugger
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    // Customize notification here
    const notificationTitle = payload.notification.notificationTitle;
   // const notificationTitle = 'Background Message Title';
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/firebase-logo.png'
    };

    return self.registration.showNotification(notificationTitle,
        notificationOptions);
});
// [END background_handler]

// messaging.onBackgroundMessage((payload) => {
//     console.log('Message received.onBackgroundMessage ', payload);
// });
