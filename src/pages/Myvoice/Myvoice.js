import React from 'react'
import { connect } from 'react-redux';
import {
    Platform, StyleSheet, View, Text, Dimensions,StatusBar,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Button,BackHandler,
} from 'react-native';


import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

import Screen from '../../components/Screen';


import Workervoice from './Workervoice';
import LinearGradient from 'react-native-linear-gradient';
import Allticket from './Allticket';

import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;




function Myvoice(props) {
    const navigation = useNavigation();
    const {t} = useTranslation();
    const backall=()=>{
        if ( navigation.canGoBack() )
    navigation.goBack();
  else
    BackHandler.exitApp();
  }

//   let heading=props.route.params
  let {heading,myvoice,raise}=props.route.params

  return (
 
     
                <View style={{ flex: 1, backgroundColor: 'white' }}>
                       <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}>
                <View style={{flexDirection:'row'}}>
           <View >
                                < TouchableOpacity activeOpacity={0.6} onPress={() =>backall()}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenHeight * 0.04,
                                        height: screenHeight * 0.04,
                                        margin: 16, resizeMode: 'contain',

                                    }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
                                </TouchableOpacity>

                            </View>
    <Text style={{fontSize: screenWidth*0.050,marginTop:16,color:'white',fontFamily:'Poppins-SemiBold',marginLeft:16}}>{heading&&heading?heading:''}</Text>
    </View>
    
    </LinearGradient>

                    <Tab.Navigator
                        tabBarOptions={{
                            activeTintColor: '#00BCD4',
                            inactiveTintColor: '#76798B',
                            // activeBackgroundColor: '#009688',
                            // inactiveBackgroundColor: '#009688',
                            // activeColor: '#009688',
                            indicatorStyle: {
                                backgroundColor: '#00BCD4',
                            },
                            labelStyle: {

                                fontSize:12,
                                fontFamily:'Poppins-SemiBold'

                            }
                        }}>
                      <Tab.Screen name={raise&&raise.name?raise.name:"Raise VOICE"} children={() => <Workervoice props={props} />} />
                        <Tab.Screen name={myvoice&&myvoice.name?myvoice.name:"MY VOICE"} children={() => <Allticket props={props} />} />
                        
                    </Tab.Navigator>


                </View>
         
 
  )
}

export default Myvoice