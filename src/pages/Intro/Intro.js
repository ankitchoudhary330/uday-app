import React, { Component } from 'react';
import {
    Platform, StyleSheet, View, Text, Dimensions,BackHandler,
    Image, TouchableOpacity, Alert, ImageBackground, SafeAreaView, StatusBar
} from 'react-native';


import LinearGradient from 'react-native-linear-gradient';
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
export default class Intro extends Component {
    constructor(props) {
        super(props)
        this.state = {
            isVisible: true,

            changeImage: 1
        }
    }


 
    gotoLoginScreen = () => {
        this.props.navigation.navigate('Login')
    }

    handleNextImage = () => {
        if (this.state.changeImage < 2) {
            this.setState({ changeImage: this.state.changeImage + 1 })
        }
        else {
            this.gotoLoginScreen();
        }
    }

    render() {
        let { changeImage } = this.state;
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
                <LinearGradient colors={["white","white"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
                <View style={{ flex: 1, alignItems: 'center', marginTop: -screenHeight * 0.2, backgroundColor: '#fff' }}>
                    <View style={{
                        marginTop: 8,
                      
                        top: '20%',
                        zIndex: 10,
                        alignSelf: 'flex-end',
                        margin: 16

                    }}>
                        <Text style={{
                            color: '#00BCD4',
                            // fontWeight: 'bold',
                            fontFamily:'Poppins-SemiBold',
                            fontSize:14,

                        }}
                            onPress={() => this.gotoLoginScreen()}
                        >SKIP</Text>
                    </View>



                    <View style={{
                        position: 'absolute',
                        bottom: 16,
                        paddingRight: 16,
                      
                        zIndex: 10,
                        alignSelf: 'flex-end'

                    }}>
                        < TouchableOpacity activeOpacity={0.6} onPress={() => this.handleNextImage()}>
                            <Image style={{
                              
                                width: 50,
                                height: 50,
                                resizeMode: 'contain'



                            }} source={require('../../Statics/right_arrow.png')} />
                        </TouchableOpacity>


                    </View>

                    {changeImage === 1 ?
                        <>
                            <Image source={require('../../Statics/trainingg.png')}
                                style={{ resizeMode: 'contain', width: screenWidth * 1.3, height: screenHeight * .90 }} />
                            <View style={{
                                position: 'absolute',
                                top: '65%',
                                alignItems: 'center'
                            }}>
                                <Text style={{
                                fontFamily:'Poppins-Bold',
                                    color: '#3D405B',
                                    fontSize:20,
                                    // width: 300,
                                    marginLeft: 24, marginRight: 24,
                                    textAlign: 'center',
                                    marginTop: 20
                                }}>80+ Happiness and
                                Wellbeing Habits
                                </Text>
                                <Text
                                    style={{
                                     fontFamily:'Poppins-Regular',
                                        color: '#3D405B',
                                        fontSize: 14,
                                        marginRight: 24, marginLeft: 24,
                                        textAlign: 'center',
                                        marginTop: 20,
                                        opacity:0.7
                                    }}
                                >Happiness is a state of emotion that most of us aspire to but are unsure about how to get there.</Text>
                            </View>

                        </>
                        : null}

                    {changeImage === 2 ?
                        <>
                        <Image source={require('../../Statics/announcement.png')}
                            style={{ resizeMode: 'contain', width: screenWidth * 1.3, height: screenHeight * .90 }} />
                        <View style={{
                            position: 'absolute',
                            top: '65%',
                            alignItems: 'center'
                        }}>
                            <Text style={{
                            fontFamily:'Poppins-Bold',
                                color: '#3D405B',
                                fontSize:20,
                                // width: 300,
                                marginLeft: 24, marginRight: 20,
                                textAlign: 'center',
                                marginTop: 20
                            }}>Keep Yourself Update with
                            Important Announcement
                            </Text>
                            <Text
                                style={{
                                 fontFamily:'Poppins-Regular',
                                    color: '#3D405B',
                                    fontSize: 14,
                                    marginRight: 24, marginLeft: 24,
                                    textAlign: 'center',
                                    marginTop: 20,
                                    opacity:0.7
                                }}
                            >Happiness is a state of emotion that most of us aspire to but are unsure about how to get there.</Text>
                        </View>

                    </>
                        : null}

               
                </View>
            </SafeAreaView>
        )
    }
}
