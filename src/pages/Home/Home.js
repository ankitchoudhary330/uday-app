
// import React,{useState,} from 'react';
import React, {useState, useRef, useContext,useEffect} from 'react';
import { View, Modal,Text,TouchableOpacity,Image ,FlatList,ScrollView,Linking,StatusBar,Animated, Dimensions,BackHandler,StyleSheet, ImageBackground} from 'react-native'
// import { ScrollView } from 'react-native-gesture-handler'
import Screen from '../../components/Screen'
import AsyncStorage from '@react-native-async-storage/async-storage';
import CardStories from '../../components/CardStories'

import SelectDropdown from 'react-native-select-dropdown'
import {useTranslation} from 'react-i18next';
import { connect } from 'react-redux';
import Video from 'react-native-video';

import '../../../assest/i18n/i18n'
import { profileActions, dashboardActions } from '../../_actions';
import LinearGradient from 'react-native-linear-gradient';
// import Reels from 'react-native-instagram-reels';
// import {FeedRow} from './Component/FeedRow';
import {AppContext} from './Context';
import Initial from '../App/Screens/Initial';
import Homesc from '../App/Screens/Homesc';
import { AppContextProvider } from '../App/Context';
// import CommonStyle from './Theme/CommonStyle';
// import CommonStyle from '../Theme/CommonStyle';
import CommonStyle from '../App/Theme/CommonStyle';
// import {height, isIOS} from './Utils/Constant';
// import {data} from './Utils/data';
// import Initial from '../App/Screens/Initial';
const screenHeight=Dimensions.get('window').height
const screenWidth=Dimensions.get('window').width
let videos1="https://www.youtube.com/embed/lcZDWo6hiuI"
let numColumns=3
const size = Dimensions.get('window').width/numColumns;

function Home(props) {
  const player = useRef(null);
  let [usehome,sethome]=useState(false)
  let[useshow,setshow]=useState(false)
  let [usedataa,setdaaa]=useState('')
    const {t, i18n} = useTranslation();
    useEffect(() => { 

      (async () => {
        let userData2 = await AsyncStorage.getItem("languagenew");
        if (userData2) {
          setdaaa( JSON.parse(userData2) )
        }
      })();
      let data=i18n
      props.dispatch(dashboardActions.getReels());
      props.dispatch(dashboardActions.getClientProfile(data));
      props.dispatch(dashboardActions.getHomePageUday());
      props.dispatch(dashboardActions.getLanguageList());
      props.dispatch(dashboardActions.getUdayTranslation());
      
    }, [] )
    
    const [scrollInfo, setScrollInfo] = useState({isViewable: true, index: 0});
  
  
   
  
 
  
 
  
    
    let { dashboard } = props;
    let {  clientProfile ,getHomePageUday,getReels,getLanguageList,getUdayTranslation,   dataload} = dashboard;
    let applanguage=clientProfile&&clientProfile.profile&&clientProfile.profile.languageApp?clientProfile.profile.languageApp:null
    
    // console.log(applanguage,'getLanguageList');

    let user12profile=clientProfile&&clientProfile.profile&&clientProfile.profile.profile
     let  workerhelpdesk=()=>{
      props.navigation.navigate('Workerhelpdesk')
    }



    let subdata2=''


if(getLanguageList&&getLanguageList.length>0){
  getLanguageList.map((item,i)=>{
   if(item&&item.languageId&&item.languageId.name===usedataa){
    subdata2=item&&item.languageId&&item.languageId.name?item.languageId.name:''
    
   }
    
 
}
  )
 } 
    
// if(subdata===usedataa){
//   setshow(true)
// }

    // console.log(subdata2,'getLanguageList');
    


    // function checkImageURL(url){
    //   fetch(url)
    //      .then(res => {
    //      if(res.status == 404){
    //        console.log(res.status)
    //        return <Image source={require('./Images/default.png')}/>
    //      }else{
    //        return <Image source={{uri: `${url}`}}  />
    //     }
    //   })
    //  }
    // getArticleDetails (data) {
    //   const { url, image } = data
    
    //   if (!image) {
    //     this.setState({ url, image })
    //   } else {
    //     try {
    //       Image.getSize(image, (width, height) => {
    //         if (width > 2000 || height > 2000) {
    //           image = null
    //         }
    //         this.setState({ url, image })
    //       }, (error) => {
    //         image = null
    //         this.setState({ url, image, title, description })
    //       })
    //     } catch (e) {
    //       image = null
    //       this.setState({ url, image })
    //     }
    //   }
    // }
    let storiespage=()=>{
      props.navigation.navigate('StoryCard')
    }
    let musicpage=()=>{
      props.navigation.navigate('Music')
    }
    let umanglink=()=>{
      Linking.openURL('https://web.umang.gov.in/landing/')

    }
    let moodpage=()=>{
      props.navigation.navigate('MoodSelect')

      
    }
    const changeLanguage = async (selectedItem) => {

        
        let data1={"lang":selectedItem}
        props.dispatch(dashboardActions.setWorkerLanguage(data1,props));
        let data = { "lang": selectedItem }
        props.dispatch(dashboardActions.getWorkerAnnouncement(data));
        await AsyncStorage.setItem('languagenew',JSON.stringify(selectedItem))
        let userData2 = await AsyncStorage.getItem("languagenew");
        if (userData2) {
          setdaaa( JSON.parse(userData2) )
        }
    }; 
    let reelsbutton=()=>{
      sethome(true)
    
    }
    let reelspage=(item,getReels,ndex)=>{
      // console.log(getReels);
      props.navigation.navigate('ReelsPage',{item,getReels,ndex})
    }
    let worekerannounce=()=>{
      props.navigation.navigate('Workeranncouncement',applanguage)
    }
    let workertrain=()=>{
      props.navigation.navigate('Workertraining')
      
    }
    let emgcontact=()=>{
      props.navigation.navigate('Workeremgcontact',applanguage)
    }
    let Workersurvey=()=>{
      props.navigation.navigate('Workersurvey')
    }
    let breathingpage=()=>{
      props.navigation.navigate('Breathingex')
      
    }
    let poshpage=()=>{
      props.navigation.navigate('Posh')
    }

    let Myvoicepage =()=>{
      props.navigation.navigate('Myvoice')
    }

    const PhotoGlly=()=>{
      props.navigation.navigate('Photogallery')
    }

    let raise_a_ticket_new=''
    let myticket=''
    let raise=''
let myvoice=''
let video=''
let pdf=''
let analysis=''
let medmusic=''
let headmusic=''
let gedmusic=''
let homeud=''
let reelsud=''
let profileud=''
let chanelang=''
let logout=''
let bubble=''
let calendar=''
let nodata=''
let download=''
          if(getUdayTranslation&&getUdayTranslation.length>0){
            getUdayTranslation.map((item,i)=>{
            // subdata=item.name
        
        
         
           if(item&&item.elementKey==='raise_a_ticket_new'){
            raise_a_ticket_new=item
           }
           else if(item&&item.elementKey==='myticket'){
            myticket=item
           }
           else if(item&&item.elementKey==='nodata'){
            nodata=item
           }
           else if(item&&item.elementKey==='download'){
            download=item
           }
        
           else if(item&&item.elementKey==='raise'){
            raise=item
           }
          else if(item&&item.elementKey==='myvoice'){
            myvoice=item
           }
           else if(item&&item.elementKey==='video'){
            video=item
           }
           else if(item&&item.elementKey==='pdf'){
            pdf=item
           }
           else if(item&&item.elementKey==='medmusic'){
            medmusic=item
           }
           else if(item&&item.elementKey==='headmusic'){
            headmusic=item
           }
           else if(item&&item.elementKey==='gedmusic'){
            gedmusic=item
           }
           else if(item&&item.elementKey==='homeud'){
            homeud=item
           }
           else if(item&&item.elementKey==='reelsud'){
            reelsud=item
           }
           else if(item&&item.elementKey==='profileud'){
            profileud=item
           }        
           else if(item&&item.elementKey==='chanelang'){
            chanelang=item
           }     
           else if(item&&item.elementKey==='logout'){
            logout=item
           }       
               else if(item&&item.elementKey==='analysis'){
            analysis=item
           }      
             else if(item&&item.elementKey==='bubble'){
            bubble=item
           }        
             else if(item&&item.elementKey==='calendar'){
            calendar=item
           }        
          }
            )
           } 

    const allpagenavigate=(item)=>{
     let heading=item&&item.name
      // console.log( item.elementKey);
      if(item&&item.elementKey==='announcement'){
      props.navigation.navigate('Workeranncouncement',{applanguage,heading,nodata})
      }
      else if(item&&item.elementKey==='posh'){
        props.navigation.navigate('Posh',{heading,nodata,download})
      }
      else if(item&&item.elementKey==='training'){
        props.navigation.navigate('Workertraining',{heading,video,pdf,nodata})
      }
      else if(item&&item.elementKey==='photo'){
        props.navigation.navigate('Photogallery',{heading,nodata})
      }
      else if(item&&item.elementKey==='myvoice'){
        props.navigation.navigate('Myvoice',{heading,myvoice,raise})
      }
      else if(item&&item.elementKey==='helpdesk'){
        props.navigation.navigate('Workerhelpdesk',{heading,raise_a_ticket_new,myticket,})
      }
      else if(item&&item.elementKey==='survey'){
        props.navigation.navigate('Workersurvey',{heading,nodata})
      }
      else if(item&&item.elementKey==='umang'){
        Linking.openURL('https://web.umang.gov.in/landing/')
      }
      else if(item&&item.elementKey==='emergency'){
       
        props.navigation.navigate('Workeremgcontact',{heading,nodata})

      }
    }
    const gotoprofilepage=()=>{
      props.navigation.navigate('Profile',{profileud,chanelang,logout})
    }
    const allpagenavigate2=(item)=>{
     let heading=item&&item.name
    
      if(item&&item.elementKey==='tracker'){
      props.navigation.navigate('MoodSelect')
      }
      else if(item&&item.elementKey==='stories'){
        props.navigation.navigate('StoryCard',heading)
        }
        else if(item&&item.elementKey==='music'){
          props.navigation.navigate('Music',{medmusic,headmusic,gedmusic})
          }
          else if(item&&item.elementKey==='quotes'){
            props.navigation.navigate('Quotes',heading)
            }
      
    
      else if(item&&item.elementKey==='training'){
        props.navigation.navigate('Workertraining')
      }
      else if(item&&item.elementKey==='analysis'){
        props.navigation.navigate('MoodAnalysis',{heading,bubble,calendar})
      }
      else if(item&&item.elementKey==='breathing'){
        props.navigation.navigate('Breathingex',heading)
      }
    
     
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

//  console.log(usedataa,subdata2);
    return (
      
   
        <View style={{flex:1,backgroundColor:"white"}}>
   
   <View>
   {subdata2===usedataa?            
 
            null      
            :
           (dataload?
           
          null
          :  <Modal
          transparent={true}
          visible={true}
        >
          <View style={{
            backgroundColor: '#000000aa',
            flex: 1
          }}>
            <View style={{
              alignItems: 'center',
              marginTop: 16,
              backgroundColor: '#fff',
              width: '20%',
              top: screenHeight * 0.26,
              zIndex: 10,
              left: screenWidth * 0.42,
              borderRadius: 60,
            }}>
        
        
            </View>
        
            <View style={{
              width: screenWidth - 59,
              // paddingBottom: 12,
              backgroundColor: 'white',
              borderRadius: 8,
              marginLeft: 30,
              marginRight:30,
              marginTop: screenHeight * 0.20
        
            }}>
        
        
              <View style={{
                alignSelf:'center',
              }}>
             
              </View>
              <View style={{
                // left: '29 %',
        
        
              }}>
                <Text style={{ color:'#3D405B', fontSize: screenWidth*0.035,marginTop:screenWidth*0.042,marginLeft:screenWidth*0.042,marginBottom:screenWidth*0.042,fontFamily:'Poppins-SemiBold',}}>Language Not Found</Text>
        
                
              </View>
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
              <View style={{
               
                justifyContent: 'center',
                marginTop: 16,
              
              }}>
     
              </View>
            </View>
          </View>
        </Modal>)
     
          }         
                        </View>
   <LinearGradient colors={["white","white"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
  <View style={{paddingLeft:screenWidth*0.042,flexDirection:"row",justifyContent:"space-between",paddingRight:screenWidth*0.042,paddingBottom:8,paddingTop:8}}>
 
             <Image source={require('../../Statics/uday_logo1.png')} style={{ height:screenHeight*.055,width:screenWidth*0.35,resizeMode:'contain' ,paddingTop:screenHeight*0.0 }} />
<View style={{flexDirection:'row'}}>       
             {/* <Image source={require('../../Statics/not.png')} style={{ height:screenWidth*0.11, width: screenWidth*0.11, borderRadius:100 ,marginRight:screenWidth*0.042}} /> */}

           <TouchableOpacity  activeOpacity={0.6} onPress={() => gotoprofilepage()}>
           <View>
{user12profile?
    <Image source={{uri:user12profile?user12profile:null}}style={{ height:screenWidth*0.11, width: screenWidth*0.11, borderRadius:100 }} />
:
                <Image source={require('../../Statics/ic_profile.png')} style={{ height:screenWidth*0.11, width: screenWidth*0.11, borderRadius:100 }} />
}
</View>

           
             </TouchableOpacity>
           </View>
           </View> 
          
           {/* <View style={{marginRight:screenWidth*0.042,marginLeft:screenWidth*0.042,marginTop:screenWidth*0.042}}>
         
       
           </View> */}
           {usehome?
            <View style={{flex:1,}}>
{/* <Text style={{color:'#3D405B',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold',marginLeft:screenWidth*0.042}}>
{reelsud&&reelsud.name?reelsud.name:'Reels'}
</Text> */}

<View style={{marginTop:screenWidth*0.02,}}>
          <FlatList
     data={getReels}
     maxToRenderPerBatch={4}
	 showsHorizontalScrollIndicator={false}
	 showsVerticalScrollIndicator={false}
     windowSize={10}       
    //  marginBottom={screenWidth*0.18}
     numColumns={numColumns}    
     updateCellsBatchingPeriod={4}   
     initialNumToRender={4}
     keyExtractor={(getReels) => getReels.id.toString()}
    

     renderItem={({ item ,index}) => (
      
         <View style={{}}>
      <CardStories
      index={index}
      title={item&&item.name}
      desctwo={item&&item.desc}
         imageUrl={item&&item.videoLink}
         onPress={() =>reelspage(item,getReels,index)}
         
       />
       </View>
       )}
     />

</View>

        
  

              </View>
            : <ScrollView showsVerticalScrollIndicator={false}>
        
        
        
            <View style={{flexDirection:'row',marginLeft:screenWidth*0.042}}>

{getHomePageUday&&getHomePageUday.list1.length>0?
getHomePageUday.list1.map((item,i)=>
(item.elementKey==="category"?

<Text style={{color:'#3D405B',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold'}}>
{item.name}
</Text>
:null
)
):null}


</View>


<View style={{marginRight:screenWidth*0.0,marginBottom:screenWidth*0.042}}>
<View style={{flexDirection:'row',flexWrap:'wrap'}}>
{getHomePageUday&&getHomePageUday.list1.length>0?
            getHomePageUday.list1.map((item,i)=>
            (item.elementKey==="category"?
            null:
          
            <TouchableOpacity activeOpacity={0.7} onPress={()=>allpagenavigate(item)}>
<View style={{paddingLeft:screenWidth*0.042,paddingTop:screenWidth*0.031 }}>
<View>

                                   <Image source={{uri:item&&item.imageLink}}style={{   marginTop:screenWidth*0.021,
                                      width: screenWidth*0.1972,
                                      height: screenWidth*0.1972,borderRadius:100}} />
                                  </View>
                                  
                                  <View style={styles.containerMain}>
                          
                                 { item && item.elementKey==='announcement'?
                               
                               <Text style={{textAlign:'center',alignSelf:'center',fontFamily:'Poppins-Regular',fontSize:screenWidth*0.030,color:'#79798D',width:screenWidth*0.19}} numberOfLines={1}>{item&&item.name}</Text>:
  <Text style={{textAlign:'center',alignSelf:'center',fontFamily:'Poppins-Regular',fontSize:screenWidth*0.028,color:'#79798D',width:screenWidth*0.19}}>{item&&item.name}</Text>
                                   }
                              </View>

</View>
</TouchableOpacity>
            )
            ):null}


</View>




</View>
<View style={{marginTop:screenWidth*0.042}}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
{getHomePageUday&&getHomePageUday.list2.length>0?
            getHomePageUday.list2.map((item,i)=>
            (item.elementKey==="category"?
            
<Text style={{color:'#3D405B',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold',marginLeft:screenWidth*0.042}}>
{item.name}
</Text>
:null
            )
            ):null}
          {/* <Text style={{color:'#00BCD4',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold'}}>
            SEE ALL
          </Text> */}
          </View>
          <View style={{marginRight:screenWidth*0.0,marginBottom:screenWidth*0.2}}>
<View style={{flexDirection:'row',flexWrap:'wrap'}}>
{getHomePageUday&&getHomePageUday.list2.length>0?
            getHomePageUday.list2.map((item,i)=>
            (item.elementKey==="category"?
            null:
          <TouchableOpacity activeOpacity={0.7} onPress={()=>allpagenavigate2(item)}>
<View style={{paddingLeft:screenWidth*0.042,paddingTop:screenWidth*0.031 }}>
<View>

                                   <Image source={{uri:item&&item.imageLink}}style={{   marginTop:screenWidth*0.021,
                                      width: screenWidth*0.1972,
                                      height: screenWidth*0.1972,borderRadius:100}} />
                                  </View>
                                  <View style={styles.containerMain}>
                          
                                  
  <Text style={{textAlign:'center',alignSelf:'center',fontFamily:'Poppins-Regular',fontSize:screenWidth*0.028,color:'#79798D',width:screenWidth*0.19}}>{item&&item.name}</Text>

                              </View>

</View>
</TouchableOpacity>  
            )
            ):null}

{/* <TouchableOpacity onPress={()=>props.navigation.navigate('Reels')}>
<Text>
  hi
</Text>
</TouchableOpacity> */}
</View>
</View>
</View>



{/* <Reels videos={videos1} /> */}
          </ScrollView>}
            <View style={{position:'absolute',bottom:screenWidth*0.042,flexDirection:'row',alignSelf:'center'}}>

              <TouchableOpacity activeOpacity={0.7} onPress={()=>sethome(false)}>
            <LinearGradient colors={usehome?["white","white"]:["#1DE9B6","#00BCD4"]}  
 
             style={{flexDirection:'row',elevation:6,paddingTop:screenWidth*0.03,paddingLeft:screenWidth*0.042,backgroundColor:usehome?'white':'white',paddingBottom:screenWidth*0.026,paddingRight:screenWidth*0.035,borderTopLeftRadius:50,borderBottomLeftRadius:50}}>
             {usehome?
                  <Image source={require('../../Statics/home.png')} style={{ height:screenWidth*0.06, width: screenWidth*0.06, }} />
              :
              <Image source={require('../../Statics/home_active.png')} style={{ height:screenWidth*0.06, width: screenWidth*0.06, }} />
              
          
             }
              <Text style={{fontSize:screenWidth*0.035,fontFamily:'Poppins-Regular',color:usehome?'#79798D':'white',paddingLeft:screenWidth*0.021,paddingTop:screenWidth*0.005}}>
{homeud&&homeud.name?homeud.name:'Home'}
</Text>
</LinearGradient>
</TouchableOpacity>
<TouchableOpacity activeOpacity={0.7} onPress={()=>reelsbutton()}>
<LinearGradient 
colors={usehome?["#1DE9B6","#00BCD4"]:["white","white"]}  
 
 style={{flexDirection:'row',elevation:6,paddingTop:screenWidth*0.03,paddingLeft:screenWidth*0.042,backgroundColor:usehome?'white':'white',paddingBottom:screenWidth*0.026,paddingRight:screenWidth*0.042,borderTopRightRadius:50,borderBottomRightRadius:50}}>
   {usehome?
  <Image source={require('../../Statics/reels_active.png')} style={{ height:screenWidth*0.06, width: screenWidth*0.06, }} />

:
<Image source={require('../../Statics/reels.png')} style={{ height:screenWidth*0.06, width: screenWidth*0.06, }} />
}

<Text style={{fontSize:screenWidth*0.035,fontFamily:'Poppins-Regular',color:usehome?'white':'#79798D',paddingLeft:screenWidth*0.021,paddingTop:screenWidth*0.005}}>
{reelsud&&reelsud.name?reelsud.name:'Reels'}
</Text>
</LinearGradient>
</TouchableOpacity>
</View>
        </View>
      
    
    )
}
const styles = StyleSheet.create({
  containerMain: {
  

    top: 8,
    alignSelf:'center'
  },

});


function mapStateToProps (state) {
  const { dashboard } = state;
         return {
        dashboard
    }
};
 
export default connect(mapStateToProps)(Home);