import React,{useState,useEffect} from 'react'
import { View ,Image,Text,TouchableOpacity,Dimensions,StatusBar,StyleSheet,PermissionsAndroid,ToastAndroid,ScrollView, AlertLinking,BackHandler} from 'react-native'
let screenHeight=Dimensions.get('window').height
let screenWidth=Dimensions.get('window').width
import {useTranslation} from 'react-i18next';


import { profileActions, dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Spinner from 'react-native-loading-spinner-overlay';

import {useNavigation} from '@react-navigation/native';
import RNFetchBlob from "rn-fetch-blob";


// import { CameraRoll, Platform } from "react-native";
function Workertraining(props) {
      const navigation = useNavigation();
      const {t} = useTranslation();
    
    useEffect(()=>{
      props.dispatch(dashboardActions.getWorkerTraining());
  },[])
  let {dashboard}=props
  let {getWorkerTraining,loading }=dashboard

  // console.log("       loading: false",getWorkerTraining);
 let [videoe,useVideo]=useState(false)



const actualDownload = (item) => {
  const { dirs } = RNFetchBlob.fs;
  let datalink=''
// const datalink=('http://') + (item&&item.link)
let newdata=item&&item.link
let che='htt://hhhhhh.pdf'
if (!/^https?:\/\//i.test(newdata) ){
  datalink = 'http://' + (newdata)
  ToastAndroid.show(('The PDF file is corrupt and cannot be opened'), ToastAndroid.SHORT)
}
else{
  // console.log("nbhbh");
  datalink=newdata
}
// console.log(datalink,"datalink"); 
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
      console.log(e)
    });
}
const nextplayer=(value)=>{
  if(value&&value.youTubelink===true){
    let valueall=value&&value.link
    navigation.navigate('Videoexpe',valueall)
  }
  

 else{ navigation.navigate('Videoplayername',value&&value.link)}
}
const handleDownload = async(item) => {
 try {
     const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
     if (granted === PermissionsAndroid.RESULTS.GRANTED) {
       actualDownload(item);
     } else {
    
       ToastAndroid.show(t('Permission Denied! You need to give storage permission to download the file'), ToastAndroid.SHORT)

     }
   } catch (err) {
     console.warn(err);
   } 
}

 let pdfc=()=>{
useVideo(true)
}
let vides=()=>{
  useVideo(false)
}
const backall=()=>{
      if ( navigation.canGoBack() )
  navigation.goBack();
else
  BackHandler.exitApp();
}
const linkall='https://www.w3schools.com/html/mov_bbb.mp4'
let {heading,video,pdf,nodata}=props.route.params

  return (

      <View style={{flex:1,backgroundColor:'white'}}>
            <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}     barStyle="light-content"/>
  </LinearGradient >
              <Spinner
                     animation={"slide"}
                     visible={loading}
                />


  <View style={{backgroundColor:"white",flex:1}}>
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
  <View style={{flexDirection:'row'}}>
           <View >
                                < TouchableOpacity activeOpacity={0.6} onPress={() => backall()}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenHeight * 0.04,
                                        height: screenHeight * 0.04,
                                        margin: 16, resizeMode: 'contain',

                                    }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
                                </TouchableOpacity>

                            </View>
    <Text style={{fontSize: screenWidth*0.050, marginTop: 16,marginLeft:16, color: 'white', fontFamily: 'Poppins-SemiBold'}}>{heading&&heading?heading:''}</Text>
    </View>
</LinearGradient>

<View style={{flexDirection:'row',marginTop:16,marginBottom:16}}>
  <TouchableOpacity activeOpacity={0.6} onPress={()=>vides()}>
  <LinearGradient  colors={videoe?["white","white"]:["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} style={{paddingTop:screenHeight*0.014,paddingBottom:screenHeight*0.014,backgroundColor:videoe?'white':'#009688',width:screenHeight*0.12,borderColor:"#E0E0E0",borderWidth:videoe?1:0,borderRadius:50,marginLeft:screenWidth*0.038,marginRight:screenWidth*0.019}} >
<View style={{}}>
<Text style={{color:'white',alignSelf:"center",fontSize:12,fontFamily:'Poppins-Medium',color:videoe?'#3D405B':'white',}}>{video&&video.name?video.name:'Video'}</Text>
      </View>
      </LinearGradient>
      </TouchableOpacity>

<TouchableOpacity activeOpacity={0.6} onPress={()=>pdfc()}>
<LinearGradient colors={videoe?["#00BCD4","#1DE9B6"]:["white","white"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} style={{paddingTop:screenHeight*0.014,paddingBottom:screenHeight*0.014,backgroundColor:videoe?'#009688':"white",borderColor:"#E0E0E0",borderWidth:videoe?0:1,width:screenHeight*0.12,borderRadius:50,marginLeft:screenWidth*0.019,marginRight:screenWidth*0.019}}>
<View style={{}}>
<Text style={{color:'white',alignSelf:"center",fontSize:12,fontFamily:'Poppins-Medium',color:videoe?'white':'#3D405B',}}>{pdf&&pdf.name?pdf.name:'PDF'}</Text>
      </View>
      </LinearGradient>
      </TouchableOpacity>
      </View>

<ScrollView showsVerticalScrollIndicator={false}>
<>

{videoe?
<>


<View>
      
 {getWorkerTraining &&getWorkerTraining.length>0?
getWorkerTraining.map((item,index)=>
 

<View>
      {item.category==="pdf"?
            
//     <View style={{height:screenHeight*0.2,borderColor:'white',margin:16,borderRadius:15}}>
  <View style={{width:screenWidth*1, flexDirection:'row',marginTop:0,}}>
  <View style={{width:screenWidth*0.25,paddingTop:0,paddingBottom:screenHeight*0.032}}>
  <Image style={{
                                      
                                   
                                        width: screenWidth*0.25,
                                        height: screenWidth*0.25,
                                        resizeMode:'contain',

                                        // marginLeft: screenWidth*0.038,
                                        // margin:16,
                                                    //  borderRadius:100

                                    }} source={require('../../Statics/pdf.png')} />
  </View>
<View style={{width:screenWidth*0.60}}>
<Text  style={{    marginLeft:screenWidth*0.038,paddingBottom:0, fontFamily:'Poppins-SemiBold',color:'#3D405B',fontSize:14,}}numberOfLines={2}>{item&&item.name}</Text>
<Text  style={{    marginLeft:screenWidth*0.038, fontFamily:'Poppins-Regular',color:'#3D405B',opacity:0.7,fontSize:12}} >{item&&item.dateV2?item.dateV2:null}</Text>
<View style={{flexDirection:'row',marginTop:screenWidth*0.019}}>
{/* <View style={{paddingTop:screenHeight*0.012,paddingBottom:screenHeight*0.012,borderColor:"#E0E0E0",borderWidth:1,width:screenHeight*0.12,borderRadius:50,marginLeft:screenWidth*0.019,marginRight:screenWidth*0.019}}>
<Text style={{color:'white',alignSelf:"center",fontSize:RFValue(12),fontFamily:'Poppins-Medium',fontFamily:'Poppins-Medium',color:'#3D405B',opacity:0.6}}>Open</Text>
      </View> */}
       <TouchableOpacity activeOpacity={0.6} onPress={()=>handleDownload(item)}>

<View style={{ marginLeft:screenWidth*0.034,paddingTop:screenHeight*0.012,paddingBottom:screenHeight*0.012,borderWidth:0,backgroundColor:'#eceff1',borderRadius:50,marginRight:screenWidth*0.019,flexDirection:'row',}}>
<Image style={{
                                
                             
                                width: screenWidth*0.03,
                                height:screenHeight*0.03,
                              //   resizeMode:'contain',
                           marginLeft:screenWidth*0.04,
                           marginRight:screenWidth*0.02
                                // marginLeft: screenWidth*0.038,
                                // margin:16,
                                            //  borderRadius:100

                            }} source={require('../../Statics/download.png')} />
<Text style={{alignSelf:"center",fontSize:12,fontFamily:'Poppins-Medium',color:'#3D405B',paddingRight:screenWidth*0.04,}}>Download</Text>
</View>
</TouchableOpacity>
</View>
</View>
</View>


// </View>
: null
}
</View>

): <>
{loading?null
:<Text style={{ fontFamily: "Poppins-Medium", margin: 16, alignSelf: 'center' ,color: '#3D405B',opacity:0.8}}>{nodata&&nodata.name?nodata.name:'No Data Found'}</Text>}
</>}
</View>
      
    </>
      : 
    
       <View>
          
             <>
              {getWorkerTraining &&getWorkerTraining.length>0?
getWorkerTraining.map((item,index)=>

<>
{item.category==="video"?
<View style={{marginTop:0}}>
      
    

      <View style={{marginRight:16,marginLeft:16,}}>
           
      <Image style={{
                                   
                                   width:'100%',
                                   height: 200,
                                  //  resizeMode:'contain',  
                                  //  alignSelf:'center'  ,  
                                  //  borderRadius:100                  

                                 }} source={{uri:item&&item.thumbnailLink?item.thumbnailLink:null}} />
                                 <TouchableOpacity activeOpacity={0.6} style={{  marginTop:-120,}} onPress={()=>nextplayer(item)}>
                                  
                          <Image style={{
                                
                             
                                width: 40,
                                height:40,
                                alignSelf:'center',
                              //   resizeMode:'contain',
                        // marginTop:-120,
                                // marginLeft: screenWidth*0.038,
                                // margin:16,
                                             borderRadius:100

                            }} source={require('../../Statics/play.png')} />   
                            </TouchableOpacity>    
      </View>
      <View style={{width:screenWidth*0.60,marginTop:80}}>
<Text  style={{    marginLeft:screenWidth*0.038,marginTop:screenWidth*0.038, fontFamily:'Poppins-SemiBold',color:'#3D405B',fontSize:14}}numberOfLines={2}>{item&&item.name}</Text>
<Text  style={{    marginLeft:screenWidth*0.038,marginTop:0, fontFamily:'Poppins-Regular',color:'#3D405B',opacity:0.7,fontSize:12}} >{item&&item.dateV2?item.dateV2:null}</Text>
<View style={{flexDirection:'row',marginTop:screenWidth*0.019}}>

     
</View>
</View>

      </View>
      : null}
      </>
):  <>{loading?null
  :<Text style={{ fontFamily: "Poppins-Medium", margin: 16, alignSelf: 'center' ,color: '#3D405B',opacity:0.8}}>{nodata&&nodata.name?nodata.name:'No Data Found'}</Text>}
  </>}
   </>


      </View>
     
}


      </>
      </ScrollView>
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
  export default connect(mapStateToProps)(Workertraining);
  