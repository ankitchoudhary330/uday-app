import React from "react";
import { View, StyleSheet, Image, useWindowDimensions, TouchableWithoutFeedback, Dimensions } from "react-native";
// import HTMLView from 'react-native-htmlview';

let wwidth= Dimensions.get('window').width



import Text from "./Text";
import colors from "../config/colors";
import { measure } from "react-native-reanimated";
import CardDailyHabit from "./CardDailyHabit";
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";

const numColumns = 2;
const size = Dimensions.get('window').width / numColumns;
const numColumns1 = 1;
const size2 = Dimensions.get('window').width / numColumns1;
const numColumns3 = 2;
const size3 = Dimensions.get('window').height / numColumns3;
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
function CardDailyHabitnew({ title, Notstart, background,title1, totalstatus, dailyex, totalex, imageUrl, onPress }) {
    const contentWidth = useWindowDimensions().width;


    return (
        <TouchableWithoutFeedback onPress={onPress}>

            <View style={{
                borderRadius: 15,

                // backgroundColor: colors.primary,
                // marginBottom: 16,
                // height:screenHeight*0.0,
              
                overflow: "hidden", width: size - 24, backgroundColor: background, borderRadius: 15,  overflow: "hidden",
            }} >




                <Text style={styles.title}numberOfLines={2} >
           {title+title1}

                </Text>
                <>
                    {totalstatus == 0 ?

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
        // height: screenHeight * 0.40,
    },
    detailsContainer: {
        width: "70%",
        // height: screenHeight * 0.40,
    },
    image: {
        width: size-70,
        resizeMode: 'contain',
        height:  size-70,
// alignSelf:'baseline',
        marginBottom: 12,
        marginTop: 4,
        alignSelf: 'center',
        // position:'relative',
       


    },
    subTitle: {
        color: colors.secondary,
        fontWeight: "bold",

    },
    title: {

        color: '#002325',
       
    //   numberOfLines:2,
    fontFamily:'Source-SemiBold' ,
//    height:size3-203,
        marginTop: 16,
        marginBottom:8,
        marginLeft: 14,
        marginRight: 16,
       fontSize:0.035*wwidth,
    },
    Notstart: {

        color: '#002325',
        opacity: 0.7,
        // marginTop: 4,
        marginLeft: 9,
        fontSize:0.035*wwidth,
        fontFamily:'Source-Regular' 
    },
    dailyex: {


        color: '#002325',
        opacity: 0.7,
        // marginTop: 4,
        marginLeft: 8,
        fontFamily:'Source-Regular' ,fontSize:0.035*wwidth

    },
    webview: {
        height: 60
    },
    container: {
        backgroundColor: 'blue',


        backgroundColor: colors.white,
    },

});

export default CardDailyHabitnew;
