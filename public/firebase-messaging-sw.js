importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
)

importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
)

firebase.initializeApp({
  apiKey: "AIzaSyCvK8mF_hb6E_YnkPJWHiNUaiQELc7tqWs",
  authDomain: "sot-radio.firebaseapp.com",
  projectId: "sot-radio",
  storageBucket: "sot-radio.firebasestorage.app",
  messagingSenderId: "221292457737",
  appId: "1:221292457737:web:a0c56e4e949264e7616dd8",
})

const messaging = firebase.messaging()

messaging.onBackgroundMessage((payload) => {

  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      icon: "/logo.png",
    }
  )

})

