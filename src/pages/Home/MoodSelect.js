import React,{useState,useEffect} from 'react'
import { View ,StatusBar,Text,Dimensions,StyleSheet,Image, ImageBackground, TouchableOpacity, TextInput, } from 'react-native'
import Slider from '@react-native-community/slider';
import { color } from 'react-native-reanimated';
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const thumb = require('../../../Statics/Rectangle.png');
import { dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';

import moment from 'moment';
const date= moment().format('DD-MM-YYYY')
function MoodSelect(props) {
let [value1,setvalue]=useState(1)
 
let[showcard,setshowcard]=useState(false)
let[usecomment,setcomment]=useState('')

// let handleSelectMood=()=>{
 
// }
const handleSelectMood = (value1) => {

  setshowcard(true)
 

}
// console.log(value1);

useEffect(() => { 
 



  props.dispatch(dashboardActions.getUdayTranslation());
  
}, [] )

let { dashboard } = props;
let { getUdayTranslation} = dashboard;
// console.log(getHomePageUday);


let feeling=''
let joyfull=''
let relaxed=''
let motivated=''
let angry=''
let sad=''
let lonely=''
let continue2=''
let today=''
let wewould=''
let writehere=''
let done=''

if(getUdayTranslation&&getUdayTranslation.length>0){
  getUdayTranslation.map((item,i)=>{
  
    if(item&&item.elementKey==='feeling'){
      feeling=item
     }

else if(item&&item.elementKey==='joyfull'){
  joyfull=item
 }
 else if(item&&item.elementKey==='relaxed'){
  relaxed=item
 }
 else if(item&&item.elementKey==='motivated'){
  motivated=item
 }
 else if(item&&item.elementKey==='angry'){
  angry=item
 }
 else if(item&&item.elementKey==='lonely'){
  lonely=item
 }
 else if(item&&item.elementKey==='sad'){
  sad=item
 }
 else if(item&&item.elementKey==='writehere'){
  writehere=item
 }
 else if(item&&item.elementKey==='continue2'){
  continue2 = item
 }

 else if(item&&item.elementKey==='continue2'){
  continue2 = item
 }
 else if(item&&item.elementKey==='today'){
  today = item
 }
 else if(item&&item.elementKey==='wewould'){
  wewould = item
 }
 else if(item&&item.elementKey==='done'){
  done = item
 }

     
  }
  )
}

const mooodmake=(value1)=>{
  let data = {
    number: value1,
    desc: usecomment
  }

  // let datatemp = {
  //   date: moment().format('YYYY-MM-DD')

  // }
  // console.log("data",data);
 props.dispatch(dashboardActions.makeDailyHappiness(data));
 props.navigation.navigate('Home')
}
const handleLoginInput = (text) => {

  setcomment(text)
  // console.log(usecomment);
}

let lastMoodName=''

if (value1 === 1) {
  lastMoodName = joyfull&&joyfull.name?joyfull.name:'Joyful';
}
else if (value1 === 2) {
  lastMoodName = relaxed&&relaxed.name?relaxed.name:'Relaxed';
}
else if (value1 === 3) {
  lastMoodName = motivated&&motivated.name?motivated.name:'Motivated';
}
else if (value1 === 4) {
  lastMoodName = angry&&angry.name?angry.name:'Angry';
}
else if (value1 === 5) {
  lastMoodName = lonely&&lonely.name?lonely.name:'Lonely';
}
else if (value1 === 6) {
  lastMoodName = sad&&sad.name?sad.name:'Sad';
}

  return (
    <View style={{flex:1,backgroundColor:'#CCEFF1'}}>

<LinearGradient colors={["#CCEFF1","#CCEFF1"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
            
      {showcard?
      <View>
        <TouchableOpacity activeOpacity={0.7} onPress={()=>setshowcard(false)}>
        <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenWidth*0.08,
                                        height: screenWidth*0.08,
                                        marginTop: 16,
                                        marginLeft: screenWidth*0.042,zIndex:10

                                    }} source={require('../../../Statics/back_arrow.png')} />
                                    </TouchableOpacity>
                                    <View style={{margin:screenWidth*0.042}}>
<Text style={{fontSize:screenWidth*0.060,fontFamily:'Poppins-SemiBold',color:'#002325'}}>
{wewould&&wewould.name?wewould.name:'We would love to know what makes you'} {lastMoodName}.
</Text>
<TextInput 
style={{color:'#002325'}}
fontFamily='Poppins-SemiBold'
fontSize={screenWidth*0.040}
placeholderTextColor={'#007A82'}
placeholder={writehere&&writehere.name?writehere.name:'write here (optional)'}
multiline={true}


// name="email"
onChangeText={(text) => handleLoginInput(text)}
// value={email}

numberOfLines={4}
/>

                                    </View>
                                    
                                    </View>:
      <View>
<View>

</View>
<View style={{}}>
< TouchableOpacity activeOpacity={0.7} onPress={() => props.navigation.navigate('Home')}>
                                    <Image style={{
                                        justifyContent: 'flex-start',
                                        width: screenWidth * 0.07,
                                        height: screenWidth * 0.07,
                                        // resizeMode: 'contain',
                                        marginTop:screenWidth*0.03,marginLeft:16,marginBottom:0

                                    }} source={require('../../../Statics/Close2.png')} />
                                </TouchableOpacity>
<Text style={{color:'#002325',fontSize:screenWidth*0.055, marginTop:screenWidth*0.03,fontFamily:'Poppins-SemiBold',alignSelf:"center"}}>{feeling&&feeling.name?feeling.name:'How are you feeling'}</Text>
<Text></Text>
</View>
{/* <TouchableOpacity activeOpacity={0.7} onPress={()=>props.navigation.navigate('MoodAnalysis')}> */}
<View style={{backgroundColor:'#00AFB9',alignSelf:'center',marginTop:screenWidth*0.042,marginBottom:screenWidth*0.042,borderRadius:8,flexDirection:'row'}}>
 
<Image style={{
                                        // justifyContent: 'flex-start',
                                        width: screenWidth * 0.05,
                                        height: screenWidth * 0.05,marginTop:screenWidth*0.018,
                                        // resizeMode: 'contain',
                                marginLeft:screenWidth*0.040

                                    }} source={require('../../../Statics/calendar.png')} />
 
  <Text style={{padding:8,paddingLeft:12,paddingRight:screenWidth*0.042,color:'white',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>{today&&today.name?today.name:'Today'}, {date}

  </Text>
</View>
{/* </TouchableOpacity> */}
<View>
  
{value1===6?

<View>
  
  <ImageBackground style={{height:screenHeight*1,marginTop:screenWidth*0.05}} source={require('../../../Statics/backside.png')}>
<Image source={require('../../../Statics/sad2.png')}
                            style={{
                              
                            marginTop:screenWidth*0.0,
                        alignSelf:'center',
                        // resizeMode:'contain',
                        height: screenWidth*0.6,
                        width: screenWidth*0.6

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20,
                          ,zIndex:-100
                             
                            }} />
                            {/* <View style={{backgroundColor:'#CCEFF1',opacity:0.7,height:'50%',marginTop:-100}}></View> */}
                           
                            <Text style={{alignSelf:'center',marginTop:screenWidth*0.042,color:'#007A82',fontSize:screenWidth*0.050,fontFamily:'Source-Regular'}}>{sad&&sad.name?sad.name:'Sad'}</Text>
                           
                            </ImageBackground>
                            </View>
                            :null}
                            {value1===5?
                            <View>
                              <ImageBackground style={{height:screenHeight*1,marginTop:screenWidth*0.05}} source={require('../../../Statics/backside.png')}>
<Image source={require('../../../Statics/lonely.png')}
                            style={{
                              
                              marginTop:screenWidth*0.0,
                              alignSelf:'center',
                              // resizeMode:'contain',
                              height: screenWidth*0.6,
                              width: screenWidth*0.6
                                ,zIndex:-100
                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                                                        <Text style={{alignSelf:'center',marginTop:screenWidth*0.042,color:'#007A82',fontSize:screenWidth*0.050,fontFamily:'Source-Regular'}}>{lonely&&lonely.name?lonely.name:'Lonely'}</Text>
                                                        </ImageBackground>
                            </View>
                            :null}
                                                         {value1===4?
                            <View>
                              <ImageBackground style={{height:screenHeight*1,marginTop:screenWidth*0.05}} source={require('../../../Statics/backside.png')}>
<Image source={require('../../../Statics/angry.png')}
                            style={{
                              
                              marginTop:screenWidth*0.0,
                              alignSelf:'center',
                              height: screenWidth*0.6,
                              width: screenWidth*0.6
                                ,zIndex:-100
                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                                                        <Text style={{alignSelf:'center',marginTop:screenWidth*0.042,color:'#007A82',fontSize:screenWidth*0.050,fontFamily:'Source-Regular'}}>{angry&&angry.name?angry.name:'Angry'}</Text>
                                                        </ImageBackground>
                            </View>
                            :null}
                                 {value1===3?
                            <View>
                              <ImageBackground style={{height:screenHeight*1,marginTop:screenWidth*0.05}} source={require('../../../Statics/backside.png')}>
<Image source={require('../../../Statics/motivated.png')}
                            style={{
                              
                              marginTop:screenWidth*0.0,
                              alignSelf:'center',
                              // resizeMode:'contain',
                              height: screenWidth*0.6,
                              width: screenWidth*0.6
                                ,zIndex:-100
                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                                                        <Text style={{alignSelf:'center',marginTop:screenWidth*0.042,color:'#007A82',fontSize:screenWidth*0.050,fontFamily:'Source-Regular'}}>{motivated&&motivated.name?motivated.name: 'Motivated'}</Text>
                                                        </ImageBackground>
                            </View>
                            :null}
                                                             {value1===2?
                            <View>
                              <ImageBackground style={{height:screenHeight*1,marginTop:screenWidth*0.05}} source={require('../../../Statics/backside.png')}>
<Image source={require('../../../Statics/relaxed.png')}
                            style={{
                              
                              marginTop:screenWidth*0.0,
                              alignSelf:'center',
                              height: screenWidth*0.6,
                              width: screenWidth*0.6
                                ,zIndex:-100
                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                                                        <Text style={{alignSelf:'center',marginTop:screenWidth*0.042,color:'#007A82',fontSize:screenWidth*0.050,fontFamily:'Source-Regular'}}>{relaxed&&relaxed.name?relaxed.name:'Relaxed'}</Text>
                                                        </ImageBackground>
                            </View>
                            :null}
                                    {value1===1?
                            <View>
                              <ImageBackground style={{height:screenHeight*1,marginTop:screenWidth*0.05}} source={require('../../../Statics/backside.png')}>
<Image source={require('../../../Statics/joyful.png')}
                            style={{
                              
                              marginTop:screenWidth*0.0,
                              alignSelf:'center',
                              // resizeMode:'contain',
                                      height: screenWidth*0.6,
                                      width: screenWidth*0.6
                                ,zIndex:-100
                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                                                        <Text style={{alignSelf:'center',marginTop:screenWidth*0.042,color:'#007A82',fontSize:screenWidth*0.050,fontFamily:'Source-Regular'}}>{joyfull&&joyfull.name?joyfull.name:'Joyful'}</Text>
                                                        </ImageBackground>
                            </View>
                            :null}
                            </View>
                            </View>
}
                            <View style={{position:'absolute',bottom:16,alignSelf:'center',zIndex:10}}>
{showcard?null:
                 <View style={{backgroundColor:"white",borderRadius:100,width:screenWidth/1.1,marginBottom:16}}>     
                            
        <Slider
  style={{alignSelf:'center',width: screenWidth/1.15, height: screenWidth*0.045, backgroundColor:'white'}}
//   style={styles.slider}
minimumValue={1}
maximumValue={6}
  value={1}
 step={1}
  onValueChange={(value)=>setvalue(value)}
  minimumTrackTintColor="white"
  maximumTrackTintColor="white"
  thumbImage={thumb}
/>
</View>   
} 
{showcard?
<TouchableOpacity activeOpacity={0.7} onPress={()=>mooodmake(value1)}>
<View style={{ backgroundColor:'#00AFB9',marginTop:16 ,borderRadius:8 ,width: screenWidth/1.1}}>
  <Text style={{paddingTop:screenWidth*0.027,paddingBottom:screenWidth*0.027, textAlign:'center',color:'white',fontSize:screenWidth*0.040,fontFamily:'Poppins-SemiBold'}}>
    {done&&done.name?done.name:'DONE'}
  </Text>
</View>
</TouchableOpacity>:
<TouchableOpacity activeOpacity={0.7} onPress={()=>handleSelectMood()}>
<View style={{ backgroundColor:'#00AFB9',marginTop:16 ,borderRadius:8 }}>
  <Text style={{fontSize:screenWidth*0.040,paddingTop:screenWidth*0.027,paddingBottom:screenWidth*0.027, textAlign:'center',color:'white',fontFamily:'Poppins-SemiBold'}}>
    {continue2&&continue2.name?continue2.name:'CONTINUE'}
  </Text>
</View>
</TouchableOpacity>
}
    </View>
    </View>
  )
}
const styles = StyleSheet.create({

    image: {
  
      // height: 360,
      // borderBottomLeftRadius: 30,
      // borderBottomRightRadius: 30,
      // backgroundColor: "#03A9F4",
  
  
      // overflow: "hidden"
    },
  
    itemContainer: {
      // width: size - 42,
      // height: screenHeight * 0.40,
     
      marginRight: 0,
      marginTop: 16,
      marginLeft: 16,
      
  },
  thumb: {
    width: 1000,
    height: 190,
    // backgroundColor: colors.primary,
    borderBottomRightRadius: 100,
    borderTopRightRadius: 100,
  
  },
  track:{
    height: 80,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
  },
  
    h1: {
      fontSize: 16,
      marginTop: -2,
      color: "rgba(255,255,255,1)",
  
      marginLeft: 16,
      marginBottom: 4
    },
    h2: {
  
      color: "rgba(255,255,255,1)",
      fontSize: 18,
      marginLeft: 16,
  
  
    },
  
  });
  
  function mapStateToProps (state) {
    const { dashboard } = state;
           return {
          dashboard
      }
  };
   
  export default connect(mapStateToProps)(MoodSelect);

// export default MoodSelect