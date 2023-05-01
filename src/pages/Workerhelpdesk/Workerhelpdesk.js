import React,{useEffect} from 'react'
import { connect } from 'react-redux';
import {
    Platform, StyleSheet, View, Text, Dimensions,StatusBar,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Button,BackHandler
} from 'react-native';
// import { connect } from 'react-redux';
import { profileActions, dashboardActions } from '../../_actions';


import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

import Screen from '../../components/Screen';

import Raiseaticket from './Raiseaticket';
import Resolveticket from './Resolveticket';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
import LinearGradient from 'react-native-linear-gradient';




function Workerhelpdesk(props) {

 
    
    
    let {heading,raise_a_ticket_new,myticket}=props.route.params
   
// console.log(myticket);

    const navigation = useNavigation();
    const {t} = useTranslation();
    const backall=()=>{
        if ( navigation.canGoBack() )
    navigation.goBack();
  else
    BackHandler.exitApp();
  }

  


  
  return (
 
     
                <View style={{ flex: 1, backgroundColor: 'white' }}>
                        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{}}>
                <View style={{flexDirection:'row',}}>
           <View >
                                < TouchableOpacity activeOpacity={0.6} onPress={() => backall()}>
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
                            indicatorStyle: {
                                backgroundColor: '#00BCD4',
                            },
                            labelStyle: {

                                fontSize: 12,
                              fontFamily:'Poppins-SemiBold'

                            }
                        }}>
                        <Tab.Screen name={raise_a_ticket_new&&raise_a_ticket_new.name?raise_a_ticket_new.name:"RAISE A TICKET"} children={() => <Raiseaticket props={props} />} />
                        <Tab.Screen name={myticket&&myticket.name?myticket.name:"MY TICKET"} children={() => <Resolveticket props={props} />} />
                    </Tab.Navigator>


                </View>
         
 
  )
}


  export default Workerhelpdesk
