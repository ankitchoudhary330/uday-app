import React, { Component } from 'react';
import {CommonActions } from '@react-navigation/native';
import { connect } from 'react-redux';
import {  userActions ,dashboardActions} from '../../_actions';

//   import messaging from '@react-native-firebase/messaging';
import { userService } from '../../_services';

import {
    Platform, StyleSheet, View, Text, SafeAreaView, StatusBar,ToastAndroid,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Dimensions, KeyboardAvoidingView, Keyboard,BackHandler
} from 'react-native';
import messaging from '@react-native-firebase/messaging';

import Splash from '../Splash';
import moment from 'moment'
import Screen from '../../components/Screen';
import { ScrollView } from 'react-native-gesture-handler';
const numColumns = 2;
const size = Dimensions.get('window').width / numColumns;
const screenWidth = Dimensions.get('window').width;
import LinearGradient from 'react-native-linear-gradient';
const screenHeight = Dimensions.get('window').height;
import Spinner from 'react-native-loading-spinner-overlay';

class Verify extends Component {
    
    constructor(props) {
        
        super(props)
        this.state = {
            email: '',
            otp_code: '',
            showLogin: false,
            failureMSG: '',
            keyboardHeight: 0,
            failureOTPMSG: '',
            showLoader: false,
            fcmToken:''
        }
    }
    
   
    static getDerivedStateFromProps(nextProps, prevState) {


        if (nextProps.users.UserLoginOTPFailure) {
            return {
                ...nextProps,

                failureOTPMSG: 'Invalid OTP or expired!'

            }
        }
        if (nextProps.users.UserLoginEmailSuccess) {
            // console.log("auhsasas",  ...nextProps)
            return {
                ...nextProps,
                showLogin: false,
                failureOTPMSG: ""
            }
        }
        if (nextProps.users.UserLoginSuccess) {
            return {
                ...nextProps,
                showLoader: true,
            
                otp_code: "",
                failureOTPMSG: ""



            }
        }
        else {
            return {
                ...nextProps
            }
        }

    }


    async componentDidMount() {

        const toekr = await messaging().getToken();
    
        // await AsyncStorage.removeItem('UserData');
    
        // this.props.dispatch(userActions.logout());
    this.setState({fcmToken:toekr})

    
    let data={
        "keyWord": "",
        "pageNo": 1,
        "size": 3000
    }
      this.props.dispatch(dashboardActions.getUdayTranslationList(data));

    }

  
    handleLoginInput = (text) => {
        this.setState({ email: text })
    }

    onGetOTP = () => {
        let data = {
            username: this.state.email
        }
        this.props.dispatch(userActions.userlogin(data, this.props));

    }

    onSubmitOTP =  () => {
        //firebase.initializeApp({});

        //  const fcmToken = await messaging().getToken();
       
      
        const { users ,} = this.props;
        const { UserEmailToken } = users;
        if (this.state.otp !== 'NaN') {
            let data = {
                token: UserEmailToken,
                deviceToken:this.state.fcmToken?this.state.fcmToken:'TOKENUDAY',
                otp: this.state.otp
            }
            const { value } = this.props.route.params;

            this.props.dispatch(userActions.validateOtp(data, this.props,CommonActions,value));
            ToastAndroid.show('Verification in progress Please wait...', ToastAndroid.SHORT)
            // console.log(data);
        }
    }

    resend = (username) => {


        let data = {
            username: username
        }

        this.props.dispatch(userActions.userlogin(data, this.props));
        ToastAndroid.show('OTP sent successfully', ToastAndroid.SHORT)
    }

    handleVerificationInput = (text) => {
        this.setState({ otp: text })
    }
    gobackall=()=>{
       this.props.navigation.navigate('Login')
       
        // this.props.dispatch(userActions.userlogin(data, this.props));
    }
    
    render() {
        let { failureMSG, failureOTPMSG, showLoader } = this.state;
     
        const { email,value } = this.props.route.params;
        let username = email
    //  console.log(value,'sas');
        const {users,dashboard}=this.props
        const {getUdayTranslationList}=dashboard
        const {loading}=users
   

        let enterver=''
        let otpver=''
        let onetime=''
        let notver=''
        let resendotp=''
        let verpro=''
        if(getUdayTranslationList&&getUdayTranslationList.length>0){
          getUdayTranslationList.map((item,i)=>{
          // subdata=item.name
      
      if(item&&item.lang===value){
       
         if(item&&item.elementKey==='enterver'){
            enterver=item
         }
     else if(item&&item.elementKey==='otpver'){
        otpver=item
     }
     else if(item&&item.elementKey==='onetime'){
        onetime=item
     }
     else if(item&&item.elementKey==='notver'){
        notver=item
     }
     else if(item&&item.elementKey==='resendotp'){
        resendotp=item
     }
     else if(item&&item.elementKey==='verpro'){
        verpro=item
     }
    }
        })}



        return (
          <View style={{flex:1,backgroundColor:'white'}}>
             <LinearGradient colors={["white","white"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
  <Spinner
                    animation={"slide"}
                    visible={loading}

                />
                <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}>
                
                        <View style={{ backgroundColor: 'white' }}>


                            < TouchableOpacity activeOpacity={1} onPress={() => this.gobackall()}>
                                <Image style={{
                                    alignSelf: 'flex-start',
                                    width: 25,
                                    height: 20, marginTop: 16,
                                    marginLeft: 16
                                    // position:'absolute',


                                    // bottom:'6%'


                                }} source={require('../../Statics/ic_arrow_back3x.png')} />
                            </TouchableOpacity>
                        </View>
                        <Image source={require('../../Statics/verification.png')}
                            style={{

                                height:screenWidth*0.5,
                                width: screenWidth*0.5,
                        alignSelf:'center'
                             
                             
                            }} />





                        <View
                            style={{
                             
                                backgroundColor: '#fff',
                             marginLeft:24,marginRight:26,marginBottom:16,
                             


                                borderColor: '#ebebeb'
                            }}
                        >
                            {this.state.showLogin ?
                              null
                                :
                                <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}>
                                    <View>

                                        <Text style={{ paddingTop:24, fontSize:20, fontFamily:'Poppins-SemiBold',color: '#3D405B',alignSelf:'center' }}>{enterver&&enterver.name?enterver.name:'Enter Verification Code'}</Text>
                                        
                                       
                                  
                                            <View>
                                                 <Text style={{color: '#3D405B' ,opacity:0.7,alignSelf:'center', paddingTop:14,  fontFamily:'Poppins-Regular',fontSize:14}}>{otpver&&otpver.name?otpver.name:'OTP is sent to Your Mobile Number'}</Text>
                                            {/* <Text style={{ color: '#3D405B',  fontSize: 16,fontFamily:'Poppins-Regular',alignSelf:"center",paddingTop:0}}> */}
                                                <View style={{flexDirection:'row',alignSelf:"center",}}>
                                                
                                            <Text style={{fontFamily:'Poppins-SemiBold',fontSize: 16,color: '#3D405B' }}>{email}</Text>
                                            {/* <TouchableOpacity style={{fontFamily:'Poppins-SemiBold', fontSize: 16,paddingLeft:8}} onPress={()=>this.gobackall()}><Text style={{color:"#00BCD4",fontFamily:'Poppins-SemiBold', fontSize: 16}}>Edit Number</Text></TouchableOpacity> */}
                                            </View>
                                            {/* </Text>  */}
                                            </View>
                                        

                                    
<View>

                                    
                                                 
                                           
                                        
                                            <TextInput
      
      style={{borderColor:'#CFD8DC',borderWidth:1,marginTop:16,paddingLeft:16,borderRadius:4,color:"#3D405B",
    fontFamily:'Poppins-Regular',fontSize:16, }}
      keyboardType='numeric'
                                                name="otp"
                                                placeholder={onetime&&onetime.name?onetime.name:"One Time Password"}
                                                placeholderTextColor="#76798B"
                                                fontFamily='Poppins-Regular'
                                                onChangeText={(text) => this.handleVerificationInput(text)}
                                                value={this.state.otp}
      
      />
           
                                        

                                     </View>
                                     {(failureOTPMSG) ?
                                      <Text style={{marginLeft:16,marginTop:failureOTPMSG?8:0,alignSelf:'flex-end',color:'#F44336',fontSize:failureOTPMSG?12:0,fontFamily:"Poppins-Regular"}}>{(failureOTPMSG) ? failureOTPMSG :null}
                                         
                                            </Text>
                                            :null}
                                            
                                        <View>

                                            
                                        </View>
                                        <View style={{flexDirection:'row',paddingTop:24,paddingBottom:24,justifyContent:'space-between'}}>
                                            <Text style={{fontFamily:'Poppins-Regular',fontSize:16,paddingTop:10, color: '#3D405B',opacity:0.7}}>{notver&&notver.name?notver.name:"Didn't receive OTP?"}</Text>

<TouchableOpacity activeOpacity={0.6} onPress={() => this.resend(username)}>
                                            <View style={{borderRadius:4,borderColor:'#00BCD4',borderWidth:1}}>
                                        <Text  style={{
                                            fontSize: 14,

                                        padding:8,
                                      
                                            // width: 350,
                                            alignSelf:'center',
                                           
                                            color: '#00BCD4',
                                              fontFamily:'Poppins-Medium',
                                        }}>{resendotp&&resendotp.name?resendotp.name:'RESEND OTP'}</Text>
</View>
</TouchableOpacity>

</View>
                               
                                        <TouchableOpacity activeOpacity={0.6} onPress={() => this.onSubmitOTP()}>
                                    
                                        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{      height: 48,
 


borderRadius:4}} >
                                            <View
                                                style={{
                                                
                                             
                                                }}

                                            >
                                                <Text style={{

                                                    textAlign: 'center',
                                                    color: '#fff',
                                                 
                                                    fontFamily:"Poppins-Medium",
                                                    fontSize: 14, paddingTop:14,
                                      

                                                }}>{verpro&&verpro.name?verpro.name:'VERIFY AND PROCEED'}</Text>
                                            </View>
                                            </LinearGradient>
                                        </TouchableOpacity>


                                    </View>
                                </ScrollView>}
                        </View>
                  
                </ScrollView>
            </View>
        )
    }
}
function mapStateToProps(state) {

    const { loggingIn } = state.authentication;
    const { users,dashboard } = state;
    return {
        loggingIn,
        dashboard,
        users
    };
}
export default connect(mapStateToProps)(Verify);