import React,{useEffect, useState} from 'react'
import { View,Text,Dimensions ,Image, StatusBar,TouchableOpacity,ScrollView} from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
import { profileActions, dashboardActions } from '../../_actions';
// import {  } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenHeight=Dimensions.get('window').height
const screenWidth=Dimensions.get('window').width
let data=['HI','EN']
function Selectlang(props) {
  let [usuecolor,setcolor]=useState('')
  let [usevalue,setvalue]=useState('')
    useEffect(() => { 
  
        let data={
            "keyWord": "",
            "pageNo": 1,
            "size": 1000
        }
          props.dispatch(dashboardActions.getUdayTranslationList(data));
    
     
          props.dispatch(dashboardActions.getLanguageList2());
    
      }, [] )

  
    let { dashboard } = props;
    let { getLanguageList2,getUdayTranslationList } = dashboard; 
    // console.log(getUdayTranslationList);
  let datafunc=async(value,index)=>{
// console.log(value);
    await AsyncStorage.setItem('languagenew',JSON.stringify(value))
    setcolor(index)
setvalue(value)
  } 

  let datafun1=()=>{
    props.navigation.navigate('Login',(usevalue&&usevalue?usevalue:'English'))

  }



  let continue2=''
let selectlang=''
  if(getUdayTranslationList&&getUdayTranslationList.length>0){
    getUdayTranslationList.map((item,i)=>{
    // subdata=item.name

if(item&&item.lang===usevalue){
 
   if(item&&item.elementKey==='continue2'){
    continue2=item
   }
else if(item&&item.elementKey==='selectlang'){
  selectlang=item
}

}
  })}
  return (
    <View style={{flex:1,backgroundColor:'white'}}>
       <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="light-content" />
  </LinearGradient >

        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
    <View style={{flexDirection:'row'}}>
          <View >
                               {/* < TouchableOpacity  activeOpacity={0.6} onPress={() => backall()}>
                                   <Image style={{
                                       justifyContent: 'flex-start',
                                       width: screenHeight * 0.04,
                                       height: screenHeight * 0.04,
                                       margin: 16, resizeMode: 'contain',

                                   }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
                               </TouchableOpacity> */}

                           </View>
   <Text style={{fontSize: screenWidth*0.050,marginTop:16,marginLeft:screenWidth*0.084,color:'white',fontFamily:'Poppins-SemiBold',marginBottom:screenWidth*0.042}}>{selectlang&&selectlang.name?selectlang.name:'Select Language'}</Text>
   </View>
  </LinearGradient>
  <ScrollView showsVerticalScrollIndicator={false}>
  <View style={{flex:1}}>
  {getLanguageList2&&getLanguageList2.length>0?
  getLanguageList2.map((item,index)=>

  <TouchableOpacity activeOpacity={0.7} onPress={()=>datafunc(item&&item.name,index)}>
   
<View style={{flexDirection:'row',justifyContent:'space-between',backgroundColor:usuecolor===index?'#E6F8FB':'white',}}>
    <Text style={{ paddingTop:screenWidth*0.042,paddingBottom:screenWidth*0.042,paddingLeft:screenWidth*0.084,fontFamily:'Poppins-Medium', color: usuecolor===index?'#00BCD4':'#3D405B' ,fontSize:screenWidth*0.045,textTransform:'capitalize'}}>
        {item&&item.name}   
    </Text>
    
    
{/* <Text style={{width:5,height:5,backgroundColor:usuecolor===index?'red':'white'}}> */}
{usuecolor===index?
<Image style={{
                                       justifyContent: 'flex-start',
                                       width: screenHeight * 0.04,
                                       height: screenHeight * 0.04,
                                       margin: screenWidth*0.042, resizeMode: 'contain',
marginLeft:screenWidth*0.084
                                   }} source={require('../../../Statics/checked.png')} />
                             :null     }
{/* </Text> */}
</View>

</TouchableOpacity>

  ):null}

  </View>
  <View style={{marginBottom:screenWidth*0.2}}>

  </View>
 
  </ScrollView>
 <View style={{position:'absolute',bottom:screenWidth*0.042,width:'100%',backgroundColor:'white'}}>
  <TouchableOpacity activeOpacity={0.6} onPress={() => datafun1()}>
                                        <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{   height: 48,
    // backgroundColor: '#009688',

marginTop:16,
    marginLeft: 16,
    marginRight: 16,
    borderRadius:4}} >
                                            <View
                                                style={{
                                           
                                            
                                                }}

                                            >
                                                <Text style={{

                                                    textAlign: 'center',
                                                    color: '#fff',
                                             
                                                    fontFamily:"Poppins-Medium",
                                                    fontSize:14, paddingTop: 14

                                                }}>{continue2&&continue2.name?continue2.name:'CONTINUE'}</Text>
                                            </View>
                                            </LinearGradient >
                                        </TouchableOpacity>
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
  
  export default connect(mapStateToProps)(Selectlang)
  
