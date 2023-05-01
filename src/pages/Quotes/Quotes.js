
import React, { Component } from 'react';
import { View, Image, Text, Button, StyleSheet, FlatList,ImageBackground,Dimensions, Modal,ScrollView, TouchableOpacity, ActivityIndicator,StatusBar } from "react-native";

import { connect } from 'react-redux';
import { dashboardActions } from '../../_actions';
import CardQuotes from '../../components/CardQuotes';
import Screen from '../../components/Screen';
import RNFetchBlob from 'rn-fetch-blob';
import Share from 'react-native-share';
const numColumns = 2;
const size = Dimensions.get('window').width / numColumns;
import LinearGradient from 'react-native-linear-gradient';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const fs = RNFetchBlob.fs;
class Quotes extends Component {
    constructor(props) {
        super(props)
        this.state = {
            show: false,
newimage:''
        }
    }

    componentDidMount() {

        let data = { "resourcetype": 3, "pageNo": 1, "size":100  };
        this.props.dispatch(dashboardActions.getAllResource(data));

    }
    
shareTheProductDetails(newimage) {
  // let {productDetails} = this.state;
  let imagePath = null;
  RNFetchBlob.config({
    fileCache: true,
  })
    .fetch('GET', newimage)
    // the image is now dowloaded to device's storage
    .then((resp) => {
      // the image path you can use it directly with Image component
      imagePath = resp.newimage;
      return resp.readFile('base64');
    })
    .then((base64Data) => {
      // here's base64 encoded image
      var imageUrl = 'data:image/png;base64,' + base64Data;
      let shareImage = {
       
     
        url: imageUrl,
        // urls: [imageUrl, imageUrl], // eg.'http://img.gemejo.com/product/8c/099/cf53b3a6008136ef0882197d5f5.jpg',
      };
      Share.open(shareImage)
        .then((res) => {
          // console.log(res);
        })
        .catch((err) => {
          err && console.log(err);
        });
      // remove the file from storage
      return fs.unlink(imagePath);
    });
}
    cardCancel=()=>{
        this.setState({ show: false });
    }

    onShare = async () => {
    //  let data=uri( this.state.newimage)
    try {
      const result = await Share.share({
        message:
        this.state.newimage
     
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
  };

  

image=(item)=>{
  
    this.setState({ show: true });
    this.setState({ newimage: item });
}
    render() {

        let {  dashboard } = this.props;
        let { getAllResource ,loadingquotes} =  dashboard;
        let {newimage}=this.state
    // console.log(getAllResource);
    let heading=this.props.route.params

        return (

          


               <View style={{ flex: 1,backgroundColor:'white'}}>
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}   barStyle="light-content" />
  </LinearGradient >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }} >
      <View style={{ flexDirection: 'row',}}>
        <View >
          < TouchableOpacity activeOpacity={0.6} onPress={() =>this.props.navigation.goBack()}>
            <Image style={{
              justifyContent: 'flex-start',
              width: screenHeight * 0.04,
              height: screenHeight * 0.04,
              margin: 16, resizeMode: 'contain',

            }} source={require('../../Statics/ic_arrow_back_white3x.png')} />
          </TouchableOpacity>

        </View>
        <Text style={{ fontSize:  screenWidth*0.050, marginTop: 16, color: 'white',marginLeft:16, fontFamily: 'Poppins-SemiBold' }}>{heading&&heading?heading:''}</Text>
      </View>
      </LinearGradient>
                        {loadingquotes?

<View style={{backgroundColor:'white',flex:1}}>
  <View style={{flex:.5,justifyContent:'flex-end'}}>
<ActivityIndicator color={'#1DE9B6'} size="large" />
</View>
</View>
:
                        <View style={{flex:1}}>
                        <FlatList
                    maxToRenderPerBatch={1}
                    showsHorizontalScrollIndicator={false}
                    showsVerticalScrollIndicator={false}
                      windowSize={10}           
                      updateCellsBatchingPeriod={1}   
                      initialNumToRender={1}
                    data={getAllResource}
                    keyExtractor={(getAllResource) => getAllResource.id.toString()}
                    // numColumns={2}
                    renderItem={({ item }) => (
                        <View >
                            <CardQuotes
                                imageUrl={item.imageLink}
                                // title={item && item.name}
                                // background={item && item.colorCode}
                                onPress={() => this.image(item.imageLink)}

                            />
                        </View>
                    )}
                />
</View>
    }       
                    <View >
        {this.state.show?

          <Modal
          transparent={true}
          visible={this.state.show}
          >
            
          <View style={{
              
          backgroundColor: '#000000aa',
          flex: 1
        }}>
           
         



          <View style={{
          // width: screenWidth - 60,
          paddingBottom: 16,
        //   backgroundColor: 'white',
          borderRadius: 10,
          margin: 16,
          marginTop: screenWidth * 0.5

        }}>
<View style={{justifyContent:'space-between',flexDirection:'row'}}>
  <TouchableOpacity  onPress={() => this.cardCancel()}>
<Image style={{ width: 35, height: 35 }}
										source={require('../../../Statics/img/ic_close_white.png')} ></Image>
  </TouchableOpacity>
                    
  <TouchableOpacity  onPress={() =>  this.shareTheProductDetails(newimage)}>
<Image style={{ width: 35, height: 35 }}
										source={require('../../../Statics/img/ic_sharewhite.png')} ></Image>
  </TouchableOpacity>
  
                    </View>
                    

          <View style={{
        marginTop:16
        }}>
         
          <Image source={{ uri: this.state.newimage }} style={{
           resizeMode: 'cover',
           width: '100%',
      
           height: screenWidth*0.6,
  
           alignSelf: 'center',

          borderRadius: 20,



        }} />
          </View>
          <View style={{
          left: '46%', marginTop: 16,
          width: '45%',

        }}>
        
          </View>
          

       
        
          <View>
          <Text
         
          style={{
     
        
        }}></Text>



<View>
          <TouchableOpacity onPress={() => this.cardhandle(this.state.popups)} style={{
        }}>
        

          </TouchableOpacity>
</View>
          </View>
          </View>
          </View>
          </Modal>
          : null}
          </View>
    
                    
                </View>

      

          
        );
    }
}
function mapStateToProps(state) {

    const { loggingIn } = state.authentication;
    const { users,  dashboard } = state;
    return {
        loggingIn,
        users,
        dashboard
    };
}


export default connect(mapStateToProps)(Quotes);



