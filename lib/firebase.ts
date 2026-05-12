import { initializeApp } from "firebase/app"

import {
  getMessaging,
  getToken,
  onMessage,
} from "firebase/messaging"

const firebaseConfig = {
  apiKey: "AIzaSyCvK8mF_hb6E_YnkPJWHiNUaiQELc7tqWs",
  authDomain: "sot-radio.firebaseapp.com",
  projectId: "sot-radio",
  storageBucket: "sot-radio.firebasestorage.app",
  messagingSenderId: "221292457737",
  appId: "1:221292457737:web:a0c56e4e949264e7616dd8",
}

const app = initializeApp(firebaseConfig)

const messaging =
  typeof window !== "undefined"
    ? getMessaging(app)
    : null

export async function requestNotificationPermission() {

  try {

    const permission =
      await Notification.requestPermission()

    if (permission !== "granted") {

      console.log("Notification permission denied")

      return null

    }

    const token = await getToken(
      messaging!,
      {
        vapidKey:
          "BJGetX8CQFNplWONdghNlmdmvuydIDtbjGwVuOX8YHskm5h46sl_RNc8uG6EryAV77arZoSQjqwidKGHFsTKPuM",
      }
    )

    console.log("FCM TOKEN:", token)

    return token

  } catch (err) {

    console.log(err)

    return null

  }

}

export function listenNotifications() {

  if (!messaging) return

  onMessage(messaging, (payload) => {

    console.log("Notification received:", payload)

  })

}

