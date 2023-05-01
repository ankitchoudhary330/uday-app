import React,{useState} from 'react'
import { View ,Text,Dimensions,Image,TouchableOpacity,BackHandler,StatusBar,Modal,ActivityIndicator,ScrollView} from 'react-native'
let screenHeight=Dimensions.get('window').height
let screenWidth=Dimensions.get('window').width
import {useTranslation} from 'react-i18next';
import { useEffect } from 'react';
import { connect } from 'react-redux';

import Spinner from 'react-native-loading-spinner-overlay';
import { profileActions, dashboardActions } from '../../_actions';
import {useNavigation} from '@react-navigation/native';
// import { ScrollView } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import ImageViewer from 'react-native-image-zoom-viewer';
import moment from 'moment';


function Photogallery(props) {
    const navigation = useNavigation();
    const {t} = useTranslation();

    const [onphotoselect,setshow]=useState(false)
    
    const [Photovalue,setPhoto]=useState('')
    
    useEffect(()=>{
      props.dispatch(dashboardActions.getWorkerGallery());
  },[])
  let {dashboard}=props
let {getWorkerGallery,loadinggall}=dashboard

const backall=()=>{
    if ( navigation.canGoBack() )
navigation.goBack();
else
BackHandler.exitApp();
}

 let dataall=[]
if (getWorkerGallery&&getWorkerGallery.length>0){
  getWorkerGallery.map((item,index)=>{
    if(item&&item.imageLinkV2===Photovalue){
    dataall.push({url:item&&item.imageLinkV2})
    }

})

}

const onimagezoom=(value)=>{
  setshow(true)

setPhoto([{url:value}])
}
let {heading,nodata}=props.route.params


  return (
    <View style={{flex:1,backgroundColor:'white'}}>
       
                      <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
  <View style={{flex:1 ,backgroundColor:"white"}}>
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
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
    <Text style={{fontSize: screenWidth*0.050,marginTop:16,marginLeft:16,color:'white',fontFamily:'Poppins-SemiBold'}}>{heading&&heading?heading:''}</Text>
    </View>
    </LinearGradient>
   
    {onphotoselect?


    
    <View >
        
    <Modal   visible={onphotoselect} transparent={true} onRequestClose={() => {
        
       setshow(false)
        }} >
    < TouchableOpacity activeOpacity={0.6} onPress={() => setshow(false)}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenHeight * 0.04,
                                        height: screenHeight * 0.04,
                                        margin: 16, resizeMode: 'contain',

                                    }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
                                </TouchableOpacity>
        <ImageViewer imageUrls={Photovalue}  enableImageZoom={true} backgroundColor={'white'}  enableSwipeDown={true}  onSwipeDown={() => {
             setshow(false)
              
            }}/>
            
    </Modal>
    </View>
    :
<>
    {loadinggall?
      <View style={{flex:1}}>
        <View style={{flex:0.5,justifyContent:'flex-end'}}>
        <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
        </View>
        </View>:
    <ScrollView showsVerticalScrollIndicator={false}>
    {/* <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:16,backgroundColor:'white'}}> */}

{getWorkerGallery&&getWorkerGallery.length>0?
getWorkerGallery.map((item,index)=>
<View>
<View style={{}}>
<Text style={{paddingLeft:screenWidth*0.042,paddingTop:screenWidth*0.042}}>
  {(moment(item&&item.createdAt).format("DD-MMMM-YYYY"))}
</Text>
<TouchableOpacity activeOpacity={0.6} onPress={()=> onimagezoom(item&&item.imageLinkV2?item.imageLinkV2:null)}>

<Image style={{
                                      
                                 
                                      width: screenWidth*0.2,
                                      height: screenWidth*0.2,
                                      // resizeMode:'stretch',
                                    // borderRadius:4,
                                      marginTop:screenWidth*0.038,
                                      marginLeft: screenWidth*0.038,
                               

                                  }} source={{uri:item&&item.imageLinkV2?item.imageLinkV2:null}} />

</TouchableOpacity>
</View>

</View>
):<>{loadinggall?null
  :<Text style={{ fontFamily: "Poppins-Medium", margin: 16, marginLeft:screenWidth*0.38,color: loadinggall?"white":'#3D405B',opacity:0.8,fontSize:14}}>{nodata&&nodata.name?nodata.name:'No Data Found'}</Text>}
  </>
}
{/* </View> */}
   

</ScrollView>
     }
     </>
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
export default connect(mapStateToProps)(Photogallery);
