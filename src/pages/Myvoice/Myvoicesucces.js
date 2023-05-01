import React  from 'react'
import { useEffect } from 'react'
import { View ,Text,Dimensions,Image,TouchableOpacity,StatusBar,BackHandler,RefreshControl,ScrollView} from 'react-native'
const screenHeight=Dimensions.get('window').height;
const screenWidth=Dimensions.get('window').width;
import LinearGradient from 'react-native-linear-gradient';
import Spinner from 'react-native-loading-spinner-overlay';

import { profileActions, dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';

function Myvoicesucces(props) {
  const navigation = useNavigation();
  const {t} = useTranslation();
  useEffect(() => { 
  
    props.dispatch(dashboardActions.getmyvoice());

    const backAction = () => {
      if ( navigation.canGoBack() )
      navigation.navigate('Home');
      else
      BackHandler.exitApp();
      
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
    
  }, [] )

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    props.dispatch(dashboardActions.getmyvoice());
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
  const backall=()=>{
    if ( navigation.canGoBack() )
navigation.navigate('Home');
else
BackHandler.exitApp();
}

 let {dashboard}=props
 let {getmyvoice}=dashboard
 const detailvo=(item)=>{
  navigation.navigate('Detailvoice',item)
}
  return (
   <View style={{flex:1,backgroundColor:'white'}}>
      <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >

  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
          <View style={{ flexDirection: 'row',}}>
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
        {/* <Text style={{ fontSize: screenWidth*0.050, marginTop: 16, color: 'white', fontFamily: 'Poppins-SemiBold' }}>{t("MY VOICE")}</Text> */}
      </View>
      </LinearGradient>
                                <ScrollView showsVerticalScrollIndicator={false}    refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>

{getmyvoice&&getmyvoice.length>0?
getmyvoice.slice(0).reverse().map((item,index)=>
  
  <TouchableOpacity activeOpacity={0.8} onPress={()=>detailvo(item)}>
<View style={{marginTop:16,marginLeft:16,marginRight:16}}>


<View style={{marginTop:0}}>
  <Text style={{fontFamily:'Poppins-SemiBold',fontSize:16,color: '#3D405B',opacity:0.8}} numberOfLines={2}>{item&&item.title}</Text>
 
</View>
<View style={{width:'100%',flexDirection:'row',justifyContent:'space-between'}}>

<View style={{paddingTop:12}}>
{/* <Text style={{fontFamily:'Poppins-Medium',color: '#3D405B',opacity:0.8}}>{t("Description")}:</Text> */}
<Text style={{fontFamily:'Poppins-Regular',color: '#3D405B',opacity:0.7,fontSize:14}}numberOfLines={3}>{item&&item.desc}</Text>
</View>


</View>
<View style={{height:0,borderWidth:1,marginTop:16,borderColor:'#E0E0E0'}}></View>

</View>
</TouchableOpacity>
):null}
  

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
 
export default connect(mapStateToProps)(Myvoicesucces);
