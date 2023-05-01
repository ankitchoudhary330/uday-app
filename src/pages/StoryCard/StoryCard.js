import React, { Component } from 'react';
import { connect } from 'react-redux';
import {
	StyleSheet, SafeAreaView, ScrollView, StatusBar, Button, Alert,FlatList,ActivityIndicator,
	View, Text, Image, TextInput, Touchable, TouchableOpacity,Dimensions
} from 'react-native';
import RenderHtml from 'react-native-render-html';
import LinearGradient from 'react-native-linear-gradient';

// import HTMLView from 'react-native-htmlview';
import { dashboardActions } from '../../_actions';
import CardStories1 from '../../components/CardStories1'

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
import Screen from '../../components/Screen';

const regex = /(<([^>]+)>)/ig;

class StoryCard extends Component {
	constructor(props) {
		super(props)
		this.state = {

		}
	}

	handleDetails = (item) => {
		this.props.navigation.navigate('StoriesDetailsScreen',  item )
		
	}


	componentDidMount() {
		this.props.dispatch(dashboardActions.getAllInsStory());
	}


	 getModifiedContent=(text)=>{
		let text2 = ''
		if(text){
			text2 = text.replace('<p>',"").replace('</p>',"")
		}
		return text2?text2:text
	  }
	
	  
	render() {

		let { dashboard } = this.props;
		let { AllInsStory,loadingstories } = dashboard;
		let heading=this.props.route.params
		// console.log(AllInsStory);
		// const htmlContent = getModifiedContent(usedata&& usedata.desc)

	 
	  
	  
		// console.log("content: ",item)
		// const source = {
		//   html: `
		
		// ${htmlContent}
		// `
		// };
		
		return (

<View style={{flex:1,backgroundColor:'white'}}>
<LinearGradient colors={["#00BCD4","#1DE9B6"]}  start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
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
<View style={{flex:1,}}>
{loadingstories?

<View style={{backgroundColor:'white',flex:1}}>
  <View style={{flex:.5,justifyContent:'flex-end'}}>
<ActivityIndicator color={'#1DE9B6'} size="large" />
</View>
</View>:
<View style={{marginTop:16}}>
          <FlatList
     data={AllInsStory}
     maxToRenderPerBatch={1}
	 showsHorizontalScrollIndicator={false}
	 showsVerticalScrollIndicator={false}
     windowSize={10}           
     updateCellsBatchingPeriod={1}   
     initialNumToRender={1}
     keyExtractor={(AllInsStory) => AllInsStory.id.toString()}
     
     renderItem={({ item }) => (
         <View >
      <CardStories1
         title={item.title}
         subTitle={item&&item.desc&&item.desc.replace(regex, '')}
         imageUrl={item.imageLink}
         onPress={() =>this.handleDetails(item)}
         
       />
       </View>
       )}
     />
</View>
	}
	
			</View>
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
export default connect(mapStateToProps)(StoryCard);