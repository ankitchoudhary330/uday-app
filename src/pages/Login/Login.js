import React, { Component } from 'react';

import { connect } from 'react-redux';
// import { userActions } from '../../_actions';
import {  userActions ,dashboardActions} from '../../_actions';
import Screen from '../../components/Screen';
import {
    Platform, StyleSheet, View, Text, SafeAreaView, StatusBar,ScrollView,ToastAndroid,BackHandler,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Dimensions, KeyboardAvoidingView, Keyboard
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const numColumns = 2;
import Spinner from 'react-native-loading-spinner-overlay';

const size = Dimensions.get('window').width / numColumns;
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
import AsyncStorage from '@react-native-async-storage/async-storage';

class Login extends Component {
    constructor(props) {
        super(props)
        this.state = {
            email: '',
            otp_code: '',
            showLogin: true,
            failureMSG: '',
            failureOTPMSG: '',
            errormsg:'',
            userData2:'',
            datacheck:false
        }
    }
    
    static getDerivedStateFromProps(nextProps, prevState) {
        if (nextProps.users.UserLoginFailure) {
            
            return {
                ...nextProps,
                failureMSG: 'This mobile number is not registered with us.'

            }
        }

        if (nextProps.users.UserLoginEmailSuccess) {
          
            return {
                ...nextProps,
                // email: ''
            }
        }
        else {
            return {
                ...nextProps
            }
        }

    }


    async componentDidMount() {
        let data={
            "keyWord": "",
            "pageNo": 1,
            "size": 3000
        }
          this.props.dispatch(dashboardActions.getUdayTranslationList(data));


        //   let userData1 = await AsyncStorage.getItem("languagenew");
    
          let userData2 = await AsyncStorage.getItem("languagenew");
          if (userData2) {
            this.setState({ userData2: JSON.parse(userData2) })
          }
      
    }




    
    handleLoginInput = (text) => {
        this.setState({ email: text })
        this.setState({datacheck:false})
    }

    onGetOTP = () => {



//         if(this.state.email.length<10){
//         this.setState({datacheck:true})
//  ToastAndroid.show('Please enter a valid mobile number', ToastAndroid.SHORT)
//         }
//      else{
        let data = {
            "username": this.state.email
        }
        let value=this.props.route.params
        this.props.dispatch(userActions.userlogin(data, this.props,value));
        this.setState({ email: '' })
     
        
    }

 



    render() {
        let { email, failureMSG, failureOTPMSG,datacheck,userData2 } = this.state;
       let value=this.props.route.params
    //    console.log(value);
        const {users,dashboard}=this.props
        const {loading}=users

        const {getUdayTranslationList}=dashboard


        let mobinum=''
        let otplogin=''
        let editmob=''
        let entermob=''
        let sendotp=''
        let errorlogin=''
        if(getUdayTranslationList&&getUdayTranslationList.length>0){
          getUdayTranslationList.map((item,i)=>{
          // subdata=item.name
      
      if(item&&item.lang===value){
       
         if(item&&item.elementKey==='mobinum'){
            mobinum=item
         }
     else if(item&&item.elementKey==='otplogin'){
        otplogin=item
     }
     else if(item&&item.elementKey==='editmob'){
        editmob=item
     }
     else if(item&&item.elementKey==='entermob'){
        entermob=item
     }
     else if(item&&item.elementKey==='sendotp'){
        sendotp=item
     }
     else if(item&&item.elementKey==='errorlogin'){
        errorlogin=item
     }
    }
        })}
        // console.log(userData2);
        
        return (
            <SafeAreaView style={{ flex: 1,backgroundColor:'white' }}>
               <LinearGradient colors={["white","white"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
  <Spinner
                    animation={"slide"}
                    visible={loading}

                />
                <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false} >
                    <View style={{ flex: 1, backgroundColor: 'white' }}>
                        <Image source={require('../../Statics/logo.png')}
                            style={{
                
                                alignSelf:'center',
                                marginTop:16,                          
                                height:screenWidth*0.5,
                                width: screenWidth*0.5
                            }} />

                        <View
                            style={{
                        
                                marginLeft: 16, marginRight: 16,
                                backgroundColor: '#fff',marginBottom:16
                            }}
                        >
                      
                                <>
                                
                                        <Text style={{ paddingTop: 32, alignSelf:'center', fontSize: 20, fontFamily:'Poppins-SemiBold', color: '#3D405B' }}>{mobinum&&mobinum.name?mobinum.name:'Login With Mobile Number'}</Text>
                                 
                                        <Text style={{
                                       
                                          paddingLeft:16,paddingRight:16,
                                         
                                            fontFamily:'Poppins-Regular',
                                            opacity:0.6,
                                            alignSelf:'center',fontSize:14,
                                       
                                            color: '#3D405B',
                                            textAlign: (failureMSG) ? 'center' : 'center'
                                        }}>
                                      <Text style={{textAlign:'center'}}>{otplogin&&otplogin.name?otplogin.name:'Enter your mobile number, We will send you an OTP to verify'}</Text>
                                           
                                            </Text>
                                     
                                        <KeyboardAvoidingView>
                                        <Text style={{marginLeft:16,marginTop:32,fontFamily:'Poppins-SemiBold',  opacity:0.6,fontSize:12,
                                         
                                            color: '#3D405B'}}>{editmob&&editmob.name?editmob.name:'Mobile Number'}</Text>
                                                 
                                           
                                        
                                            <TextInput
      
      style={{borderColor:datacheck?'red':'#CFD8DC',borderWidth:1,marginTop:8,paddingLeft:16,marginLeft:16,borderRadius:4,color:"#3D405B",
      marginRight: 16,fontFamily:'Poppins-Regular',fontSize:16, }}
      name="email"
      keyboardType='numeric'
      fontFamily="Poppins-Medium"
      onChangeText={(text) => this.handleLoginInput(text)}
      value={email}
      placeholder={entermob&&entermob.name?entermob.name:'Enter Your Mobile Number'}
  
      placeholderTextColor="#9698A6"
      
      />
            <Text style={{marginLeft:16,marginTop:failureMSG?8:0,marginRight:16,alignSelf:'flex-end',color:'#F44336',fontSize:failureMSG?12:0,fontFamily:"Poppins-Regular"}}>{(failureMSG) ? failureMSG :null}</Text>
                                        </KeyboardAvoidingView>
                                     
    

                                        <TouchableOpacity activeOpacity={0.6} onPress={() => this.onGetOTP()}>
                                        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{   height: 48,
    // backgroundColor: '#009688',

marginTop:16,
    marginLeft: 16,
    marginRight: 16,
    borderRadius:4}} >
                                            <View
                                                style={{
                                           
                                                //     height: 48,
                                                //     // backgroundColor: '#009688',
                                               
                                                // marginTop:16,
                                                //     marginLeft: 16,
                                                //     marginRight: 16,
                                                //     borderRadius:4

                                                }}

                                            >
                                                <Text style={{

                                                    textAlign: 'center',
                                                    color: '#fff',
                                             
                                                    fontFamily:"Poppins-Medium",
                                                    fontSize:14, paddingTop: 14

                                                }}>{sendotp&&sendotp.name?sendotp.name:'SEND OTP'}</Text>
                                            </View>
                                            </LinearGradient >
                                        </TouchableOpacity>
                                      
                                </>
                          
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        )
    }
}
function mapStateToProps(state) {

    const { loggingIn } = state.authentication;
    const { users ,dashboard} = state;
    return {
        loggingIn,dashboard,
        users
    };
}
export default connect(mapStateToProps)(Login);