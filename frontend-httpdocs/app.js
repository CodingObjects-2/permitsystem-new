// Firebase Configurations

var firebaseConfig = {
apiKey: "AIzaSyBFHW5WurvlJitqYy7nXxLAG02TWT7VBiA",
  authDomain: "permit-19b82.firebaseapp.com",
  projectId: "permit-19b82",
  storageBucket: "permit-19b82.firebasestorage.app",
  messagingSenderId: "672805544612",
  appId: "1:672805544612:web:392b420f9f2cded47b3c31",
  measurementId: "G-9JH0PNN2C8"
};
// Initializing Firebase App
const firebaseApp =firebase.initializeApp(firebaseConfig);

// Initializing Cloud Messanging
const messaging = firebase.messaging();

// console.log(messaging);
// messaging.onMessage((payload) => {
//     console.log('Message received in foreground: ', payload);
//     // Process the payload as needed
// });


// Registering Service worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js?n=13').then(res => {
        // console.log("Register Success");
        //   console.log(res);
        messaging.useServiceWorker(res);
    }).catch(e => {
        console.log(e);
    });
}




// Subscribing to push Notifications
const subscribe = () => {
    const token = document.getElementById('token');
    // getting PushNotification permission from browser
    Notification.requestPermission().then(permission => {
        if (permission == "granted") {
            // if Permission is allowed then getting firebase messanging token from firebase
            messaging.getToken().then(currentToken => {
                console.log(currentToken);
                // displaying token in index file
                token.textContent = currentToken;
            });
        } else {
            token.textContent = "Permission not granted";
        }
    }).catch(e=>{
        token.textContent=e;
    });
};



// messaging.setBackgroundMessageHandler(function (payload) {
//     console.log(payload);
//   const data = JSON.parse(payload.data.notification)
//   console.log('data', data)

//   return self.registration.showNotification(data.title, {
//     body: data.body,
//     icon: data.icon || '/firebase-logo.png'
//   })
// });
// const messaging1 = firebase.getMessaging(firebaseApp);
// const messaging1 = getMessaging();
// onMessage(messaging, (payload) => {
//   console.log('Message received. ', payload);
//   // ...
// });

// Sending Push Notifications
const sendPush = () => {
    // alert("abcde");
  //  Getting From Data when button clicked
    const token = document.getElementById('usertoken').value;
    const notificationTitle = document.getElementById('title').value;
    const notificationBody = document.getElementById('body').value;

    // Adding data to payload for sending push notifications
    let body = {
        to: token,
        notification: {
            title: notificationTitle,
            body: notificationBody
      
        }
    };
    
    alert("abcde");
    
    
    alert(JSON.stringify(body));

    // Setting options for push notification
    const options = {
        method: "POST",
        headers: new Headers({
            // Add your server key after key=
            Authorization: "key=AAAAnKZV4qQ:APA91bGYM-Ig_4W7EHJEuM3Fhss7JH8xeub0Q9KiAYdF9ke0ZJ_OaNFTwz8bzcXLPyAVWglgxPnQTBICZudzpjaUafeKZP5araX30KaARnOyGKxGA005sQgAntZ9dNgy82fbi5GpI9Yx",
            "Content-Type": "application/json"
        }),
        body: JSON.stringify(body)
    };

    // Sending Push notifications to user using fetch api
    fetch("https://fcm.googleapis.com/fcm/send", options)
        .then(res => res.json())
        .then(data => {
            if (data.failure == 1) {
                alert("Token Expire");
            } else {
                alert("Send Success");
            }
        })
        .catch(err => {
            alert(err);
            
          
        });
};