import React from 'react'
import { View ,Text,Image, Dimensions,TouchableOpacity,Linking,BackHandler,StatusBar,ToastAndroid,ActivityIndicator} from 'react-native'

let screenHeight=Dimensions.get('window').height
let screenWidth=Dimensions.get('window').width
import {useTranslation} from 'react-i18next';
import { profileActions, dashboardActions } from '../../_actions';
import { useEffect } from 'react';

import { connect } from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Spinner from 'react-native-loading-spinner-overlay';
import Clipboard from '@react-native-clipboard/clipboard';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native-gesture-handler';

const dialCall = (number) => {
    let phoneNumber = '';
    if (Platform.OS === 'android') { phoneNumber = `tel:${number}`; }
    else {phoneNumber = `telprompt:${number}`; }
    Linking.openURL(phoneNumber);
 };
function Workeremgcontact(props) {
    const navigation = useNavigation();
    const {t} = useTranslation();
   
   
  
    useEffect(()=>{
        props.dispatch(dashboardActions.getWorkerContacts());


    },[])
    let {dashboard}=props
    let {getWorkerContacts,loadingEmg}=dashboard
  //  console.log(getWorkerContacts);
    const backall=()=>{
        if ( navigation.canGoBack() )
    navigation.goBack();
  else
    BackHandler.exitApp();
  }


   
  function copydata(value){
    Clipboard.setString(`${value}`,'000000000')
    ToastAndroid.show(('Copied to Clipboard'), ToastAndroid.SHORT);
  }
  let {heading,nodata}=props.route.params

  return (
    <View style={{flex:1,backgroundColor:'white'}}>
          
                       <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
   <View style={{backgroundColor:"white",flex:1}}>
   <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  >
     <View style={{flexDirection:'row'}}>
           <View >
                                < TouchableOpacity  activeOpacity={0.6} onPress={() => backall()}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenHeight * 0.04,
                                        height: screenHeight * 0.04,
                                        margin: 16, resizeMode: 'contain',

                                    }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
                                </TouchableOpacity>

                            </View>
    <Text style={{fontSize: screenWidth*0.050,marginTop:16,marginLeft:16,color:'white',fontFamily:'Poppins-SemiBold'}}>{heading&&heading?heading:''}</Text>
    </View>
    </LinearGradient>
   
    {loadingEmg?
  <View style={{flex:1}}>
    <View style={{flex:0.5,justifyContent:'flex-end'}}>
    <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
    </View>
    </View>:
    <ScrollView showsVerticalScrollIndicator={false}>
    {getWorkerContacts&&getWorkerContacts.length>0?
    getWorkerContacts.map((item,index)=>
 

<View style={{marginLeft:16,marginRight:16,marginTop:16}}>
   

    <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:16}}>
        <View style={{flexDirection:'row'}}>
            
        <Image style={{
                                   
                                        width: 56,
                                        height: 56,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,     
                                        borderRadius:100               

                                    }} source={{uri:item&&item.imageLinkV2?item.imageLinkV2:null}} />
                                    <View style={{marginLeft:16,paddingTop:6}}>
                                    <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.035,width:screenWidth*0.45}}ellipsizeMode={'tail'} numberOfLines={3}>{item&&item.name?item.name:null}</Text>
                                    <Text style={{fontFamily:'Poppins-Regular',color: '#3D405B',opacity:0.7,fontSize:12}}>{item&&item.number?item.number:null}</Text>
                                    </View>
                                  
                                  
        </View>

      
        <View style={{flexDirection:'row',marginTop:screenHeight*0.018}}>
        <TouchableOpacity activeOpacity={0.6}  onPress={()=>copydata(item&&item.number?item.number:'00000000')}>
        <Image style={{
                                   
                                        width:screenWidth*0.075,
                                        height: screenWidth*0.075,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,                    

                                    }} source={require('../../Statics/copy.png')} />
                                    </TouchableOpacity>

                                    <View style={{marginLeft:16}}>
                                    <TouchableOpacity  activeOpacity={0.6} onPress={()=>{dialCall(item&&item.number?item.number:'00000')}}>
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
   
    <View style={{height:0,borderWidth:0.5,borderColor:'#E0E0E0'}}></View>
</View>


):<>{loadingEmg?null
    :<Text style={{ fontFamily: "Poppins-Medium", margin: 16, marginLeft:screenWidth*0.38,color: loadingEmg?"white":'#3D405B',opacity:0.8,fontSize:14}}>{nodata&&nodata.name?nodata.name:'No Data Found'}</Text>}
    </>
  }


</ScrollView>
}

   </View>
   </View>
  )
}
function mapStateToProps (state) {
    const { dashboard } = state;
           return {
          dashboard
      }
};
export default connect(mapStateToProps)(Workeremgcontact);
