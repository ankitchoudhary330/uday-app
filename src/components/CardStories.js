import React,{useRef} from "react";
import { View, StyleSheet, Image, useWindowDimensions, TouchableWithoutFeedback ,Text} from "react-native";
// import HTMLView from 'react-native-htmlview';
import Video from 'react-native-video';


// import RenderHtml from 'react-native-render-html';


// import Text from "./Text";
import colors from "./colors";
import {Dimensions} from 'react-native'
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
function CardStories({  imageUrl,title,desctwo, onPress }) {

  const player = useRef(null);
// function getModifiedContent(text){
//   let text2 = ''
//   if(text){
//       text2 = text.replace(/<\/?span[^>]*>/g,"").replace(/<\/?p[^>]*>/g,"<p style='font-family:Poppins,sans-serif;font-weight:400;font-size: 16px;color:#77798C;'>")
//   }
//   return text2?text2:text
// }



  return (
    <TouchableWithoutFeedback onPress={onPress}>
     
      <View style={styles.card}>

      
<View style={styles.container}>
  
        <Video  style={{height:screenWidth*0.5, width: screenWidth*0.3, borderRadius:0}}  resizeMode={'cover'} source={{ uri:imageUrl&&imageUrl }} ref={player} onLoad={() => {
    player.current.seek(0); // this will set first frame of video as thumbnail
  }} paused={true}  bufferConfig={{
    minBufferMs: 100,
  maxBufferMs:200,
  bufferForPlaybackMs: 100,
  bufferForPlaybackAfterRebufferMs: 100
  }} />
<View style={{position:'absolute',bottom:screenWidth*0.042}}>
  
<Text style={{color:'white',paddingLeft:screenWidth*0.021,fontSize:screenWidth*0.030,fontFamily:'Poppins-SemiBold'}} numberOfLines={1}>
 {title&&title?title:''}
</Text>

<Text style={{color:'white',paddingLeft:screenWidth*0.021,fontSize:screenWidth*0.030,fontFamily:'Poppins-Regular'}} numberOfLines={1}>
 {desctwo&&desctwo?desctwo:''}
</Text>
</View>
</View>
</View>

    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {

    // backgroundColor: colors.white,
  
marginLeft:screenWidth*0.025,
    width: screenWidth*0.3,
  marginBottom:screenWidth*0.025,
    height:screenWidth*0.5,
    // elevation:6,
 
    
  },
  detailsContainer: {
    // width: "63%",
    padding: 16,
    elevation:3,
  },
  image: {
    width: "40%",
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15
    // borderRadius: 15,
  },
  subTitle: {
    color: '#3D405B',
    // marginBottom: 7,
    fontSize:screenWidth*0.035,marginRight:4
    ,fontFamily:'Poppins-SemiBold'
    ,opacity:0.7
  },
  title: {
    color: '#3D405B',
    marginBottom: screenWidth*0.021,
    fontSize:screenWidth*0.040
    ,fontFamily:'Poppins-SemiBold'
  },

  webview: {
    height: 60,

  },
  container: {
elevation:6,

    backgroundColor: "#FAF9F6",
  },

});

export default CardStories;
