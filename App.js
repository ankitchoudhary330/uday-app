
import { store } from './src/_helpers';
import React, { useEffect,useState } from 'react';
import { Provider } from 'react-redux';
import Routes from './src/Routes/Routes';
// import {requestPurchase, useIAP,withIAPContext} from 'react-native-iap';
// import SplashScreen from 'react-native-splash-screen'
import messaging from '@react-native-firebase/messaging';
import firebase  from '@react-native-firebase/app';
var firebaseConfig = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "project-id",
  storageBucket: "project-id.appspot.com",
  messagingSenderId: "sender-id",
  appId: "app-id",
  measurementId: "G-measurement-id",
};
function App() {
  // const navigationRef = useNavigationContainerRef();
  const [loading, setLoading] = useState(true);
  const [useRouteName, setInitialRoute] = useState('');
  useEffect(() => {
    // SplashScreen.hide();
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
    
    });
    messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        console.log(
          'Notification caused app to open from quit state:',
          remoteMessage,
        );
      
      }
      // setLoading(false);
    });

}, []);
// firebase.initializeApp(firebaseConfig);
if (!firebase.apps.length) {
  firebase.initializeApp({
      apiKey: 'AIzaSyBX4T_K1vRWlcbjcEM93hW0FRpMOQVmDNE',
      authDomain: 'FULL_API_KEY_PUT_HERE  ',
      databaseURL: 'FULL_API_KEY_PUT_HERE ',
      projectId: 'uday-happy',
      storageBucket: 'FULL_API_KEY_PUT_HERE ',
      messagingSenderId: '816325053766',
      appId: '1:816325053766:android:0970afb2a7666ebedaa947',
  })
}
  return (
    <Provider store={store}>
      <Routes/>
    </Provider>

  );
}

export default App;