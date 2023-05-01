import React  from 'react'
import { useEffect } from 'react'
import { View ,Text,Dimensions,Image, TouchableOpacity,BackHandler,RefreshControl,ScrollView} from 'react-native'
const screenHeight=Dimensions.get('window').height;
const screenWidth=Dimensions.get('window').width;
import { useNavigation } from '@react-navigation/native';
import { profileActions, dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import {useTranslation} from 'react-i18next';
// import { ScrollView } from 'react-native-gesture-handler';

function Resolveticket(props) {
  const {t} = useTranslation();
  const navigation = useNavigation();
  useEffect(() => { 
    props.dispatch(dashboardActions.getUdayTranslation());

    props.dispatch(dashboardActions.getmyvoice());
  }, [] )
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    props.dispatch(dashboardActions.getmyvoice());
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
 
 let {dashboard}=props
 let {getmyvoice,getUdayTranslation}=dashboard
 const detailvo=(item)=>{
  navigation.navigate('Detailvoice',item)
}
let  nodata=''


    if(getUdayTranslation&&getUdayTranslation.length>0){
        getUdayTranslation.map((item,i)=>{
        // subdata=item.name
       if(item&&item.elementKey==='nodata'){
        nodata=item
       } 
    
       
      
       
       
    
      }
        )
       } 

  return (
   <View style={{flex:1,backgroundColor:'white'}}>

<ScrollView    showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>

{getmyvoice&&getmyvoice.length>0?
getmyvoice.slice(0).reverse().map((item,index)=>
  
  <TouchableOpacity activeOpacity={0.8} onPress={()=>detailvo(item)}>
<View style={{marginTop:16,marginLeft:16,marginRight:16}}>


<View style={{marginTop:0}}>
{/* <Text style={{fontFamily:'Poppins-Medium',color: '#3D405B',opacity:0.8}}>{t("Title")}:</Text> */}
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
):<Text style={{margin:16,alignSelf:'center',fontSize:16,fontFamily:"Poppins-Medium"}}>
{nodata&&nodata.name?nodata.name:'No Data Found'}
  </Text>}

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
 
export default connect(mapStateToProps)(Resolveticket);
