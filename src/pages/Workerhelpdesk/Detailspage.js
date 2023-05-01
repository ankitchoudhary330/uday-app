import React,{useEffect} from 'react'
import { View ,Text,Image,TouchableOpacity,Dimensions,BackHandler,StatusBar} from 'react-native'
let screenHeight = Dimensions.get('window').height
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { profileActions, dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import moment from 'moment';
let screenWidth = Dimensions.get('window').width
function Detailspage(props) {

  useEffect(() => { 
    props.dispatch(dashboardActions.getUdayTranslation());

  }, [] )

  let {dashboard}=props
  let {getUdayTranslation}=dashboard

    const { t } = useTranslation();
    let item=props.route.params  
    const navigation = useNavigation();
    const backall=()=>{
        if ( navigation.canGoBack() )
    navigation.goBack();
    else
    BackHandler.exitApp();
      }


      let ticketcat=''
let type=''
let doissue=''
let createat=''
let resolveat=''
let remark=''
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
        {/* <Text style={{ fontSize: screenWidth*0.050,marginTop:16,marginLeft:16,color:'white',fontFamily:'Poppins-SemiBold'}}>{t("Details")}</Text> */}
      </View>
      </LinearGradient>
      <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{margin:0}}>


    
        <View style={{marginRight:16,marginLeft:16,marginTop:16,}}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
<View style={{borderColor:'#00BCD4',borderWidth:1,borderRadius:20,}}>
<Text style={{paddingLeft:16,paddingRight:16,paddingTop:4,paddingBottom:4,color:'#00BCD4',fontFamily:'Poppins-Bold',fontSize:screenWidth*0.030}}>#Ticket NO.:UDAY {item&&item.id.slice(20)}</Text>
</View>
<View style={{backgroundColor:item&&item.status==='Pending'?'#ffc107':'#00CD7E',borderRadius:20}}>
<Text style={{paddingLeft:16,paddingRight:16,paddingTop:6,paddingBottom:4,color:'white',fontFamily:'Poppins-Bold',fontSize:screenWidth*0.030}}>{item&&item.status}</Text>
</View>

</View>

<View style={{marginTop:8}}>
  <Text style={{fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.035,color: '#3D405B',}}>{item&&item.title}</Text>
  <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:8}}>
  <View style={{paddingTop:2}}>
   <Text style={{color: '#3D405B',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030}}>{ticketcat&&ticketcat.name?ticketcat.name:'Category'}</Text>
    <Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>{item&&item.categoryId}</Text>
  
  </View>

<View style={{paddingTop:2}}>
<Text style={{color: '#3D405B',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030}}>{type&&type.name?type.name:'Type'}</Text>
<Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>{item&&item.urgenttype}</Text>

</View>
</View>
</View>


<View style={{paddingTop:screenWidth*0.042}}>
<Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>{doissue&&doissue.name?doissue.name:'Description of issue'}:</Text>
<Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>{item&&item.desc}</Text>
</View>
<View>
<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:screenWidth*0.042}}>
<View>
  <Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>
  {createat&&createat.name?createat.name:'CreatedAt'}: <Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}>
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

<Image style={{
                                      
                                   
                                      width: screenWidth*0.6,
                                      height:screenWidth*0.7,
                                      resizeMode:'stretch',
                                      marginTop:16,
                                      // marginBottom:16
                                      
                                      // margin:16,
                                               

                              
                                    }} source={{uri:item&&item.imagelink?item.imagelink:null}} />
                                

                                {item&&item.remarks?
<View style={{paddingTop:screenWidth*0.042}}>
<Text style={{fontFamily:'Poppins-SemiBold',color: '#3D405B',fontSize:screenWidth*0.030}}>{remark&&remark.name?remark.name:"Remarks"}:</Text>
<Text style={{fontFamily:'Poppins-Medium',color: '#787A8D',fontSize:screenWidth*0.030}}numberOfLines={2}>{item&&item.remarks}</Text>
</View>
:null}
</View>


</View>

    
        </View>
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

export default connect(mapStateToProps)(Detailspage);
