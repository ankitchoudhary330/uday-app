import React from 'react'
import { View ,Text,Image,TouchableOpacity,Dimensions,BackHandler,StatusBar} from 'react-native'
let screenHeight=Dimensions.get('window').height
import {useTranslation} from 'react-i18next';

import { ScrollView } from 'react-native-gesture-handler';
let screenWidth=Dimensions.get('window').width

import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
  
function Workerannouncementinner(props) {
  const navigation = useNavigation();
  const { t } = useTranslation();
  let {allvalue,items}=props.route.params  
  // console.log("shagsa",allvalue);
  const backall=()=>{
    if ( navigation.canGoBack() )
navigation.goBack();
else
BackHandler.exitApp();
  }
  return (
   

    <View style={{ backgroundColor: 'white', flex: 1 }}>
          <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
      <View style={{ flexDirection: 'row',}}>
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
        <Text style={{ fontSize:  screenWidth*0.050, marginTop: 16, color: 'white',marginLeft:16, fontFamily: 'Poppins-SemiBold' }}>{items&&items.heading?items.heading:''}</Text>
      </View>
      </LinearGradient>
     
<ScrollView>
<View style={{margin:16}}>
<Text  style={{   fontFamily:'Poppins-SemiBold',color:'#3D405B',fontSize:18}}>{allvalue&&allvalue.title?allvalue.title:null}</Text>
<Text  style={{   fontFamily:'Poppins-Regular',color:'#3D405B',fontSize:14,marginTop:16,opacity:0.7}}>{allvalue&&allvalue.desc?allvalue.desc:null}</Text>

</View>

</ScrollView>
   </View>
  )
}

export default Workerannouncementinner