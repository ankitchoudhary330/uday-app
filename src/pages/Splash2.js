// import { StatusBar } from "expo-status-bar";
import React, { useRef,useEffect,useState } from "react";
import { StyleSheet, Text, View,Easing, Dimensions, Animated,Image, TouchableOpacity,StatusBar } from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import { profileActions, dashboardActions } from '../_actions';
import { connect } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get("window");
const circleWidth = height/1;
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

 function Splash2(props) {




  const anim = useRef(new Animated.Value(0)).current;
 
  const move = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [isLoading, setIsLoading] = useState(false);
  let [usedaaa,setdaaa]=useState('')
  const delay = 5;
    useEffect(() => {
      (async () => {
        let userData2 = await AsyncStorage.getItem("languagenew");
        if (userData2) {
          setdaaa( JSON.parse(userData2) )
        }
      })();

     

    let data={
      "keyWord": "",
      "pageNo": 1,
      "size": 1000
  }
    props.dispatch(dashboardActions.getUdayTranslationList(data));
   
    const rotateElement = () => {
       
        Animated.loop(
        
              Animated.timing(anim, {
                toValue: 1, 
                duration: 5000,
                useNativeDriver: true,
                easing: Easing.linear,
              }),
           
        ).start(rotateElement);

    };

    if (!isLoading) {
        rotateElement();
    } else {
        Animated.timing(anim).stop();
    }
     const timeoutID = window.setTimeout(() => {
      setIsLoading(true)
  }, 5000);

  return () => window.clearTimeout(timeoutID );
}, [isLoading, anim]);


  // Animated.loop(
  //   Animated.sequence([
  //     Animated.parallel([
      
  //       Animated.timing(anim.current, {
  //         toValue: 1, 
  //         duration: 5000,
  //         useNativeDriver: true,
  //       }),
  //     ]),
  
  //   ])
  // ).start();
  // console.log(usedaaa,'setdaaa');


  const translate = move.interpolate({
    inputRange: [0, 1],
    outputRange: [0, circleWidth / 2],
  });
  const exhale = textOpacity.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });
  
 
  const stopall=()=>{
  setvalue(1)
  sethide(true)
  }
  const playall=()=>{
    setvalue(0)
  }
 const buttonvalue=()=>{
  setdata(5000)
  setselectd(true)

 }
  const buttonval=()=>{
    setdata(3000)
  setselectd(false)
  }


  let { dashboard } = props;
  let { getUdayTranslationList } = dashboard;
  // console.log(usedaaa);


  let deepbreath=''
  if(getUdayTranslationList&&getUdayTranslationList.length>0){
    getUdayTranslationList.map((item,i)=>{
      if(item&&item.lang===usedaaa){


 
   if(item&&item.elementKey==='deepbreath'){
    deepbreath=item
   }
  }
  //  else if(item&&item.elementKey==='myticket'){
  //   myticket=item
  //  }
    
  }
    )}
   
  return (

   <LinearGradient  colors={['#00AFB9','#00AFB9','#0081A7','#0081A7']} style={{flex:1}}>
       <StatusBar
        // backgroundColor="#03a9f4"
        backgroundColor='#00AFB9'
        barStyle="light-content"/>
    
   <Text style={{zIndex:100,position:'absolute',alignSelf:'center',marginLeft:16,textAlignVertical:'center',fontSize:screenWidth*0.045,color:'white',fontFamily:'Poppins-Regular',letterSpacing:1, textAlignVertical:'center',marginTop:screenHeight/2-20}}>{deepbreath&&deepbreath.name?deepbreath.name:'Take a Deep Breath.'}</Text>

   

        <Animated.View
// key={item}
style={{
  flex:1,
  // opacity: 0.15,
    //  key={item}
    alignSelf:'center',
    transform: [{ scale: anim }] ,

//   marginTop:16,
  backgroundColor: "black",
  width: screenHeight-15,
  height: screenHeight,
  borderRadius: screenHeight ,
//  borderWidth:20,
  // borderColor:'#BBDEFB'
opacity:0.1

}}
>

</Animated.View>


       
        
     
</LinearGradient>


  );
}

const styles = StyleSheet.create({
  container: {

    // backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  
  },
});



function mapStateToProps (state) {
  const { dashboard } = state;
         return {
        dashboard
    }
};

export default connect(mapStateToProps)(Splash2)
