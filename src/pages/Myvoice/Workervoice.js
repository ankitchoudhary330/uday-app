import React, { useState,useEffect } from 'react'
import { View,Text,TouchableOpacity,Dimensions,Image,ToastAndroid,Linking,BackHandler, Modal} from 'react-native'
import { ScrollView, TextInput ,} from 'react-native-gesture-handler'
import {useTranslation} from 'react-i18next';
import SelectDropdown from 'react-native-select-dropdown'
import { profileActions, dashboardActions } from '../../_actions';
const screenHeight=Dimensions.get('window').height
const screenWidth=Dimensions.get('window').width
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import Clipboard from '@react-native-clipboard/clipboard';

import { openComposer } from "react-native-email-link";
import Spinner from 'react-native-loading-spinner-overlay';


function Workervoice(props) {
  const {t, i18n} = useTranslation();
  useEffect(() => { 
    let data=i18n

    props.dispatch(dashboardActions.getClientProfile(data));
    props.dispatch(dashboardActions.getUdayTranslation());

    props.dispatch(dashboardActions.getWorkerVoiceContact());
    

  }, [] )
  const dialCall = (number) => {
    let phoneNumber = '';
    if (Platform.OS === 'android') { phoneNumber = `tel:${number}`; }
    else {phoneNumber = `telprompt:${number}`; }
    Linking.openURL(phoneNumber);
 };

  function copydata(value){
    Clipboard.setString(`${value}`,'user@gmail.com')
    ToastAndroid.show(('Copied to Clipboard'), ToastAndroid.SHORT);
  }
  
  function copyemail(value){
    Clipboard.setString(`${value}`,'user@gmail.com')
    ToastAndroid.show(('Copied to Clipboard'), ToastAndroid.SHORT);
  }
  let { dashboard } = props;
  let {  clientProfile,getWorkerVoiceContact,getUdayTranslation } = dashboard;
  let applanguage=clientProfile&&clientProfile.profile&&clientProfile.profile.languageApp?clientProfile.profile.languageApp:null
  

 let title=''
let entertitle=''
let descrription=''
let yourmessage=''
let tollfree=''
let email=''
let submit=''
  if(getUdayTranslation&&getUdayTranslation.length>0){
    getUdayTranslation.map((item,i)=>{
    // subdata=item.name
   if(item&&item.elementKey==='title'){
    title=item
   } 
   else if(item&&item.elementKey==='entertitle'){
    entertitle=item
   }
   
   else if(item&&item.elementKey==='descrription'){
    descrription=item
   }
   else if(item&&item.elementKey==='yourmessage'){
    yourmessage=item
   }

   else if(item&&item.elementKey==='tollfree'){
    tollfree=item
   }

   else if(item&&item.elementKey==='submit'){
    submit=item
   }

  }
    )
   } 

  let usrrnamename=getWorkerVoiceContact&&getWorkerVoiceContact[0]&&getWorkerVoiceContact[0].name?getWorkerVoiceContact[0].name:null
let useremailid=getWorkerVoiceContact&&getWorkerVoiceContact[0]&&getWorkerVoiceContact[0].email?getWorkerVoiceContact[0].email:null
  let myvoicenumber=getWorkerVoiceContact&&getWorkerVoiceContact[0]&&getWorkerVoiceContact[0].contactNumber?getWorkerVoiceContact[0].contactNumber:null

    const navigation = useNavigation();

    const [useshow,setshow]=useState(false)
    const [usedata,setdata]=useState(null)
  const [usecat,setcat]=useState(null)
  const [usetext,settext]=useState('')
  const [usetext1,settext1]=useState('')
  const [usealert,setalert]=useState(false)
  const [usealert1,setalert1]=useState(false)
  
    
    var handleLoginInput=(text)=>{
      settext(text);
      setalert1(false)
    
    }
    var handleLogintitle=(text)=>{
      settext1(text);
      setalert(false)
    }

    let activatesubmit=()=>{

      if(usetext1===''){
        setalert(true)
        ToastAndroid.show(('Please Enter Title'), ToastAndroid.SHORT)
      }
      else if(usetext===''){
        setalert1(true)
        ToastAndroid.show(('Please Enter Description'), ToastAndroid.SHORT)
      }
      
      else{
        let data={"title":usetext1,"desc":usetext}
   
        props.dispatch(dashboardActions.saveWorkerVoice(data,props,navigation));
        ToastAndroid.show(('Ticket successfully submitted'), ToastAndroid.SHORT)
        }
      }
        
  
  return (
    <View style={{flex:1,backgroundColor:'white',}}>

    
          <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}>
            
<View style={{marginTop:16,marginBottom:16,alignSelf:'center',}} >
 
 
                             <Image style={{
                               
                              width:screenWidth*0.9,
                       height:screenHeight*0.238,

                        
                            resizeMode: 'contain'

                          }} source={require('../../Statics/my_voice.png')} />
                        

                     </View>
            <View style={{marginLeft:16,marginRight:16}}>
            <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:16}}>
        <View style={{flexDirection:'row'}}>
        <Image style={{
                                   
                                        width: 56,
                                        height: 56,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,     
                                        borderRadius:100               

                                      }} source={require('../../Statics/phone.png')} />
                                    <View style={{marginLeft:16,paddingTop:4}}>
                                    <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:14 ,width:screenWidth*0.5}} numberOfLines={2} ellipsizeMode={'tail'}>{tollfree&&tollfree.name?tollfree.name:'Toll-free number'}</Text>
                                    <Text style={{fontFamily:'Poppins-Regular',color: '#3D405B',opacity:0.7,fontSize:12}}>{myvoicenumber}</Text>
                                    </View>
                                  
                                  
        </View>

      
        <View style={{flexDirection:'row',marginTop:screenHeight*0.015}}>
        <TouchableOpacity activeOpacity={0.6}  onPress={()=>copydata(myvoicenumber&&myvoicenumber?myvoicenumber:'00000')}>
        <Image style={{
                                   
                                        width:screenWidth*0.075,
                                        height: screenWidth*0.075,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,                    

                                    }} source={require('../../Statics/copy.png')} />
                                    </TouchableOpacity>

                                    <View style={{marginLeft:16}}>
                                    <TouchableOpacity  activeOpacity={0.6} onPress={()=>{dialCall(myvoicenumber&&myvoicenumber?myvoicenumber:'00000')}}>
                                    <Image style={{
                                   
                                   width:screenWidth*0.075,
                                        height: screenWidth*0.075,
                                   resizeMode:'contain',  
                                   alignSelf:'center'  ,                    

                               }} source={require('../../Statics/call.png')} />
                               </TouchableOpacity>
                                    </View>
                                    </View>
    </View>
    <View style={{height:0,borderWidth:.5,borderColor:'#E0E0E0',marginBottom:16}}></View>
    <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:16}}>
        <View style={{flexDirection:'row'}}>
        <Image style={{
                                   
                                        width: 56,
                                        height: 56,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,     
                                        borderRadius:100               

                                      }} source={require('../../Statics/email.png')} />
                                    <View style={{marginLeft:16,paddingTop:4}}>
                                    <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:14,width:screenWidth*0.5}} numberOfLines={2} ellipsizeMode={'tail'}>{email&&email.name?email.name:'Email@gmail.com'}</Text>
                                    <Text style={{fontFamily:'Poppins-Regular',color: '#3D405B',opacity:0.7,fontSize:12,width:screenWidth*0.5}} numberOfLines={2} ellipsizeMode={'tail'}>{useremailid&&useremailid?useremailid:'Email@gmail.com'}</Text>
                                    </View>
                                  
                                  
        </View>

      
        <View style={{flexDirection:'row',marginTop:screenHeight*0.018}}>
        <TouchableOpacity activeOpacity={0.6}  onPress={()=>copyemail(useremailid)}>
        <Image style={{
                                   
                                        width:screenWidth*0.075,
                                        height: screenWidth*0.075,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,                    

                                    }} source={require('../../Statics/copy.png')} />
                                    </TouchableOpacity>

                                    <View style={{marginLeft:16}}>
                                    <TouchableOpacity  activeOpacity={0.6} onPress={()=>openComposer(`${useremailid}`)}>
                                    <Image style={{
                                   
                                   width:screenWidth*0.075,
                                        height: screenWidth*0.075,
                                   resizeMode:'contain',  
                                   alignSelf:'center'  ,                    

                               }} source={require('../../Statics/email_id.png')} />
                               </TouchableOpacity>
                                    </View>
                                    </View>
    </View>
            <Text style={{fontFamily:'Poppins-Medium',fontSize:12,color: '#3D405B',opacity:0.8}}>{title&&title.name?title.name:"Title"} <Text style={{color:'red',fontSize:14}}>*</Text></Text>
            <TextInput
          
           style={{borderColor:usealert?"red":'#E0E0E0',borderWidth:1,marginTop:8,paddingLeft:16,fontFamily:'Poppins-Regular',fontSize:14,color: '#3D405B',borderRadius:4}}
           placeholder={entertitle&&entertitle.name?entertitle.name:"Enter title"}
           onChangeText={(text) => handleLogintitle(text)}
           placeholderTextColor="#9698A6"
      
           />
    
    <View>
 
    </View>
       <Text style={{fontFamily:'Poppins-Medium',fontSize:12,marginTop:16,color:'#3D405B',opacity:0.8}}>{descrription&&descrription.name?descrription.name:'Description'} <Text style={{color:'red',fontSize:14}}>*</Text></Text>
            <TextInput
           style={{borderColor:usealert1?"red":'#E0E0E0',fontSize:14,borderWidth:1,paddingLeft:16,height:120,paddingRight:16,marginTop:8,fontFamily:'Poppins-Regular',textAlignVertical:'top',color: '#3D405B',borderRadius:4}}
           placeholder={yourmessage&&yourmessage.name?yourmessage.name:'Enter your message'}   onChangeText={(text) => handleLoginInput(text)}
           multiline
           placeholderTextColor="#9698A6"
           />     
            </View> 
            < TouchableOpacity activeOpacity={0.6} onPress={()=>activatesubmit()} >
            <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{alignItems:'center',height:48,marginTop:24,borderRadius:4,marginLeft:16,marginRight:16,marginBottom:16}}>
   

    <View style={{}}>
        <Text style={{color:'white',fontSize:14,fontFamily:'Poppins-Medium',paddingTop:14}}>
          {submit&&submit.name?submit.name:'SUBMIT'}
        </Text>
</View>
</LinearGradient >
</TouchableOpacity>
 
    
            </ScrollView>
        
        </View>
  )
}



function mapStateToProps (state) {
    const { dashboard } = state;
           return {
          dashboard
      }
};
 
export default connect(mapStateToProps)(Workervoice);
