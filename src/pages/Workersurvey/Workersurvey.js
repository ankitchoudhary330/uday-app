import React, { useEffect } from 'react'
import { View,TouchableOpacity,Image,Dimensions ,Text,Linking,BackHandler,StatusBar,ActivityIndicator} from 'react-native'
import { ScrollView } from 'react-native-gesture-handler';
import {useTranslation} from 'react-i18next';
let screenHeight=Dimensions.get('window').height
import { profileActions, dashboardActions } from '../../_actions';
let screenWidth=Dimensions.get('window').width
import { connect } from 'react-redux';
import moment from 'moment';
import Spinner from 'react-native-loading-spinner-overlay';

import {useNavigation} from '@react-navigation/native';
import { WebView } from 'react-native-webview';
import LinearGradient from 'react-native-linear-gradient';

function Workersurvey(props) {
      const navigation = useNavigation();
      const {t} = useTranslation();

      useEffect(() => { 
  
            props.dispatch(dashboardActions.getWorkerSurveyListTestwithScore());
          }, [] )

          let {dashboard}=props
let {getWorkerSurveyListTestwithScore,loadingSurvey}=dashboard
const takesurveypage=(value)=>{
      navigation.navigate("WorkerWeb",value)
      // Linking.openURL(value)
}

const backall=()=>{
      if ( navigation.canGoBack() )
  navigation.goBack();
else
  BackHandler.exitApp();
}
let {heading,nodata}=props.route.params


  return (
  
   <View style={{flex:1,backgroundColor:'white'}}>
        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content"  />
  </LinearGradient >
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
    <Text style={{fontSize: screenWidth*0.050,marginTop:16,marginLeft:16,color:'white',fontFamily:'Poppins-SemiBold'}}>{heading&&heading?heading:''}</Text>
    </View>
    </LinearGradient>
  {loadingSurvey?
  <View style={{flex:1}}>
    <View style={{flex:0.5,justifyContent:'flex-end'}}>
    <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
    </View>
    </View>
    :
      <ScrollView  showsVerticalScrollIndicator={false}>
     
    
 
<View style={{marginTop:8}}>
    {getWorkerSurveyListTestwithScore&&getWorkerSurveyListTestwithScore.list.length > 0 ?
  getWorkerSurveyListTestwithScore.list.slice(0).reverse().map((item,index)=>


    <View style={{borderWidth:1,borderColor:'#E0E0E0',marginTop:8,marginRight:16,marginLeft:16,marginBottom:8,borderRadius:15}}>
  <View style={{width:screenWidth*1, flexDirection:'row'}}>
  <View style={{}}>
 
  </View>



<View style={{width:screenWidth*0.60,marginLeft:8}}>
<Text  style={{    fontSize:16, marginLeft:16,marginTop:16, fontFamily:'Poppins-SemiBold',color:'#3D405B',}}numberOfLines={1}>{item&&item.surveyId&&item.surveyId.name?item.surveyId.name:null}</Text>

<Text  style={{   fontSize:14, marginLeft:16,marginTop:0, fontFamily:'Poppins-Regular',color:'#3D405B',opacity:0.6,}} >{item&&item.dateV2?item.dateV2:null}</Text>



{item&&item.surveyId&&item.surveyId.isExpire?
                   
                          <Text style={{   fontSize:14, marginLeft:16,marginTop:8, fontFamily:'Poppins-Bold',color:'#F44336',marginBottom:16}} >SURVEY CLOSED: <Text>{moment.unix(item&&item.surveyId&&item.surveyId.expireTime/1000).format("DD  MMM  YYYY")}</Text></Text>

                          :
                    <View>
                            {moment(moment.unix(item&&item.surveyId&&item.surveyId.expireTime/ 1000).format("YYYY-MM-DD")).isBefore(moment().format("YYYY-MM-DD")) ?
                            
                          <Text style={{   fontSize:14, marginLeft:16,marginTop:8, fontFamily:'Poppins-Bold',color:'#F44336',marginBottom:16}} >SURVEY CLOSED: <Text>{moment.unix(item&&item.surveyId&&item.surveyId.expireTime/1000).format("DD  MMM  YYYY")}</Text></Text>
                              :
                              <TouchableOpacity  activeOpacity={0.6} onPress={()=>takesurveypage(item&&item.codelink)}>
                              <Text style={{   fontSize:14, marginLeft:16,marginTop:8, fontFamily:'Poppins-Bold',color:'#00BCD4',marginBottom:16}} >START SURVEY</Text>
                              </TouchableOpacity>
                            }
                       </View>
                        } 


</View>


</View>

</View>

):<>{loadingSurvey?null
  :<Text style={{ fontFamily: "Poppins-Medium", margin: 16, alignSelf: 'center' ,color: loadingSurvey?'white':'#3D405B',opacity:0.8}}>{nodata&&nodata.name?nodata.name:'No Data Found'}</Text>}
</> } 
</View>

</ScrollView>
}
   </View>
 
  )
}

function mapStateToProps (state) {
      const { dashboard } = state;
             return {
            dashboard
        }
};
export default connect(mapStateToProps)(Workersurvey);