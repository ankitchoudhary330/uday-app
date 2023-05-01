// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { View, Text, StyleSheet, Title, Caption, Paragraph, Image, TouchableOpacity } from 'react-native';

// import Home from '../pages/Home/Home';

// // import Resources from '../pages/Resources/Resources';
// // import MenuTabbar from '../pages/Resource/MenuTab'
// // import Experts from '../pages/Expert/Experts'
// // import MusicTab from '../pages/Music/MusicTab';

// const Tab = createBottomTabNavigator();

// function BottomTab(props) {






//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ focused, color, size }) => {
//           let iconLink;
//           let Label;

//           if (route.name === 'Home') {
//             Label = 'Activities'
//             iconLink = focused
//               ? require('../Statics/assets/activities_active3x.png')
//               : require('../Statics/assets/activities3x.png');

//           } else if (route.name === 'Music') {
//             Label = 'Music'
//             iconLink = focused
//               ? require('../Statics/assets/music_active3x.png')
//               : require('../Statics/assets/music3x.png');
//           }

//           else if (route.name === 'Resources') {
//             Label = 'Resources'
//             iconLink = focused
//               ? require('../Statics/assets/resources_active3x.png')
//               : require('../Statics/assets/resources3x.png');


//           }

//           else if (route.name === 'Experts') {
//             Label = 'Experts'
//             iconLink = focused
//               ? require('../Statics/assets/experts_active3x.png')
//               : require('../Statics/assets/experts3x.png');
//           }

//           // You can return any component that you like here!
//           return (
//             <>
//               <Image style={{
//                 width: 30,
//                 height: 30,
//                 margin: 3
//               }} source={iconLink} />
//             </>
//           );
//         },
//       })}
//       tabBarOptions={{
//         activeTintColor: '#0b8de3',
//         inactiveTintColor: 'gray',
//         style: {
//           backgroundColor: '#fff'
//         }
//       }}
//     >
//       <Tab.Screen name="Home" component={Home} options={{ header: () => null }} />
//       {/* <Tab.Screen name="Music" component={MusicTab} options={{ header: () => null }} />
//       <Tab.Screen name="Resources" component={MenuTabbar} options={{ header: () => null }} />
//       <Tab.Screen name="Experts" component={Experts} options={{ header: () => null }} /> */}
//     </Tab.Navigator>
//   );
// }

// export default (BottomTab);