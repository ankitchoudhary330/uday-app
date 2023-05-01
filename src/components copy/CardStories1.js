import React from "react";
import { View, StyleSheet, Image, useWindowDimensions, TouchableWithoutFeedback ,Text} from "react-native";
// import HTMLView from 'react-native-htmlview';


// import RenderHtml from 'react-native-render-html';


// import Text from "./Text";
import colors from "../config/colors";
import {Dimensions} from 'react-native'
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
function CardStories({ title, subTitle, imageUrl, onPress }) {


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



          <Image style={styles.image} source={{ uri: imageUrl }} />
          <View style={styles.detailsContainer}>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>

         
<View style={{paddingRight:4}}>

    <Text style ={{ color: '#79798D',
    // marginBottom: 7,
    fontSize:screenWidth*0.035
    ,fontFamily:'Source-Regular'
   }} numberOfLines={4}>{subTitle}</Text>

</View>

          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    backgroundColor: colors.white,
    marginBottom: 15,
    marginTop:1,
    // width: "100%",
    overflow: "hidden",
    elevation:6,
    marginLeft:16,marginRight:16
  },
  detailsContainer: {
    width: "63%",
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
    flexDirection: "row",
    // height: 150,
    backgroundColor: colors.white,
  },

});

export default CardStories;
