import React from 'react';
// import { Text, View } from 'react-native';

import {
  View, Text,
  Image, TextInput, ScrollView, TouchableOpacity,Dimensions,ActivityIndicator
} from 'react-native';

import { connect } from 'react-redux';
import { dashboardActions } from '../../_actions';
// import HTMLView from 'react-native-htmlview';
import { CONST } from "../../_config/index";

import TrackPlayer, {useProgress ,usePlaybackState} from 'react-native-track-player';

const screenWidth = Dimensions.get('window').width;
class Meditation extends React.Component {
  constructor(props) {
    super(props)
    this.state = {


    }
  }

  componentDidMount() {
    this.props.dispatch(dashboardActions.getUdayTranslation());
    this.props.dispatch(dashboardActions.getMusic());

  }

  handleDetail = (item,musicfull) => {
    this.props.navigation.navigate('Musicinner', { music: item ,musicfull})
    TrackPlayer.setupPlayer()
    // console.log(item);

  }

  render() {
    let { dashboard } = this.props;
    let { getMusic,musicload ,getUdayTranslation} = dashboard;

    let musicfull=getMusic&&getMusic.URL?getMusic.URL:"https://blue.happyplus.in/images/worker/"
    



let  gladmusic=''


    if(getUdayTranslation&&getUdayTranslation.length>0){
        getUdayTranslation.map((item,i)=>{
        // subdata=item.name
       if(item&&item.elementKey==='gladmusic'){
        gladmusic=item
       } 
    
       
      
       
       
    
      }
        )
       } 


    return (
    

      <View style={{flex:1}}>
        {musicload?
  <View style={{flex:.5,justifyContent:'flex-end'}}>
  <ActivityIndicator color={'#00AFB9'} size="large" />
  </View>
  :
      <View style={{ flex: 1, backgroundColor: "rgb(255, 255, 255)" }}>

        <View style={{

          alignItems: 'center',
          backgroundColor: "rgb(255, 255, 255)"
        }}>



          <Text style={{
            margin: 16, textAlign: 'center',color: "#002325",fontSize:screenWidth*0.035,fontFamily:'Poppins-Regular'
          }}>{gladmusic&&gladmusic.name?gladmusic.name:"Glad you are here. Meditating daily is the best gift  you can give yourself"
          }</Text>




        </View>

        <ScrollView style={{ overflow: 'scroll', }} showsVerticalScrollIndicator={false}>



          {getMusic && getMusic.list && getMusic.list.length > 0 ?
            getMusic.list[0].list.map((item, index) =>



              <TouchableOpacity  activeOpacity={1}onPress={() => this.handleDetail(item,musicfull)}>

                <View style={{
                  flex: 1, backgroundColor: '#fff', flexDirection: 'row', borderRadius: 20, shadowColor: "#000",
                  shadowOffset: {
                    width: 0,
                    // height: 2,
                  },
                  // shadowOpacity: 0.25,
                  // shadowRadius: 3.84,

                  elevation: screenWidth*0.01, marginLeft:16,marginRight:16,marginBottom:8,marginTop:8
                }}>

                  <View
                    style={{
                      flex: .8,


                    }} >

                    <Image source={{ uri: musicfull + item.imageLink }}
                      style={{ height: screenWidth*0.4, borderTopLeftRadius: 20, borderBottomLeftRadius: 20 }} />


                    <Image source={require('../../../Statics/img/ic_play.png')}
                      style={{ height: screenWidth*0.07, width: screenWidth*0.07, marginTop: -screenWidth*0.1125, alignSelf: 'flex-end', margin: screenWidth*0.042 }} />
                  </View>

                  <View style={{ flex: 1, }}>
                    <Text style={{


marginTop:screenWidth*0.042,
                     
                      fontSize: screenWidth*0.035,
                      color: "#002325",
                      marginLeft:16,
                     
                fontFamily:'Poppins-Regular'


                    }}       numberOfLines={1}>{item.name}</Text>
                    <Text style={{ fontFamily:'Poppins-Regular', color: "#002325", marginLeft:16 ,marginTop:screenWidth*0.01 ,     fontSize: screenWidth*0.03,}}>{item.composer} </Text>
                    <Text style={{ fontWeight: 'normal', marginTop: screenWidth*0.030, marginVertical: 0, marginLeft:16,color: '#76798B',marginRight:16
 }}numberOfLines={3}>{item.desc}</Text>


                  </View>



                </View>


              </TouchableOpacity>

            ) : null}

        </ScrollView>
        </View>

       
}
</View>


    )
  }
}




function mapStateToProps(state) {

  const { loggingIn } = state.authentication;
  const { users, dashboard } = state;
  return {
    loggingIn,
    users,
 dashboard
  };
}
export default connect(mapStateToProps)(Meditation);
