
import React, { Component } from 'react';
import { View, Image, Text, Button, StyleSheet, Dimensions, ImageBackground, ScrollView, TouchableOpacity, Share,SafeAreaView,StatusBar } from "react-native";

// import HTMLView from 'react-native-htmlview';
import LinearGradient from 'react-native-linear-gradient';



import colors from "../../config/colors";

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
import RenderHtml from 'react-native-render-html';


class StoriesDetailsScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {


        }

    }
    componentDidMount() {


    }



    onShare = async (item, linkdd) => {
        // let imnkss = item.item.id
        try {
            const result = await Share.share({


                message: linkdd,


            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // shared with activity type of result.activityType
                } else {
                    // shared
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
            }
        } catch (error) {
            alert(error.message);
        }
        // console.log("gshghgs", item && item.id);
    };
    sharestory = () => {

    }
    render() {
        let item = this.props.route.params;


        // const htmlContent = item.desc

        // let itemdata = item && item.id
        let itemdata = item && item.id

        let linkdd = 'https://api.happbit.com/stories/' + itemdata
        
        function getModifiedContent(text){
            let text2 = ''
            if(text){
                text2 = text.replace(/<\/?span[^>]*>/g,"").replace(/<\/?p[^>]*>/g,"<p style='font-family:Poppins,sans-serif;font-weight:400;font-size: 16px;color:#79798D;'>")
            }
            return text2?text2:text
        }
        
        const htmlContent = getModifiedContent( item&&item.desc)

  

        
        // console.log("content: ",item)
        const source = {
            html: `
         
          ${htmlContent}
       `
          };
        return (

          
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
<LinearGradient colors={["#00BCD4","#1DE9B6"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
                <View style={{ backgroundColor: 'white', flex: 1 }}>
                    <ScrollView style={{ flex: 1 }}showsVerticalScrollIndicator={false} >


                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }} >
                            < TouchableOpacity activeOpacity={1} onPress={() => this.props.navigation.goBack()}>
                                <Image style={{
                                    justifyContent: 'flex-start',
                                    width: screenHeight * 0.035,
                                    height: screenHeight * 0.035,
                                    marginTop: 16, resizeMode: 'contain', marginLeft: 16

                                }} source={require('../../../Statics/down_arrow3x.png')} />
                            </TouchableOpacity>
                            < TouchableOpacity activeOpacity={1} onPress={() => this.onShare(item, linkdd)}>
                                <Image style={{
                                    justifyContent: 'flex-start',
                                    width: screenHeight * 0.035,
                                    height: screenHeight * 0.035,
                                    marginTop: 16, resizeMode: 'contain', marginRight: 16

                                }} source={require('../../../Statics/shareblack3x.png')} />
                            </TouchableOpacity>
                        </View>








                        <View>
                            <Image style={{
                                borderRadius: 20,
                                alignSelf: 'center',
                                // resizeMode: 'contain',

                                width: '92%', marginTop: 16,

                                height: screenHeight * 0.3,


                            }}
                                source={{ uri: item.imageLink }} />
                        </View>



                        <View style={styles.detailsContainer}>
                            <Text style={styles.title}>{item.title}</Text>

                            <RenderHtml
      contentWidth={screenWidth}
      source={source}
    />

                            <View style={styles.userContainer}>

                            </View>

                        </View>
                    </ScrollView>
                </View>

          </SafeAreaView>

        );
    }
}

const styles = StyleSheet.create({
    detailsContainer: {
        paddingLeft: 16, paddingRight: 16, marginTop: 16
    },
    htmlContent: {
        // fontWeight: '300',

    },
    story: {


    },
    image: {


    },
    price: {
        color: colors.secondary,
        fontFamily: 'Poppins-SemiBold',
        fontSize: screenWidth*0.045,
        marginVertical: 10,
    },
    title: {
        fontSize: screenWidth*0.045,
     
        fontFamily: 'Poppins-SemiBold',
        color: 'black',
        color: '#3D405B',
        marginTop: 16, marginBottom: 16

    },
    userContainer: {
        marginVertical: 40,

    },

});

export default StoriesDetailsScreen;

