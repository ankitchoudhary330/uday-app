


import React,{useEffect} from 'react'
import {
  Platform, StyleSheet, View, Text, StatusBar,BackHandler,
  Image, TouchableOpacity, Alert, Dimensions,SafeAreaView
} from 'react-native';
import {useTranslation} from 'react-i18next';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { profileActions, dashboardActions } from '../_actions';
function Splash(props) {

  const {t, i18n} = useTranslation();
  useEffect(() => { 
    let data=i18n

    props.dispatch(dashboardActions.getClientProfile(data));
    

  }, [] )



  return (
  <View style={{flex:1,backgroundColor:'white'}}>
      <LinearGradient colors={["white","white"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
  
    
        {/* <Text style={{fontSize:24,fontFamily:'Poppins-Bold',color: '#3D405B',opacity:0.8}}>UDAY</Text> */}
        <Image style={{width:'50%',resizeMode:'contain',alignSelf:'center',flex:1}} source={require('../Statics/uday_logo1.png')} />
        {/* <Image style={{ width: screenWidth * .55, height: 100, resizeMode: 'contain', marginTop: 16 }} source={require('../images/img-happy+-log.png')} /> */}
    
     

  </View>
  )
}

function mapStateToProps (state) {
  const { dashboard } = state;
         return {
        dashboard
    }
};
 
export default connect(mapStateToProps)(Splash) ;