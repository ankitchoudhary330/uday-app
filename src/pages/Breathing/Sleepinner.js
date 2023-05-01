

import React ,{useState,useRef}from 'react'
import { View,Text,Animated ,Image,Modal,TouchableOpacity, Dimensions, StyleSheet, StatusBar, ScrollView,} from 'react-native'
import {
    interpolateScale,
    // interpolateTranslateY,
  } from "./utils/interpolate";
  const { width, height } = Dimensions.get("window");
  import LinearGradient from 'react-native-linear-gradient';

const circleWidth = width / 1.5;
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
function Sleepinner (props) {
    const [anim] = useState(new Animated.Value(0));
    const [usecalm,setcalm]=useState(false)
    let [useshow,setshow]=useState(false)
    const [usecalm1,setcalm1]=useState(false)
    const [time, setTime] = React.useState(props.initialValue || 60);
  const timerRef = React.useRef(time);
  const [time1, setTime1] = React.useState(props.initialValue || 60);
  const timerRef1 = React.useRef(time1);

    // const [anim] = useState(new Animated.Value(0));
  const move = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(20 )).current;
  React.useEffect(() => {
   
  }, []);

  const valuestart=()=>{
    const timerId = setInterval(() => {
      timerRef1.current -= 1;
      if (timerRef1.current < 0) {
        clearInterval(timerId);
        breathAnimation.reset();
        // Animated.timing(textOpacity).reset();
        setshow(true)
      } else {
        setTime1(timerRef1.current);
      }
    }, 1000);
    return () => {
      clearInterval(timerId);
    
    };
  }
          
        
          const startanim=()=>{

            setcalm(true)
            breathAnimation.start();
            const timerId = setInterval(() => {
              timerRef.current -= 1;
              if (timerRef.current < 0) {
                clearInterval(timerId);
                setcalm1(true)
              
                valuestart()
              } else {
                setTime(timerRef.current);
              }
            }, 1000);
            return () => {
              clearInterval(timerId);
            
            };
          }
         const  allblck=()=>{
          props.navigation.goBack()
          Animated.timing(anim).reset();
          Animated.timing(textOpacity).reset();
          }
          // const play=()=>{
          //   Animated.timing(anim).reset();
          //   Animated.timing(textOpacity).reset();
            
          // }\


          const inhaleAnimation = useRef(new Animated.Value(0)).current;
          const circleAnimation = useRef(new Animated.Value(0)).current;
          const exhaleAnimation = useRef(new Animated.Value(0)).current;
          const holdAnimation = useRef(new Animated.Value(0)).current;
          
          
          

          const breathAnimation = 
Animated.loop(
  
  Animated.sequence([
    
  Animated.timing(inhaleAnimation, {toValue: 1, duration:0,     useNativeDriver: true}),
  Animated.timing(circleAnimation, {toValue: 1, duration:4000,     useNativeDriver: true}),//main
  Animated.timing(inhaleAnimation, {toValue: 0, duration:0,     useNativeDriver: true}),
  Animated.timing(holdAnimation, {toValue: 1, duration:0,     useNativeDriver: true}),
  Animated.timing(holdAnimation, {toValue: 0, duration:0, delay: 4000,     useNativeDriver: true}), //delay for the hold to disappear
  Animated.timing(exhaleAnimation, {toValue: 1, duration:0,     useNativeDriver: true}),
  Animated.timing(circleAnimation, {toValue: 0, duration:4000,     useNativeDriver: true}),//main
  Animated.timing(exhaleAnimation, {toValue: 0, duration:0,     useNativeDriver: true}),
])
)

const circleAnimatedStyle = {
  transform: [
    interpolateScale(circleAnimation, {
      inputRange: [0, 1],
      outputRange: [0.5, 1],
    }),
  ],
};



const exhale = inhaleAnimation.interpolate({
  inputRange: [0, 1],
  outputRange: [0, 1],
  extrapolate: 'clamp',
});
const exhale1 = exhaleAnimation.interpolate({
  inputRange: [0, 1],
  outputRange: [0, 1],
  extrapolate: 'clamp',
});
const exhale2 = holdAnimation.interpolate({
  inputRange: [0, 1],
  outputRange: [0, 1],
  extrapolate: 'clamp',
});
const appointments=()=>{
  props.navigation.goBack()
  setshow(false)
}

let  getUdayTranslation=props.route.params


let sleep=''
let anxiety=''
let duration=''
let inhale=''
let hold=''
let exhalein=''
let nose=''
let min=''
let start=''
let done=''
let exercisecomp=''
let hopeyou=''
let mouth=''
if(getUdayTranslation&&getUdayTranslation.length>0){
 getUdayTranslation.map((item,i)=>{
 // subdata=item.name
if(item&&item.elementKey==='sleep'){
 sleep=item
} 

else if(item&&item.elementKey==='duration'){
 duration=item
} 
else if(item&&item.elementKey==='hold'){
 hold=item
} 
else if(item&&item.elementKey==='exhale'){
 exhalein=item
} 

else if(item&&item.elementKey==='inhale'){
 inhale=item
} 
else if(item&&item.elementKey==='min'){
 min=item
} 


else if(item&&item.elementKey==='nose'){
 nose=item
} 


else if(item&&item.elementKey==='start'){
 start=item
} 
else if(item&&item.elementKey==='done'){
 done=item
} 
else if(item&&item.elementKey==='exercisecomp'){
 exercisecomp=item
} 
else if(item&&item.elementKey==='hopeyou'){
 hopeyou=item
} 
else if(item&&item.elementKey==='mouth'){
 mouth=item
} 


}
 )
} 

  
  return (
   
           
    <View style={{flex:1, backgroundColor: '#CCEFF1'}}>
    <LinearGradient colors={["#CCEFF1","#CCEFF1"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
    {useshow ?
                                                <Modal
                                                    transparent={true}
                                                    visible={useshow}
                                                >
                                                    <View style={{
                                                        backgroundColor: '#000000aa',
                                                        flex: 1
                                                    }}>
                                                        <View style={{
                                                            alignItems: 'center',
                                                            marginTop: 16,
                                                            backgroundColor: '#fff',
                                                            width: '20%',
                                                            top: screenHeight * 0.20,
                                                            zIndex: 10,
                                                            left: screenWidth * 0.42,
                                                            borderRadius: 60,
                                                        }}>


                                                        </View>

                                                        <View style={{
                                                            width: screenWidth - 80,
                                                            paddingBottom: 12,
                                                            backgroundColor: 'white',
                                                            alignSelf: 'center',
                                                            borderRadius: 16,
                                                            
                                                            marginLeft: 30,
                                                            marginRight: 30,
                                                            marginTop: screenHeight * 0.20

                                                        }}>


                                                            <View style={{
                                                                alignSelf: 'center',
                                                                // height: screenHeight * 0.2,
                                                                backgroundColor: '#CCEFF1', width: screenWidth - 80,
                                                                borderTopLeftRadius:15,
                                                                borderTopRightRadius:15
                                                            }}>
                                                                <Image source={require('../../../Statics/success.png')} style={{
                                                                    resizeMode: 'contain',

                                                                    width: screenWidth * 0.2,
                                                                    height: screenHeight * 0.15,
                                                                    marginTop: screenHeight * 0.03,
                                                                    alignSelf: 'center'


                                                                }} />
                                                            </View>
                                                            <View style={{
                                                                // left: '29 %',


                                                            }}>
                                                                <Text style={{ textAlign:'center',color: '#002325', fontSize: screenWidth*0.045, fontFamily: 'Poppins-SemiBold',  marginTop: screenWidth*0.042,marginLeft:screenWidth*0.042,marginRight:screenWidth*0.042  }}>{exercisecomp&&exercisecomp.name?exercisecomp.name:'Exercise Completed!'}</Text>

                                                                <Text style={{
                                                                   textAlign:'center', color: '#007A82', fontSize: screenWidth*0.035, fontFamily: 'Source-Regular',  marginTop: screenWidth*0.021,marginLeft:screenWidth*0.042,marginRight:screenWidth*0.042 
                                                                }}>{hopeyou&&hopeyou.name?hopeyou.name:'Hope you are feeling better now.'}</Text>
                                                            </View>

                                                            <View style={{

                                                                justifyContent: 'center',
                                                                marginTop: screenWidth*0.042,

                                                            }}>

                                                                <TouchableOpacity activeOpacity={0.7} onPress={() => appointments()}>
                                                                    <View style={{borderRadius:8}}>
                                                                        <View style={{width:screenWidth-120,  backgroundColor: "#00AFB9",  bottom: screenWidth*0.021, borderRadius: 8, alignSelf: 'center',marginTop:screenWidth*0.021 }}>
                                                                            <Text style={{textAlign:'center', color: 'white', padding: screenWidth*0.035,fontSize: screenWidth*0.035 }}>{done&&done.name?done.name:'DONE'}</Text>
                                                                        </View>
                                                                    </View>
                                                                </TouchableOpacity>
                                                                



                                                            </View>
                                                        </View>
                                                    </View>
                                                </Modal>

                                                : null}
    {usecalm ?
       <View style={{flex:1, backgroundColor: '#CCEFF1'}}>

<TouchableOpacity onPress={()=>play()}>

</TouchableOpacity>
       < TouchableOpacity activeOpacity={0.7} onPress={() =>allblck()}>
                                           <Image style={{
                                               justifyContent: 'flex-start',
                                               width: screenWidth * 0.07,
                                               height: screenWidth * 0.07,
                                               // resizeMode: 'contain',
                                               marginTop:screenWidth*0.03,marginLeft:16,marginBottom:0
       
                                           }} source={require('../../../Statics/Close2.png')} />
                                       </TouchableOpacity>
                                       <View style={{alignSelf:'center',flexDirection:'row'}}>
                                      
                                 
                                    
                                       {usecalm1?
         <Text style={{color:'#002325',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold'}}>{time1} : </Text>
         :<Text style={{color:'#002325',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold'}}>01 : </Text>
        
}
<Text style={{color:'#002325',fontSize:screenWidth*0.045,fontFamily:'Poppins-SemiBold'}}>{time}</Text>
</View>
<View style={styles.container}>
               <StatusBar
                 backgroundColor='#CCEFF1'
                 barStyle="Dark-content"
               />
   <View style={styles.circlesContainer}>
   <TouchableOpacity activeOpacity={1} style={styles.circle_1} />



  
  <TouchableOpacity activeOpacity={1} style={[styles.circle_2,circleAnimatedStyle]} />
  <TouchableOpacity activeOpacity={1} style={styles.circle_3} />


  
    
  
   
     
    
  
  <Animated.View style={{
          // position: 'absolute',
       
          ...StyleSheet.absoluteFill,
          alignItems: "center",
          justifyContent: "center",
        //   opacity: exhale,
          opacity: exhale2,
           
        }}
      >
    
       <Image style={{
             // justifyContent: 'flex-start',
             width: screenWidth*0.2,
             height: screenWidth*0.2,
             // marginTop: screenWidth*0.042,
           //  zIndex:10

         }} source={require('../../../Statics/hold_mouth_white.png')} />
                          </Animated.View>
                           
                      
                        <Animated.View
           style={{
           
             ...StyleSheet.absoluteFill,
             alignItems: "center",
             justifyContent: "center",
             opacity: exhale,
           }}
         >
        
           <Image style={{
                // justifyContent: 'flex-start',
                width: screenWidth*0.2,
                height: screenWidth*0.2,
                // marginTop: screenWidth*0.042,
              //  zIndex:10

            }} source={require('../../../Statics/inhale_white.png')} />
        
        {/* <Text style={{fontWeight:'bold',fontSize:screenWidth*0.045,color:'white'}}>
       
        Inhale (nose)
         </Text> */}
           
           </Animated.View>
 
       
      <Animated.View style={{
          // position: 'absolute',
       
          ...StyleSheet.absoluteFill,
          alignItems: "center",
          justifyContent: "center",
        //   opacity: exhale,
          opacity: exhale1,
           
        }}
      >
    
       <Image style={{
             // justifyContent: 'flex-start',
             width: screenWidth*0.2,
             height: screenWidth*0.2,
             // marginTop: screenWidth*0.042,
           //  zIndex:10

         }} source={require('../../../Statics/exhale_white.png')} />
                          </Animated.View>
                          </View>
                          
                       
       
             
  </View>
  <View style={{ flexDirection:'row',alignContent:'center',justifyContent:'center'}}>
       <Animated.View
           style={{
           
            //  ...StyleSheet.absoluteFill,
            position:'absolute',
       
             opacity: exhale,
           }}
         >
            <Text style={{fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.060,color:'#007A82'}}>
         
         {inhale&&inhale.name?inhale.name:'Inhale'}
       </Text>
         </Animated.View>
         <Animated.View
           style={{
           
            //  ...StyleSheet.absoluteFill,
            position:'absolute',
       
             opacity: exhale2,
           }}
         >
            <Text style={{fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.060,color:'#007A82'}}>
         
        {hold&&hold.name?hold.name:'Hold'}
       </Text>
         </Animated.View>
         <Animated.View
           style={{
           
            //  ...StyleSheet.absoluteFill,
            position:'absolute',
         
             opacity: exhale1,
           }}
         >
            <Text style={{fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.060,color:'#007A82'}}>
         
            {exhalein&&exhalein.name?exhalein.name:'Exhale'}
       </Text>
         </Animated.View>
         </View>          
  </View>
        
      
      :
   <View style={{flex:1}}>
    <View style={{marginLeft:screenWidth*0.042,marginRight:screenWidth*0.042}}>
    <ScrollView showsVerticalScrollIndicator={false}>
    <TouchableOpacity activeOpacity={0.7} onPress={()=>props.navigation.goBack()}>
<Image style={{
                justifyContent: 'flex-start',
                width: screenWidth*0.08,
                height: screenWidth*0.08,
                marginTop: screenWidth*0.042,
               zIndex:10

            }} source={require('../../../Statics/back_arrow.png')} />
            </TouchableOpacity>


<Text style={{alignSelf:'center',fontSize:screenWidth*0.065,color:'#002325',marginTop:screenWidth*0.043,fontFamily:'Poppins-SemiBold'}}>{sleep&&sleep.name?sleep.name:'Sleep'}</Text>
            <Image style={{
     
     width: screenWidth*0.5,
     height: screenWidth*0.5,
marginTop:screenWidth*0.1,
alignSelf:'center'
 }} source={require('../../../Statics/sleep.png')} />
   
<Text style={{alignSelf:'center',fontSize:screenWidth*0.045,color:'#002325',marginTop:screenWidth*0.1,fontFamily:'Poppins-SemiBold'}}>
  {duration&&duration.name?duration.name:'Duration'}
</Text>
<View style={{flexDirection:'row',alignSelf:'center'}}>
<View style={{marginLeft:screenWidth*0.042,marginBottom:screenWidth*0.042,marginTop:screenWidth*0.042,backgroundColor:'white',alignSelf:'flex-start',borderRadius:50,marginRight:screenWidth*0.021}}>
  <Text style={{padding:12,paddingLeft:screenWidth*0.1,paddingRight:screenWidth*0.1,color:'#00AFB9',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>2 {min&&min.name?min.name:'min'}</Text>
</View>
{/* <View style={{marginLeft:screenWidth*0.021,marginRight:screenWidth*0.042,marginBottom:screenWidth*0.042,marginTop:screenWidth*0.042,backgroundColor:'#00AFB9',alignSelf:'flex-start',borderRadius:50}}>
  <Text style={{padding:12,paddingLeft:22,paddingRight:22,color:'white',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>04:16</Text>
</View> */}
</View>
<View style={{backgroundColor:'white',borderRadius:16}}>
  <View style={{flexDirection:'row',justifyContent:'space-between',marginLeft:screenWidth*0.042,marginRight:screenWidth*0.042}}>
  <View style={{marginTop:screenWidth*0.042,marginBottom:screenWidth*0.042}}>
<Image style={{
     
     width: screenWidth*0.11,
     height: screenWidth*0.11,
    //  marginLeft:screenWidth*0.06
    alignSelf:'center'
// marginTop:screenWidth*0.1,
// alignSelf:'center'
 }} source={require('../../../Statics/inhale.png')} />
 <Text style={{color:'#002325',textAlign:'center',fontSize:screenWidth*0.040,fontFamily:'Source-Regular'}}>{inhale&&inhale.name?inhale.name:'Inhale'} ({nose&&nose.name?nose.name:'nose'})</Text>

 <Text style={{color:'#79798D',fontSize:screenWidth*0.035,textAlign:'center',marginTop:screenWidth*0.021,fontFamily:'Source-Regular'}}>4 sec</Text>
</View>
<View style={{marginTop:screenWidth*0.042,marginBottom:screenWidth*0.042}}>

<Image style={{
     
     width: screenWidth*0.11,
     height: screenWidth*0.11,
   alignSelf:'center'
// marginTop:screenWidth*0.1,
// alignSelf:'center'
 }} source={require('../../../Statics/hold_mouth.png')} />
  <Text style={{color:'#002325',fontSize:screenWidth*0.040,textAlign:'center',fontFamily:'Source-Regular'}}>{hold&&hold.name?hold.name:'Hold'}</Text>
  <Text style={{color:'#79798D',fontSize:screenWidth*0.035,textAlign:'center',marginTop:screenWidth*0.021,fontFamily:'Source-Regular'}}>4 sec</Text>

</View>
<View style={{marginTop:screenWidth*0.042,marginBottom:screenWidth*0.042}}>

<Image style={{
     
     width: screenWidth*0.11,
     height: screenWidth*0.11,
   alignSelf:'center'
// marginTop:screenWidth*0.1,
// alignSelf:'center'
 }} source={require('../../../Statics/exhale.png')} />
  <Text style={{color:'#002325',fontSize:screenWidth*0.040,textAlign:'center',fontFamily:'Source-Regular'}}>{exhalein&&exhalein.name?exhalein.name:'Exhale'} ({mouth&&mouth.name?mouth.name:'mouth'})</Text>
  <Text style={{color:'#79798D',fontSize:screenWidth*0.035,textAlign:'center',marginTop:screenWidth*0.021,fontFamily:'Source-Regular'}}>4 sec</Text>

</View>
</View>
</View>
<TouchableOpacity  activeOpacity={0.7} onPress={() => startanim()}>
                                        <View
                                                style={{
                                                    // width:200,
                                                
                                                    backgroundColor: '#00AFB9',
                                                    borderRadius: 8,
                                                    marginTop: screenHeight * 0.042,
                                                    marginBottom: screenHeight * 0.042,
                                                

                                                }}

                                            >
                                                <Text style={{

                                                    textAlign: 'center',
                                                    color: '#fff',
                                                  fontFamily:'Poppins-SemiBold',
                                                    fontSize: screenWidth*0.040, paddingTop: 14,paddingBottom:14

                                                }}>{start&&start.name?start.name:'START'}</Text>
                                            </View>

                                        </TouchableOpacity>

</ScrollView>
</View>

    </View>
    
}

         

  </View>


  )
}

const BASE_SIZE = screenWidth*0.8
const styles = StyleSheet.create({
    container: { 
        flex:.8,
        alignItems:'center',
        justifyContent: 'center',
        backgroundColor: '#CCEFF1'
    },
    circlesContainer:{
        width: BASE_SIZE,
        height: BASE_SIZE,
        alignItems: 'center',
      
        
    },
    circle_1:{
        top:0,
        // position: 'absolute',
            ...StyleSheet.absoluteFill,
        width:BASE_SIZE,
        height:BASE_SIZE,
        borderRadius: BASE_SIZE/1,
        backgroundColor: '#B3E7EA',
        borderColor:'#d76568',
        // borderWidth: 1,
        
        
    },
    circle_2:{
    //   top:0,
        // position: 'absolute',
            ...StyleSheet.absoluteFill,
        width:BASE_SIZE,
        height:BASE_SIZE,
        borderRadius: BASE_SIZE/2,
        backgroundColor: '#80D7DC'
        
    },
    circle_3:{
      //   top:0,
     
              // ...StyleSheet.absoluteFill,
              position:'absolute',marginTop:screenWidth*0.2,
          width:BASE_SIZE/2,
          height:BASE_SIZE/2,
          borderRadius: BASE_SIZE,
          backgroundColor: '#00AFB9',
          
      },
  
})
export default Sleepinner