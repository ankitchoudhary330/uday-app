
import React, { useState, useEffect } from 'react';
import {
  Platform, StyleSheet, View, Text,BackHandler, ScrollView, ActivityIndicator,
  Image, TouchableOpacity, Alert, ImageBackground,Dimensions, TextInput, Button, StatusBar
} from 'react-native';
import TrackPlayer, {useProgress ,usePlaybackState} from 'react-native-track-player';
// import { useParams } from 'react-router-dom';
import Slider from '@react-native-community/slider';

import LinearGradient from 'react-native-linear-gradient';

import { CONST } from "../../_config/index"
const screenWidth = Dimensions.get('window').width;

const formatTime =(secs)=>{
  let minutes =Math.floor(secs/60);
  let seconds=Math.ceil(secs-minutes*60)
  if(seconds<10) seconds =`0${seconds}`
  return `${minutes}:${seconds}`
}
export default function Musicinner({navigation,route}) {
  const {music, musicfull} = route.params;
  // const {navigate} = navigate;
  // console.log("sggsgs",music,musicfull);
  const {position,duration} = useProgress()
  const PlaybackState= usePlaybackState();
  
useEffect(()=>{
  const backAction = () => {
    TrackPlayer.reset();

    // navigation.goBack()
    setisPause(true) 
    // TrackPlayer.destroy
  
    navigation.navigate('Music')


    return true;
  };

  const backHandler = BackHandler.addEventListener(
    "hardwareBackPress",
    backAction
  );

  return () => backHandler.remove();




},[PlaybackState])

// {PlaybackState==='idle'?

//     TrackPlayer.setupPlayer()
//     :null
// }
// if(TrackPlayer.setupPlayer){
//   alert('yes')
// }

  // console.log('msicss',PlaybackState);
  const [ isPause,setisPause] = useState(true);
 
  // const [ isPause] = useState(false);

  
  // const { music,loading } = p.params;
  let listing=music;
  
  
  let base_url=musicfull;
      const imageurl=musicfull + music.imageLink;


  const  startMusic  =async (listing,base_url)=> {


 
      // await TrackPlayer.setupPlayer();
  
      await TrackPlayer.add([{
 
          url:base_url+listing.audioLink ,
        }]);
  
      await TrackPlayer.play();
  
    // TrackPlayer.setupPlayer().then(async() => {
    //   // TrackPlayer.reset
    //   console.log('Player set')
    //   TrackPlayer.add([{
 
    //   url:base_url+listing.audioLink ,
    // }]);
    // await TrackPlayer.play();
    // console.log('state : '+ await TrackPlayer.getState())
  
  setisPause(false)
  
  
  

   }

  function  pauseall()
   {
     if(PlaybackState==='playing' ){
      TrackPlayer.pause();
       setisPause(true)
     }
     else if(PlaybackState==='paused' ){
      TrackPlayer.play();
      
       setisPause(false)
     }
 };
   
 function goback(){
 
  
  // TrackPlayer.stop();
  TrackPlayer.reset();

  // navigation.goBack()
  setisPause(true) 
  // TrackPlayer.destroy

  navigation.navigate('Music')

}

const handleChange =(val)=>{
  // console.log('value,',val)
  TrackPlayer.seekTo(val);
}

const valew=(mins)=>{
  let minutes =Math.floor(mins/60);
}
function log(){
  TrackPlayer.play
}
   return (
      
  
   
<View style={{flex:1}}> 
<LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
    <ImageBackground style={{flex:1,   left: 0,
                                            top: 0,
                                            opacity: 0.85,
                                            backgroundColor: 'black',}} source={{uri: imageurl}}>

                  < TouchableOpacity  activeOpacity={0.7} onPress={() => goback()}>
                          <Image style={{ 
                                              width:25,
                                              height:25,
                                             
                                           margin:16
                                              
                                          }} source={require('../../../Statics/img/ic_arrow_back_white3x.png')}/>
                          </TouchableOpacity>

    
    {/* <ImageBackground source={require('../../Statics/bg_overly.png')} style={{flex:1, flexDirection: 'column'}}> */}
    <View style={{flex:7, alignContent:'center', justifyContent:'center',alignSelf:"center"}}>

<Text style={{color:"#fff",  alignSelf:"center", fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.050}}>
{listing&&listing.name}
</Text>

<Text style={{color:"#fff",  alignSelf:"center", fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.045}}>
{listing&&listing.composer}
</Text>

<Text style={{color:"#fff",  alignSelf:"center",fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.050,margin: 16, textAlign:"center", marginTop: 20}}>
{listing&&listing.desc}
</Text>
<View style={styles.MainContainer}>

{/* <Text style = {{fontSize: 20}}>Slider Value = {this.state.SliderValue}</Text> */}



</View>

    
</View>

<View style={{flexDirection:'row',marginBottom:16,justifyContent:'space-evenly'}}>
<Text style={{color:'white',fontSize:16,marginLeft:16}} >{formatTime(position)}</Text>
<Slider
                    style={{ width:'75%' }}
                    minimumValue={0}
                    maximumValue={duration}
                    minimumTrackTintColor="#FFFFFF"
                    maximumTrackTintColor="#ffffff9e"
                    thumbTintColor="white"
                    value={position}
                    onSlidingComplete={handleChange}
                />
                 <Text style={{color:'white',fontSize:16,marginRight:16}}>{formatTime(duration)}</Text>
                </View>
<View style={{flex:1, justifyContent:"flex-end", flexDirection:"column",marginTop:16}}>

    <View style={{ flexDirection:"row",justifyContent:"space-between",marginBottom:54,marginLeft:16,marginRight:16}}>

    <View style={{}}>
       
        {/* <Image source={require('../../../Statics/img/ic_back3x.png')} style={{width:40, height:40, alignSelf:"center"}}></Image> */}

        {/* </TouchableOpacity> */}
      </View>
      
    <View style={{}}>
       <Text></Text>
       {/* <Image source={require('../../Statics/ic_shuffle3x.png')} style={{width:25, height:25, marginTop:8}}></Image> */}

       {/* </TouchableOpacity> */}
     </View>
     
     
    {/* < Text>{AppPlayer.secondsToHHMMSS(Math.floor(progress.position || 0))}</Text> */}
  
         
      <View style={{}}>
  
  {PlaybackState==='idle'?

<TouchableOpacity onPress={()=>startMusic(listing,base_url)}>
<Image source={require('../../../Statics/img/ic_play3x.png')} style={{width:40, height:40, alignSelf:"center"}}></Image>

</TouchableOpacity>
:
<>
{PlaybackState==='connecting'?



<ActivityIndicator style={{width:40, height:40, alignSelf:"center"}} size="large" color='white' />
:
<>
        {isPause?
        
        <TouchableOpacity activeOpacity={1} onPress={()=>pauseall(listing,base_url,)}>
<Image source={require('../../../Statics/img/ic_play3x.png')} style={{width:40, height:40, alignSelf:"center"}}></Image>
</TouchableOpacity>
         :
         <TouchableOpacity activeOpacity={1} onPress={()=>pauseall(listing,base_url)}>
        <Image source={require('../../../Statics/img/ic_pause3x.png')} style={{width:40, height:40, alignSelf:"center"}}></Image>
        </TouchableOpacity>
        }

</>
  }

        </>
}
        
      </View>
      <View style={{}}>
        {/* <TouchableOpacity onPress={()=>this.stopMusic(listing)}> */}
        {/* <Text style={{textAlign:'center'}}>STOP</Text> */}
        <Text></Text>
        {/* <Image source={require('../../Statics/ic_repeat3x.png')} style={{width:25, height:25, marginTop:8}}></Image> */}

        {/* </TouchableOpacity> */}
      </View>
     

      <View style={{}}>
        {/* <TouchableOpacity onPress={()=>this.stopMusic(listing)}> */}
        {/* <Text style={{textAlign:'center'}}>STOP</Text> */}
        {/* <Image source={require('../../../Statics/img/ic_next3x.png')} style={{width:40, height:40, alignSelf:"center"}}></Image> */}

        {/* </TouchableOpacity> */}
      </View>
</View>

</View>
</ImageBackground>

    {/* </ImageBackground> */}
    </View>
    
  
  );
}


const styles = StyleSheet.create({

MainContainer :{



  margin: 10
   
  },
screen: {
  // paddingTop: StatusBar.currentHeight,

  flex:1
},

});

