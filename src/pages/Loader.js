import React, { Component } from 'react';
import {
    Platform, StyleSheet, View, Text,
    Image, TouchableOpacity, Alert,Dimensions,BackHandler
  } from 'react-native';

  const screenWidth = Dimensions.get('window').width;
  import Screen from '../components/Screen';
export default class Loader extends Component {
    constructor(props) {
        super(props)
        this.state = {
        }
    }


    componentDidMount() {

    }

    render() {


        return (
            <Screen>
            <View style={{ flex: 1,backgroundColor:'white',justifyContent:'center',alignItems:'center' }}>
                <View style={{}}>
  {/* <Image style={{resizeMode:'contain',width:screenWidth* .75}} source={require('../images/loadingscreen.png')} />  */}
                </View>
            </View>
            </Screen>
        )
    }
}
