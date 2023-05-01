import React from "react";
import { View, StyleSheet, Image, useWindowDimensions,TouchableWithoutFeedback,Dimensions } from "react-native";
// import HTMLView from 'react-native-htmlview';




import Text from "./Text";
import colors from "../config/colors";

function CardOverallAnalysis({ title, background, imageUrl,desc, onPress }) {
  const contentWidth = useWindowDimensions().width;

  return (
    <TouchableWithoutFeedback onPress={onPress}>

    <View style={styles.card} style={{width: "100%",height: undefined,backgroundColor: background, borderRadius:15, marginBottom:20, overflow:"hidden", flexDirection:"row", flex:3 }} >


       
<View style={{flexDirection:"column", flex:3 }}>
<Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.subTitle}>
          {desc}
        </Text>
</View>

       <Image style={styles.image} source={{ uri: imageUrl }} />
     
    </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    backgroundColor: colors.primary,
    marginBottom: 16,
    overflow: "hidden",
  },
  detailsContainer: {
    width: "70%",
    
  },
  image: {
    width: '100%',
    height: undefined,
    aspectRatio: 1,
    flex:2,
    alignSelf:"flex-end",
    marginBottom:16,
    marginRight: 16,
    marginEnd:16
  },
 
  title: {
  
    color: colors.white,
    fontWeight: "700", 
    minHeight: 50,
    maxHeight:50,
    marginTop: 8,
    marginLeft: 8
  },

  subTitle: {
  
    color: colors.white,
    fontWeight: "200", 
    minHeight: 50,
    maxHeight:50,
    marginTop: 8,
    marginLeft: 8
  },

  webview: {
height: 60
  },
   container: {
    backgroundColor: 'blue',
    
    
    backgroundColor: colors.white,
  },

});

export default CardOverallAnalysis;
