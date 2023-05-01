import React, { Component } from 'react';
import { connect } from 'react-redux';
import {
    Platform, StyleSheet, View, Text,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Button, Animated, Dimensions
} from 'react-native';



import AsyncStorage from '@react-native-async-storage/async-storage';



class Logout extends Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }


    componentDidMount() {

        AsyncStorage.removeItem('UserData');


        this.props.navigation.navigate('Login')


    }

    render() {


        return (
            <>
            </>
        )
    }
}
function mapStateToProps(state) {
    // console.log("state  ", state.users);
    const { loggingIn } = state.authentication;
    const { dashboard } = state;
    return {
        loggingIn,
        dashboard
    };
}
export default connect(mapStateToProps)(Logout);
