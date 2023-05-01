import React, { Component } from 'react';
import { connect } from 'react-redux';
import {
    Platform, StyleSheet, View, Text,Dimensions,StatusBar,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Button
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();




import Meditation from './Meditation';
import Podcast from './Podcast';
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const Font1= '10px'
class Music extends Component {
    constructor(props) {
        super(props)
        this.state = {

            medmusic1:'',
            headmusic1:'',
            gedmusic1:''
        }
    }

    componentDidMount() {
       let  {medmusic,headmusic,gedmusic} =this.props.route.params
       this.setState({headmusic1:headmusic})
       this.setState({gedmusic1:gedmusic})
       this.setState({medmusic1:medmusic})
    }

    
  

    render() {
        

        // let {medmusic,headmusic,gedmusic} =this.props.route.params

let {gedmusic1,medmusic1,headmusic1}=this.state
        
        // console.log(medmusic);
        return (
     <View style={{flex:1,backgroundColor: '#CCEFF1', }}>
        
<LinearGradient colors={["#CCEFF1","#CCEFF1"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
                <View style={{ backgroundColor: '#CCEFF1', }}>
                <View style={{ flexDirection: 'row' ,justifyContent:'space-between'}}>
                <View >
                < TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.navigate('Home')}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenWidth * 0.07,
                                        height: screenWidth * 0.07,
                                        // resizeMode: 'contain',
                                        marginTop:screenWidth*0.03,marginLeft:16,marginRight:16,marginBottom:0

                                    }} source={require('../../../Statics/back_arrow.png')} />
                                </TouchableOpacity>

                            </View>
                        <View >
                        <Image style={{alignSelf:'center',
                        
                        width: screenWidth * 0.09,
                        height: screenWidth * 0.09,
                                                marginTop:screenWidth*0.021,
                                            
                                             
                                            }} source={require('../../../Statics/music1.png')}/>
                        </View>
                        <View >
                        <Image style={{alignSelf:'center',
                        
                        width:35,
                        height:35,
                     marginRight:16
                    }}/>
                        </View>
                    </View>
                  
                                     
                    <Text style={{
                        alignSelf: 'center',marginTop:screenWidth*0.03,fontSize:screenWidth*0.040, color: "#007A82",fontFamily:'Poppins-SemiBold'
                        , 
                      }}>
                        {medmusic1&&medmusic1.name?medmusic1.name:'Meditation Music'}
                        </Text>
                    <Text style={{ width:'80%',marginTop:screenWidth*0.042, alignSelf: 'center', fontFamily:'Poppins-Regular',fontSize: screenWidth*0.035, color: "#007A82",textAlign:'center',marginBottom:screenWidth*0.042  }}>{headmusic1&&headmusic1.name?headmusic1.name:"Meditation has a profound impact on your mind. Few minutes of meditation can help you build strong mental muscle and bring happiness."
                        }</Text>
                </View>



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
          
  
                    <Tab.Screen  name={medmusic1&&medmusic1.name?medmusic1.name:'Meditation Music'}    component={Meditation} options={{header: () => null}} fontWeight='bold'/>
                    <Tab.Screen  name={gedmusic1&&gedmusic1.name?gedmusic1.name:"Guided Meditation"} component={Podcast } options={{header: () => null
          
          }}/>
                  

                </Tab.Navigator>


                </View>
         
        )
    }
}
function mapStateToProps(state) {
 
    const { loggingIn } = state.authentication;
    const { dashboard } = state;
    return {
        loggingIn,
        dashboard
    };
}
export default connect(mapStateToProps)(Music);
