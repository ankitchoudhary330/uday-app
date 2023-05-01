import React,{useEffect} from 'react'
import { View ,Text,Image, Dimensions,TouchableOpacity,Linking,  ToastAndroid,StatusBar,
  Platform,BackHandler,PermissionsAndroid,Alert, ActivityIndicator} from 'react-native'
import { connect } from 'react-redux';
// import { Tooltip, Text } from 'react-native-elements'; 
let screenHeight=Dimensions.get('window').height
let screenWidth=Dimensions.get('window').width
import {useTranslation} from 'react-i18next';

import Spinner from 'react-native-loading-spinner-overlay';


import LinearGradient from 'react-native-linear-gradient';

import {useNavigation} from '@react-navigation/native';
import { profileActions, dashboardActions } from '../../_actions';
import Clipboard from '@react-native-clipboard/clipboard';
import { ScrollView } from 'react-native-gesture-handler';
import RNFetchBlob from "rn-fetch-blob";


const dialCall = (number) => {
    let phoneNumber = '';
    if (Platform.OS === 'android') { phoneNumber = `tel:${number}`; }
    else {phoneNumber = `telprompt:${number}`; }
    Linking.openURL(phoneNumber);
 };
function Posh(props) {
    const navigation = useNavigation();
    const {t, i18n} = useTranslation();
    useEffect(()=>{
        props.dispatch(dashboardActions.getWorkerPosh());
        let data=i18n
        props.dispatch(dashboardActions.getClientProfile(data));
    },[])
    let {dashboard}=props
  let {clientProfile,getWorkerPosh,loadingPosh}=dashboard

  

// console.log(getWorkerPosh);
  

  let applanguage=clientProfile&&clientProfile.profile&&clientProfile.profile.languageApp?clientProfile.profile.languageApp:null
  


const actualDownload = (item) => {
  const { dirs } = RNFetchBlob.fs;
// const datalink=item&&item.pdfLink



let datalink=''
// const datalink=('http://') + (item&&item.link)
let newdata=item&&item.pdfLink
let che='htt://hhhhhh.pdf'
if (!/^https?:\/\//i.test(newdata) ){
  datalink = 'http://' + (newdata)
  ToastAndroid.show(('The PDF file is corrupt and cannot be opened'), ToastAndroid.SHORT)
}
else{
  // console.log("nbhbh");
  datalink=newdata
}
// console.log(datalink);
 RNFetchBlob.config({
   fileCache: true,
   addAndroidDownloads: {
   useDownloadManager: true,
   notification: true,
   mediaScannable: true,
   mime: 'application/pdf',
mediaScannable: true,
 title: `${item.name}.pdf`,
    path: `${dirs.DownloadDir}/${item.name}.pdf`,
    },
 })
 .fetch('GET', datalink, {})
    .then((res) => {
     
      
      ToastAndroid.show(('PDF file dowloaded successfully'), ToastAndroid.SHORT)

    })
    .catch((e) => {
      // console.log(e)
    });
}
const handleDownload = async(item) => {
 try {
     const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
     if (granted === PermissionsAndroid.RESULTS.GRANTED) {
       actualDownload(item);
     } else {
      ToastAndroid.show(('Permission Denied! You need to give storage permission to download the file'), ToastAndroid.SHORT)
     }
   } catch (err) {
     console.warn(err);
   } 
}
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
let {heading,nodata,download}=props.route.params

  return (
    <View style={{flex:1,backgroundColor:'white'}}>
       
                   <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
    <View style={{backgroundColor:"white",flex:1}}>
    <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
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

  {loadingPosh?
  <View style={{flex:1}}>
    <View style={{flex:0.5,justifyContent:'flex-end'}}>
    <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
    </View>
    </View>
    :
<ScrollView showsVerticalScrollIndicator={false}>
<>

<View style={{marginTop:16,marginBottom:0,alignSelf:'center'}} >
                             

<Image style={{
                               
                               width:screenWidth*0.9,
                               height:screenHeight*0.238,
        
                                   //    margin: 16,
                                    resizeMode: 'contain'

                                 }} source={require('../../Statics/posh.png')} />
                           </View>


   {getWorkerPosh&&getWorkerPosh.length>0?
   getWorkerPosh.map((item,index)=>

<View style={{marginLeft:16,marginRight:16,marginTop:16}}>
<View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:0}}>
        <View style={{flexDirection:'row'}}>
        <Image style={{
                                   
                                        width: 56,
                                        height: 56,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,  
                                        borderRadius:100                  

                                      }} source={{uri:item&&item.imageLink?item.imageLink:null}} />
                                    <View style={{marginLeft:16,paddingTop:4}}>
                                    <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:14,textTransform:'capitalize',width:screenWidth*0.5}} ellipsizeMode={'tail'} numberOfLines={2}>{item&&item.NumberTitle?item.NumberTitle:null}</Text>
                                    <Text style={{fontFamily:'Poppins-Regular',color: '#3D405B',opacity:0.7,fontSize:12}}>{item&&item.poshContactNumber?item.poshContactNumber:null}</Text>
                                    </View>
                                  
                                  
        </View>

      
        <View style={{flexDirection:'row',marginTop:screenHeight*0.01}}>
        <TouchableOpacity  activeOpacity={0.6} onPress={()=>copydata(item&&item.poshContactNumber?item.poshContactNumber:'000000000')}>
          {/* Clipboard.setString(item&&item.poshContactNumber?item.poshContactNumber:null)}> */}
        <Image style={{
                                   
                                        width:screenWidth*0.075,
                                        height: screenWidth*0.075,
                                        resizeMode:'contain',  
                                        alignSelf:'center'  ,                    

                                    }} source={require('../../Statics/copy.png')} />
                                    </TouchableOpacity>

                                    <View style={{marginLeft:16}}>
                                    <TouchableOpacity  activeOpacity={0.6}  onPress={()=>{dialCall(item&&item.poshContactNumber?item.poshContactNumber:'0000')}}>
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
   <View style={{height:0,borderWidth:.5,marginTop:16,borderColor:'#E0E0E0'}}></View>
   {/* <View style={{height:screenHeight*0.2,borderColor:'white',marginTop:16,borderRadius:15}}> */}






</View>

 



):null}
  {getWorkerPosh&&getWorkerPosh.length>0?
   getWorkerPosh.map((item,index)=>

<View style={{width:screenWidth*1, flexDirection:'row'}}>
  <View style={{marginTop:16,marginLeft:8}}>
  <Image style={{
                                      
                                   
                                        width: screenWidth*0.22,
                                        height: screenWidth*0.25,
                                        resizeMode:'contain',
                                   
                                        // marginLeft: screenWidth*0.038,
                                        // margin:16,
                                                    //  borderRadius:100

                                    }} source={require('../../Statics/pdf.png')} />
  </View>
<View style={{marginTop:16,marginLeft:8,marginBottom:16,paddingTop:2}}>
<Text  style={{     fontFamily:'Poppins-Medium',color:'#3D405B',fontSize:14,textTransform:'capitalize',width:screenWidth*0.7}}numberOfLines={2} ellipsizeMode={'tail'}>{item&&item.name}</Text>
{/* <Text  style={{    fontFamily:'Poppins-Regular',color:'#3D405B',opacity:0.6,fontSize:12}} >24 Sep 2022, 03:02 PM</Text> */}
<View style={{flexDirection:'row',marginTop:screenWidth*0.019}}>

      <TouchableOpacity activeOpacity={0.6} onPress={()=>handleDownload(item)}>

      <View style={{paddingTop:screenHeight*0.012,paddingBottom:screenHeight*0.012,borderColor:"#E0E0E0",borderWidth:0,backgroundColor:'#eceff1',borderRadius:50,marginRight:screenWidth*0.019,paddingLeft:screenHeight*0.012,flexDirection:'row'}}>
      <Image style={{
                                      
                                   
                                      width: screenWidth*0.03,
                                      height:screenHeight*0.03,
                                    //   resizeMode:'contain',
                                 marginLeft:screenWidth*0.02,
                                 marginRight:screenWidth*0.02
                                      // marginLeft: screenWidth*0.038,
                                      // margin:16,
                                                  //  borderRadius:100

                                  }} source={require('../../Statics/download.png')} />
<Text style={{alignSelf:"center",paddingRight:screenWidth*0.04,fontSize:12,fontFamily:'Poppins-Medium',color:'#3D405B'}}>{download&&download.name?download.name:'Download'}</Text>
      </View>
      </TouchableOpacity>
</View>
</View>
</View>
):<>{loadingPosh?null
  :<Text style={{ fontFamily: "Poppins-Medium", margin: 16, marginLeft:screenWidth*0.38,color: loadingPosh?'white':'#3D405B',opacity:0.8,fontSize:14}}>{nodata&&nodata.name?nodata.name:"No Data Found"}</Text>}
  </>}
</>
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
export default connect(mapStateToProps)(Posh);

