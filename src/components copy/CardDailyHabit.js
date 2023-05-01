import React from "react";
import { View, StyleSheet, Image, useWindowDimensions, TouchableWithoutFeedback, Dimensions } from "react-native";
// import HTMLView from 'react-native-htmlview';




import Text from "./Text";
import colors from "../config/colors";
import { measure } from "react-native-reanimated";

const numColumns = 2;
const size = Dimensions.get('window').width / numColumns;

function CardExpertCat({ title, Notstart, background, dailyex, totalex, imageUrl, onPress }) {
  const contentWidth = useWindowDimensions().width;



  return (
    <TouchableWithoutFeedback onPress={onPress}>

      <View style={styles.card} style={{ width: size - 30, backgroundColor: background, borderRadius: 15, marginBottom: 4, overflow: "hidden", }} >




        <Text style={styles.title} numberOfLines={2}>
          {title}

        </Text>
        <>
          {totalex == 0 ?

            <Text style={styles.Notstart}>  Not Started</Text>
            :
            <Text style={styles.dailyex}>  {dailyex}/{totalex}</Text>
          }
        </>
        <Image style={styles.image} source={{ uri: imageUrl }} />
        <View style={styles.detailsContainer}>

        </View>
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
    width: 150,
    resizeMode:'contain',
    height: 160,
    
    marginBottom: 0,
   marginTop:8


  },
  subTitle: {
    color: colors.secondary,
    fontWeight: "bold",
  
  },
  title: {
    fontFamily:'Poppins-SemiBold',
    color: '#3D405B',
  
    // fontSize:'32pt',
    minHeight: 50,
    maxHeight: 50,
    marginTop: 8,
    marginLeft: 16,
    marginRight: 16,
    width:'75%'
  },
  Notstart: {

    color: '#76798B',
    marginTop: 4,
    marginLeft: 8,
    fontSize:16
  },
  dailyex: {

    color: '#76798B',
    marginTop: 4,
    marginLeft: 8,
    fontSize:16
    
  },
  webview: {
    height: 60
  },
  container: {
    backgroundColor: 'blue',


    backgroundColor: colors.white,
  },

});

export default CardExpertCat;
