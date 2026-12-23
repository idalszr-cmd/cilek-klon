import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

  // .env doldurulmamışsa site yine açılır: katalog çalışır, giriş ve sipariş çalışmaz
  const configured = config.firebaseApiKey !== '' && config.firebaseProjectId !== ''
  if (!configured) console.info('Firebase ayarları eksik. Giriş ve sipariş için .env dosyasını doldurun.')

  const app = getApps().length
    ? getApp()
    : initializeApp({
        apiKey: config.firebaseApiKey || 'ayarlanmadi',
        authDomain: config.firebaseAuthDomain,
        projectId: config.firebaseProjectId || 'ayarlanmadi',
        storageBucket: config.firebaseStorageBucket,
        messagingSenderId: config.firebaseMessagingSenderId,
        appId: config.firebaseAppId,
      })

  return {
    provide: {
      auth: getAuth(app),
      db: getFirestore(app),
    },
  }
})
