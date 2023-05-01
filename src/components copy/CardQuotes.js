import React from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,Dimensions
} from "react-native";

import Text from "./Text";
import colors from "../config/colors";

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
function CardQuotes({ imageUrl,onPress }) {
  // console.log(imageUrl);
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={styles.card}>
      <Image style={styles.image} source={{ uri: imageUrl }} />
      </View>
      </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
   
  flex:1,
    // backgroundColor: 'red',
    // marginBottom: 20,
    marginLeft:screenWidth*0.042,marginRight:screenWidth*0.042,marginBottom:screenWidth*0.042
  
  },
  detailsContainer: {
    // padding: 20,
  },
  image: {
    borderRadius: 20,
    // width: '100%',
    height: screenWidth*0.6,
    resizeMode:'cover'
    
  },
  subTitle: {
    color: colors.secondary,
    fontWeight: "bold",
  },
  title: {
    // marginBottom: 7,
  },
});

export default CardQuotes;
