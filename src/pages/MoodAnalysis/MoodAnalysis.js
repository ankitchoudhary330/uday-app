import React, { Component } from 'react';
// import moment from 'moment';
import { connect } from 'react-redux';
// import { userActions } from '../../_actions';
import { dashboardActions, userActions } from '../../_actions';
import {
    Platform, StyleSheet, View, Text, ScrollView,Dimensions,StatusBar,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Modal
} from 'react-native';
// import AsyncStorage from '@react-native-community/async-storage';
import moment from 'moment';
import Screen from '../../components/Screen';
import LinearGradient from 'react-native-linear-gradient';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();

import MoodCalender from './MoodCalender/MoodCalender';
import MoodBubble from './MoodBubble/MoodBubble';


const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

class MoodAnalysis extends Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }
    componentDidMount() {

    }
    

    render() {
		let {bubble,calendar,heading}=this.props.route.params

        return (
           <View style={{flex:1,backgroundColor:'white'}}>
            <LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >

  <LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
      <View style={{ flexDirection: 'row',}}>
        <View >
          < TouchableOpacity activeOpacity={0.6} onPress={() =>this.props.navigation.navigate('Home')}>
            <Image style={{
              justifyContent: 'flex-start',
              width: screenHeight * 0.04,
              height: screenHeight * 0.04,
              margin: 16, resizeMode: 'contain',

            }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
          </TouchableOpacity>

        </View>
        <Text style={{ fontSize:  screenWidth*0.050, marginTop: 16, color: 'white',marginLeft:16, fontFamily: 'Poppins-SemiBold' }}>{heading&&heading?heading:''}</Text>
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
          


               
                    <Tab.Screen name={bubble&&bubble.name?bubble.name:"Mood Bubble"} children={()=><MoodBubble props={this.props}/>}/>
                    <Tab.Screen name={calendar&&calendar.name?calendar.name:"Mood Calender"} children={()=><MoodCalender props={this.props}/>}/>
                </Tab.Navigator>


            </View>
        )
    }
}
function mapStateToProps(state) {
    // console.log("state Home::::::::::::  ", state);
    const { loggingIn } = state.authentication;
    const { users, dashboard } = state;
    return {
        loggingIn,
        users,
        dashboard
    };
}
export default connect(mapStateToProps)(MoodAnalysis);
