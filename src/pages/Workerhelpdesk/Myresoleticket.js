
import React from 'react'
import { useEffect } from 'react'
import { View ,Text,Dimensions,Image,TouchableOpacity,StatusBar,RefreshControl,BackHandler,ScrollView} from 'react-native'
const screenHeight=Dimensions.get('window').height;
const screenWidth=Dimensions.get('window').width;
import { profileActions, dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import {useTranslation} from 'react-i18next';
// import { ScrollView } from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';

import Spinner from 'react-native-loading-spinner-overlay';

function Myresoleticket(props) {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
 
    props.dispatch(dashboardActions.getWorkerTickets());
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
    const navigation = useNavigation();
  const {t} = useTranslation();
  useEffect(() => { 
    props.dispatch(dashboardActions.getUdayTranslation());

    props.dispatch(dashboardActions.getWorkerTickets());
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

  let {dashboard}=props
 let {getWorkerTickets,getUdayTranslation}=dashboard
 const datadetails=(item)=>{
  navigation.navigate('Detailspage',item)
}

let ticketcat=''
let type=''
let doissue=''
let createat=''
let resolveat=''
let remark=''
// console.log(getWorkerTickets);
if(getUdayTranslation&&getUdayTranslation.length>0){
  getUdayTranslation.map((item,i)=>{
  // subdata=item.name
 if(item&&item.elementKey==='ticketcat'){
  ticketcat=item
 } 
 else if(item&&item.elementKey==='type'){
  type=item
 } 
 else if(item&&item.elementKey==='doissue'){
  doissue=item
 }
 else if(item&&item.elementKey==='createat'){
  createat=item
 }
 else if(item&&item.elementKey==='resolveat'){
  resolveat=item
 } 

 else if(item&&item.elementKey==='remark'){
  remark=item
 } 


}
  )
 } 
  return (
   <View style={{flex:1,backgroundColor:'white'}}>
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  >
   
   
<View style={{flexDirection:'row'}}>
           <View >
                                < TouchableOpacity activeOpacity={1} onPress={() => navigation.navigate('Home')}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenHeight * 0.04,
                                        height: screenHeight * 0.04,
                                        margin: 16, resizeMode: 'contain',

                                    }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
                                </TouchableOpacity>

                            </View>
    {/* <Text style={{fontSize: screenWidth*0.050,marginTop:16,color:'white',fontFamily:'Poppins-Bold'}}>{t("MY TICKET")}</Text> */}
    </View>
    </LinearGradient>
    
    <ScrollView style={{flex:1}} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}
     refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>

{getWorkerTickets&&getWorkerTickets.length>0?
getWorkerTickets.map((item,index)=>
  
  <TouchableOpacity activeOpacity={0.6} onPress={()=>datadetails(item)}>
<View style={{marginRight:16,marginLeft:16,marginTop:16}}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
<View style={{borderColor:'#00BCD4',borderWidth:1,borderRadius:20,}}>
<Text style={{paddingLeft:16,paddingRight:16,paddingTop:4,paddingBottom:4,color:'#00BCD4',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030}}>#Ticket NO.:UDAY {item&&item.id.slice(20)}</Text>
</View>
<View style={{backgroundColor:item&&item.status==='Pending'?'#ffc107':'#00CD7E',borderRadius:20}}>
<Text style={{paddingLeft:16,paddingRight:16,paddingTop:6,paddingBottom:4,color:'white',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030}}>{item&&item.status}</Text>
</View>

</View>

<View style={{marginTop:12}}>
  <Text style={{fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.035,color: '#3D405B',}}numberOfLines={1}>{item&&item.title}</Text>
  <View style={{flexDirection:'row',justifyContent:'space-between'}}>
  <View style={{paddingTop:2}}>
   <Text style={{color: '#3D405B',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030}}>{ticketcat&&ticketcat.name?ticketcat.name:Category}</Text>
    <Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>{item&&item.categoryId}</Text>
  
  </View>

<View style={{paddingTop:2}}>
<Text style={{color: '#3D405B',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030}}>{type&&type.name?type.name:"Type"}</Text>
<Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>{item&&item.urgenttype}</Text>

</View>
</View>


<View style={{paddingTop:screenWidth*0.042}}>
<Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>{doissue&&doissue.name?doissue.name:"Description of issue"}:</Text>
<Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}numberOfLines={2}>{item&&item.desc}</Text>
</View>
<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:screenWidth*0.042}}>
<View>
  <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>
  {createat&&createat.name?createat.name:'CreatedAt'}:  <Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>
  {(moment(item&&item.createdAt).format("DD-MMMM-YYYY"))}
  </Text>
  </Text>
 
</View>
{item&&item.status==='Pending'?

null
:<View>
<Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>
{resolveat&&resolveat.name?resolveat.name:'ResolvededAt'}:  <Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>
{(moment(item&&item.resolvededAt).format("DD-MMMM-YYYY"))}
</Text>
</Text>

</View>}
</View>
{item&&item.imagelink?
<Image style={{
                                      
                                   
                                      width: screenWidth*0.2,
                                      height: screenWidth*0.2,
                                      resizeMode:'cover',
                                      marginTop:screenWidth*0.03,
                                      // borderRadius:15
                                      // marginLeft:screenWidth*0.03,
                                      // margin:16,
                                               

                              
                                    }} source={{uri:item&&item.imagelink?item.imagelink:null}} />
                                    :null}

{item&&item.remarks?
<View style={{paddingTop:screenWidth*0.042}}>
<Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>{remark&&remark.name?remark.name:"Remarks"}:</Text>
<Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}numberOfLines={2}>{item&&item.remarks}</Text>
</View>
:null}
{/* <View>
  <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',}}>
  ResolvededAt:  <Text style={{fontFamily:'Poppins-Medium',color: '#787A8D'}}>
  {(moment(item&&item.resolvededAt).format("DD-MM-YYYY"))}
  </Text>
  </Text>
 
</View> */}
</View>
<View style={{height:0,borderWidth:1,marginTop:item&&item.imagelink?16:8,borderColor:'#E0E0E0'}}></View>

</View>
</TouchableOpacity>
):<Text style={{margin:16,alignSelf:'center',fontSize:14,fontFamily:"Poppins-Medium",color: '#3D405B',opacity:0.8}}>
 No Data Found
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
 
export default connect(mapStateToProps)(Myresoleticket);
