import React from "react";
import { View, StyleSheet, Image, useWindowDimensions,TouchableWithoutFeedback } from "react-native";
// import HTMLView from 'react-native-htmlview';




import Text from "./Text";
import colors from "../config/colors";
import { Colors } from "react-native/Libraries/NewAppScreen";

function CardAppointment({ name, slot, day, isResolved }) {
  const contentWidth = useWindowDimensions().width;

  return (
    <TouchableWithoutFeedback >
    <View style={styles.card}>

<View style={styles.container}>
       

         
<View style={styles.detailsContainer}>
        <Text style={styles.titles} >
          {day}
        </Text>
        <Text style={styles.titles}>
          {slot}
        </Text>
        </View>
      <View style={styles.details}>
        <Text style={styles.title, marginBottom= 16} numberOfLines={2} >
          {name}
        </Text>

        

          {isResolved== false ? (
        <Text style={styles.title} numberOfLines={1}>
          {"Not Resolved"}
           </Text>
      ) : (
        <Text style={styles.title} numberOfLines={1}>
        {"Resolved"}
         </Text>
      )}

       
      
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
    marginBottom: 20,
    width:"100%",
    overflow: "hidden",
  },
  detailsContainer: {
    width: "40%",
    padding: 20,
    backgroundColor: colors.accent
  },
  details: {
    width: "60%",
    padding: 20,
   
  },
  image: {
    width: "40%",
    
    borderRadius: 15,
  },
  subTitle: {
    color: colors.secondary,
    fontWeight: "bold",
  },
  title: {
    marginBottom: 7,
    fontSize: 18
  },

  title: {
    color: colors.black,
  },

  titles: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "bold"
  },

  webview: {
height: 60
  },
   container: {
    
    flexDirection: "row",
    
    backgroundColor: colors.white,
  },

});

export default CardAppointment;
