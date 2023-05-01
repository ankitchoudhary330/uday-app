import React,{useEffect,useState} from 'react'
import { View ,Text,TouchableOpacity,Dimensions,Image,BackHandler,StatusBar,ToastAndroid, Touchable, ActivityIndicator} from 'react-native'
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { connect } from 'react-redux';
import {CommonActions } from '@react-navigation/native';
import '../../../assest/i18n/i18n'
import LinearGradient from 'react-native-linear-gradient';
import { userActions, dashboardActions } from '../../_actions';
import DocumentPicker from 'react-native-document-picker';
const screenHeight=Dimensions.get('window').height
const screenWidth=Dimensions.get('window').width
import Spinner from 'react-native-loading-spinner-overlay';

import SelectDropdown from 'react-native-select-dropdown'
import {useNavigation} from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';

function Profile(props) {
  const navigation = useNavigation();
    const {t, i18n} = useTranslation();
   
    const datatype = ["HINDI","ENGLISH"]
    const [usedata,setdata]=useState(null)
    const [photo,setPhoto]=useState(null)
    // let {getUdayTranslation}=props.route.params
    // console.log(getUdayTranslation);

    // let {profileud,chanelang,logout}=props.route.params
    useEffect(() => { 
  
        props.dispatch(dashboardActions.getClientProfile());
   
      props.dispatch(dashboardActions.getUdayTranslation());

        props.dispatch(dashboardActions.getLanguageList());
   
        const backAction = () => {
          // props.dispatch(dashboardActions.getUdayTranslation());
          props.dispatch(dashboardActions.getReels());
          if ( navigation.canGoBack() )
          navigation.navigate('Home');
          
         
          else
          BackHandler.exitApp();
          
          return true;
        }
        const backHandler = BackHandler.addEventListener(
          'hardwareBackPress',
          backAction,
        );
    
        return () => backHandler.remove();
      }, [] )
      let { dashboard } = props;
      let {  clientProfile,uploadProfile,loading,getLanguageList,getUdayTranslation,langload, } = dashboard;
      let user12profile=clientProfile&&clientProfile.profile&&clientProfile.profile.profile
      let Empid=clientProfile&&clientProfile.profile&&clientProfile.profile.emp_id?clientProfile.profile.emp_id:null;
      let applanguage=clientProfile&&clientProfile.profile&&clientProfile.profile.languageApp?clientProfile.profile.languageApp:null;
let profilename=clientProfile&&clientProfile.profile&&clientProfile.profile.name?clientProfile.profile.name:null;
let mobilenumber=clientProfile&&clientProfile.profile&&clientProfile.profile.mobile?clientProfile.profile.mobile:null;

// console.log(getLanguageList);


let profileud=''
let chanelang=''
let logout=''
if(getUdayTranslation&&getUdayTranslation.length>0){
  getUdayTranslation.map((item,i)=>{
  // subdata=item.name



 if(item&&item.elementKey==='profileud'){
  profileud=item
 }
 else if(item&&item.elementKey==='chanelang'){
  chanelang=item
 }
 else if(item&&item.elementKey==='logout'){
  logout=item
 }


       
}
  )
 } 

let subdata=[]
// console.log(subdata);

if(getLanguageList&&getLanguageList.length>0){
  getLanguageList.map((item,i)=>{
  // subdata=item.name
  subdata.push(item&&item.languageId&&item.languageId.name?item.languageId.name:'')
}
  )
 } 
// console.log(subdata);
      const backall=()=>{
        // props.dispatch(dashboardActions.getUdayTranslation());
        props.dispatch(dashboardActions.getReels());
        if ( navigation.canGoBack() )
    navigation.goBack();
    
  else
    BackHandler.exitApp();
    
  }

      const changeLanguage = async (selectedItem) => {
        i18n
          .changeLanguage(selectedItem)
       
          .catch(err => console.log(err));
          // console.log(selectedItem);
   

          await AsyncStorage.setItem('languagenew',JSON.stringify(selectedItem))
          let data1={"lang":selectedItem}
          props.dispatch(dashboardActions.setWorkerLanguage(data1,props));
          let data = { "lang": selectedItem }
          props.dispatch(dashboardActions.getWorkerAnnouncement(data));
      
   
      }; 
      const logoutall = () => {

        props.navigation.navigate('Logout')
        props.dispatch(userActions.logout(props,CommonActions));
   
      }
   
   
      const uploadprofilepic=async()=>{
        try {
          const res = await DocumentPicker.pick({
            type: [DocumentPicker.types.allFiles],
            
          });
         
          setPhoto({ singleFile: res });
        
    
          props.dispatch(dashboardActions.uploadProfile(res,props));
          ToastAndroid.show(('Profile successfully updated'), ToastAndroid.SHORT)
          
        } catch (err) {
            //Handling any exception (If any)
            if (DocumentPicker.isCancel(err)) {
              ToastAndroid.show(('Operation Cancelled By User'), ToastAndroid.SHORT)
              // alert('Canceled from single doc picker');
            } else {
              //For Unknown Error
              // alert('Unknown Error: ' + JSON.stringify(err));
              throw err;
            }
          }
    
    
      }

  return (

    
  <View style={{flex:1,backgroundColor:'white'}}>
   
           <LinearGradient colors={["white","white"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
  {/* <Spinner
                    animation={"slide"}
                    visible={langload}

                /> */}
       <View style={{flexDirection:'row',backgroundColor:'white'}}>
           <View >
                                < TouchableOpacity activeOpacity={0.6} onPress={() =>backall()}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenHeight * 0.04,
                                        height: screenHeight * 0.04,
                                        margin: 16, resizeMode: 'contain',

                                    }} source={require('../../Statics/ic_arrow_back3x.png')} />
                                </TouchableOpacity>

                            </View>

                           
    <Text style={{fontSize: screenWidth*0.050,marginTop:16,marginLeft:16,color:'#3D405B',fontFamily:'Poppins-SemiBold'}}>{profileud&&profileud.name?profileud.name:'Profile'}</Text>
    </View>

{langload?
<View style={{flex:0.5,justifyContent:'flex-end'}}>
  <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
</View>
:

    <ScrollView>
      <>
    <View style={{marginLeft:16,paddingRight:16,marginTop:0}}>

    <LinearGradient style={{borderRadius:16}} colors={['#00BCD4','#1DE9B6']}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}>
<View style={{padding:24,flexDirection:'row'}}>
  <TouchableOpacity activeOpacity={0.6} onPress={()=>uploadprofilepic()}>
  <View>
{user12profile?
    <Image source={{uri:user12profile?user12profile:null}}style={{ height:screenWidth*0.20, width: screenWidth*0.20, borderRadius:100 }} />
:
                <Image source={require('../../Statics/ic_profile.png')} style={{ height:screenWidth*0.20, width: screenWidth*0.20, borderRadius:100 }} />
}
</View>
</TouchableOpacity>
              <View style={{paddingLeft:16,paddingRight:32}}>
              <Text style={{fontSize:16,color:'white',fontFamily:'Poppins-SemiBold',paddingRight:16}} numberOfLines={1}>
               {profilename}
              </Text>
              <Text style={{fontSize:14,color:'white',fontFamily:'Poppins-Regular',paddingRight:16}} numberOfLines={1}>
             {mobilenumber}
              </Text>

              {Empid?
              <View style={{borderWidth:1,borderColor:"white",marginTop:8,borderRadius:100}}>
              <Text style={{fontSize:14,color:'white',fontFamily:'Poppins-SemiBold',alignSelf:'center',paddingLeft:8,paddingRight:8,paddingTop:2,paddingBottom:2}} numberOfLines={1}>
            Empid: {Empid}
              </Text>
              </View>
              :null}
              </View>

</View>


    
    </LinearGradient>



    </View>

   
<View style={{marginTop:16,marginLeft:16,marginBottom:8,alignSelf:'flex-start',color: '#3D405B',opacity:0.8,}}>
<Text style={{marginTop:0,fontFamily:'Poppins-Medium',fontSize:12,marginBottom:0,color: '#3D405B',opacity:0.7}}>{chanelang&&chanelang.name?chanelang.name:'CHANGE LANGUAGE'}</Text>
  </View>
<View style={{alignItems:'center',marginLeft:16,marginRight:16}}>
    

  {/* <Text>
{item.name}
</Text> */}


<SelectDropdown 
           buttonTextStyle= { {textAlign:'left',fontSize:screenWidth*0.030,fontFamily:'Poppins-Regular',color:'#3D405B'}} 
           defaultButtonText={applanguage}
           buttonStyle={{width:"100%",height:48,backgroundColor:'white',borderWidth:1,justifyContent:"flex-start",borderColor:'#CFD8DC',borderRadius:4}}
           rowStyle={{color:'red', backgroundColor: 'white', height: 40,borderRadius:10,}}
         
           renderDropdownIcon={isOpened => {
            return isOpened ? <Image style={{
                                      
              width: 30,
              height: 30,
                     

            }} source={require('../../Statics/dropdown.png')} /> : <Image style={{
                                      
            
                width: 30,
                height: 30,
                                 

            }} source={require('../../Statics/dropdownup.png')} /> 
          }}
           rowTextStyle={{padding:5,color:'#3D405B',alignContent:'flex-start',fontSize:screenWidth*0.030}}
           data={subdata}
           onSelect={(selectedItem, index) => {
            
            //  setdata(selectedItem)
             changeLanguage(selectedItem)
       }}>
     
       <View>
    
      
       </View>
       </SelectDropdown>

 
     
  

</View>

</>
<View></View>

</ScrollView>
}
<TouchableOpacity activeOpacity={0.6} onPress={()=>logoutall()} style={{alignSelf:'flex-start',position:'absolute',bottom:16,paddingLeft:16}}>
<View style={{
                                flexDirection:'row',
alignSelf:'flex-start'
                                }}>
                                <Image style={{
                                    width:30,
                                    height:30

                                }} source={require('../../Statics/ic_logout.png')}/>

                           
                        
                                    <Text style={{
                                        color:'#F44336',
                                        fontSize:17,
                                     fontFamily:"Poppins-Medium",
                                    
                                        marginLeft:15
                                    }}>{logout&&logout.name?logout.name:'Logout'}</Text> 
                           
                                </View>
                                </TouchableOpacity>
  </View>
  )
}

function mapStateToProps (state) {
  const { dashboard } = state;
         return {
        dashboard
    }
};

export default connect(mapStateToProps)(Profile)