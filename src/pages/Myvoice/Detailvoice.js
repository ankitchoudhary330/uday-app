import React from 'react'
import { View,Text,Dimensions,TouchableOpacity,BackHandler,Image,StatusBar } from 'react-native'
import {useTranslation} from 'react-i18next';
import LinearGradient from 'react-native-linear-gradient';
const screenHeight=Dimensions.get('window').height;
const screenWidth=Dimensions.get('window').width;
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';

export default function Detailvoice(props) {
  const {t} = useTranslation();
  let item=props.route.params  
  const navigation = useNavigation();
  const backall=()=>{
    if ( navigation.canGoBack() )
navigation.goBack();
else
BackHandler.exitApp();
  }
  return (

   <View style={{flex:1,backgroundColor:'white'}}>
      <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  >
      <View style={{ flexDirection: 'row' }}>
        <View >
          < TouchableOpacity activeOpacity={1} onPress={() => backall()}>
            <Image style={{
              justifyContent: 'flex-start',
              width: screenHeight * 0.04,
              height: screenHeight * 0.04,
              margin: 16, resizeMode: 'contain',

            }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
          </TouchableOpacity>

        </View>
        {/* <Text style={{ fontSize: screenWidth*0.050, marginTop: 16, color: 'white', fontFamily: 'Poppins-SemiBold' }}>{t("Details")}</Text> */}
      </View>
      </LinearGradient>
      <ScrollView showsVerticalScrollIndicator={false}>
<View style={{marginTop:16,marginLeft:16,marginRight:16}}>


<View style={{marginTop:0}}>
  <Text style={{fontFamily:'Poppins-SemiBold',fontSize:16,color: '#3D405B',opacity:0.8}}>{item&&item.title}</Text>
 
</View>
<View style={{width:'100%',flexDirection:'row',justifyContent:'space-between'}}>

<View style={{paddingTop:16}}>
  
<Text style={{fontFamily:'Poppins-Regular',color: '#3D405B',opacity:0.8,fontSize:14}}>{item&&item.desc}</Text>
</View>


</View>


</View>
</ScrollView>
   </View>
  )
}
