// import messaging from '@react-native-firebase/messaging';
// import AsyncStorage from '@react-native-async-storage/async-storage';
//  export async function requestUserPermission() {
//     const authStatus = await messaging().requestPermission();
//     const enabled =
//         authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//         authStatus === messaging.AuthorizationStatus.PROVISIONAL;

//     if (enabled) {
//         // console.log('Authorization status:', authStatus);
//     }
// }
// export async function GetFCMToken() {

//     let fcmtoken = await AsyncStorage.getItem("fcmtoken")
//     // console.log("fcmtoken",fcmtoken);
   
//     if (!fcmtoken) {

//         try {
//             const fcmtoken = await messaging().getToken()
//             if (fcmtoken) {
//                 await AsyncStorage.setItem("fcmtoken", fcmtoken)
//                 // console.log("aksa",fcmtoken);
//             }

     
//         }
//         catch (error) {
//             // console.log("errr", error);
//         }
// }



// }
// export const notificationlistner=()=>{
//     messaging().onNotificationOpenedApp(remoteMessage=>{
//         // console.log('Hello open app',JSON.stringify(remoteMessage))
//       });
//       messaging()
//       .getInitialNotification()
//       .then(remoteMessage=>{
//         if(remoteMessage){
//         //   console.log(
//         //     'Open app from quit state',
//         //     JSON.stringify(remoteMessage),
//         //   );
//         }
//         });
//         messaging().onMessage(async remoteMessage=>{
//             // console.log("from ground",remoteMessage)
//         })
// }

// export async function storelang() {

//     let alllanguage = await AsyncStorage.getItem("langvalue")
//     // console.log("fcmtoken",fcmtoken);
// }



import React from 'react'
import { View } from 'react-native'

function Pushnotification() {
  return (
  <View></View>
  )
}

export default Pushnotification
