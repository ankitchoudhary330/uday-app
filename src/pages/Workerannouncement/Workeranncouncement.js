import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions,BackHandler, StatusBar,ActivityIndicator} from 'react-native'
let screenHeight = Dimensions.get('window').height
import { useTranslation } from 'react-i18next';
let screenWidth = Dimensions.get('window').width

import { profileActions, dashboardActions } from '../../_actions';
import Spinner from 'react-native-loading-spinner-overlay';
import { connect } from 'react-redux';
import { ScrollView } from 'react-native-gesture-handler';

import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
function Workeranncouncement(props) {
  const navigation = useNavigation();
  const { t } = useTranslation();
  useEffect(() => {
let {applanguage,heading,nodata}=props.route.params
// console.log(applanguage,heading,nodata);
    let data = { "lang": applanguage&&applanguage?applanguage:"ENGLISH" }
    props.dispatch(dashboardActions.getWorkerAnnouncement(data));


  }, [])
  let { dashboard } = props
  let { getWorkerAnnouncement, loadingannounce } = dashboard
  const datanext = (allvalue) => {

    navigation.navigate('Workerannouncementinner', {allvalue,heading})

  }
  const backall=()=>{
    if ( navigation.canGoBack() )
navigation.goBack();
else
BackHandler.exitApp();
}
let {heading,nodata}=props.route.params

  return (
    <View style={{flex:1}}>
        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}   barStyle="light-content" />
  </LinearGradient >
   
      <View style={{ backgroundColor: 'white', flex: 1 }}>
      <LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
        <View style={{ flexDirection: 'row', }}>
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
          <Text style={{ fontSize: screenWidth*0.050, marginTop: 16, marginLeft:16,color: 'white', fontFamily: 'Poppins-SemiBold' }}>{heading&&heading?heading:''}</Text>
        </View>
        </LinearGradient>
        {loadingannounce?
        <View style={{flex:1}}>
    <View style={{flex:0.5,justifyContent:'flex-end'}}>
    <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
    </View>
    </View>
    :

        <ScrollView showsVerticalScrollIndicator={false}>
<View style={{marginTop:8,marginBottom:8}}>
          {getWorkerAnnouncement && getWorkerAnnouncement.length > 0 ?
            getWorkerAnnouncement.slice(0).reverse().map((item, index) =>

              <>

                {item && item.announcements.length > 0 ?
                  item.announcements.map((value, index) =>
                    <TouchableOpacity activeOpacity={0.6} onPress={() => datanext(value)}>
                      <View style={{ borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 15, marginTop:8,marginBottom:8 ,marginLeft:16,marginRight:16,flexDirection:'row',}}>
                     <View style={{paddingTop:16,paddingLeft:16,}}>
                     <Image style={{
                                
                             
                                width: screenWidth*0.2,
                                height: screenWidth*0.2,
                              //   resizeMode:'contain',
                       
                                // marginLeft: screenWidth*0.038,
                                // margin:16,
                                            //  borderRadius:100

                            }} source={require('../../Statics/company.png')} />
                     </View>
                 
                     <View style={{padding:16,width:'70%'}}>
                            <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#3D405B', fontSize: 14 }} numberOfLines={2}>{value&&value.title?value.title:null}</Text>
                            <Text style={{ fontFamily: 'Poppins-Regular', color: '#3D405B', fontSize: 12,opacity:0.7,paddingTop:4}} numberOfLines={4}>{value&&value.desc?value.desc:null}</Text>
                            <Text style={{ fontFamily: 'Poppins-Regular', color: '#3D405B', opacity: 0.7, fontSize:12,paddingTop:10 }} >{item&&item.dateV2?item.dateV2:"24 sep 2022, 03:02 PM"}</Text>
                            </View>
                        </View>
                 
                    </TouchableOpacity>
                  ) : null
                }
              </>
            ) :<>{loadingannounce?null
              :<Text style={{ fontFamily: "Poppins-Medium", margin: 16, alignSelf: 'center' ,color:loadingannounce?'white':'#3D405B',opacity:0.8}}>{nodata&&nodata.name?nodata.name:'No Data Found'}</Text>}
              </>}
            </View>
        </ScrollView>
}
      </View>
    </View>
  )
}


function mapStateToProps(state) {
  const { dashboard } = state;
  return {
    dashboard
  }
};
export default connect(mapStateToProps)(Workeranncouncement);