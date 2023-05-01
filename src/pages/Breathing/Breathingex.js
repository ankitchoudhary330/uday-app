import React,{useEffect} from 'react'
import { View ,TouchableOpacity,Text,Image,Dimensions,ScrollView,StatusBar} from 'react-native'
// import { ScrollView } from 'react-native-gesture-handler';
const screenWidth = Dimensions.get('window').width;
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
import { profileActions, dashboardActions } from '../../_actions';

const screenHeight = Dimensions.get('window').height;
function Breathingex(props) {



    useEffect(() => { 
       
      
        props.dispatch(dashboardActions.getUdayTranslation());
        
      }, [] )
      
    
      let heading=props.route.params
    
    let { dashboard } = props;
    let {   getUdayTranslation} = dashboard;
    // console.log(getUdayTranslation);

let  calm=''
let stress=''
let min=''
let anxiety=''
let sleep=''
    if(getUdayTranslation&&getUdayTranslation.length>0){
        getUdayTranslation.map((item,i)=>{
        // subdata=item.name
       if(item&&item.elementKey==='calm'){
        calm=item
       } 
       else if(item&&item.elementKey==='stress'){
        stress=item
       }
       
       else if(item&&item.elementKey==='min'){
        min=item
       }
       
       else if(item&&item.elementKey==='anxiety'){
        anxiety=item
       }
       
       else if(item&&item.elementKey==='sleep'){
        sleep=item
       }
       
       
    
      }
        )
       } 

  return (
  <View style={{flex:1,backgroundColor:'white'}}>
  
  <LinearGradient colors={["white","white"]} 
 style={{height:StatusBar.currentHeight}}>
    <StatusBar translucent={true} backgroundColor={'transparent'}  barStyle="dark-content" />
  </LinearGradient >
<View style={{ backgroundColor: 'white' }}>


<TouchableOpacity activeOpacity={0.7} onPress={()=>props.navigation.goBack()}>
<Image style={{
                justifyContent: 'flex-start',
                width: screenWidth*0.08,
                height: screenWidth*0.08,
                marginTop: screenWidth*0.042,
                marginLeft: screenWidth*0.042,zIndex:10

            }} source={require('../../../Statics/back_arrow.png')} />
            </TouchableOpacity>
</View>
<Text style={{marginTop:screenWidth*0.063,color:'#002325',fontSize: screenWidth*0.065, fontFamily:'Poppins-SemiBold',marginLeft:screenWidth*0.042,marginBottom:screenWidth*0.042}}>
{heading&&heading?heading:'Breathing Exercises'}
</Text>
<ScrollView showsVerticalScrollIndicator={false}>
    <TouchableOpacity activeOpacity={0.7} onPress={()=>props.navigation.navigate('Breathinginner',getUdayTranslation)}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
    <View style={{flexDirection:'row'}}>
    <View>
    <View style={{backgroundColor:'#CCEFF1', width: screenWidth*0.25,height:screenWidth*0.25,marginLeft:screenWidth*0.042,borderRadius:16}}>
    <Image source={require('../../../Statics/calm.png')}
                            style={{
                              
                            marginTop:screenWidth*0.034,
                        alignSelf:'center',
                                height: screenWidth*0.18,
                                width: screenWidth*0.18

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                     

    </View>
    </View>
    <View style={{marginLeft:screenWidth*0.042,marginTop:screenWidth*0.07,}}>
    <Text style={{color:'#002325',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>
                                {calm&&calm.name?calm.name:'Calm'}
                            </Text>
                            <Text style={{color:'#002325',fontFamily:'Source-Regular',fontSize:screenWidth*0.035}}>
                                2 {min&&min.name?min.name:'min'}
                            </Text>
                            </View>
                            </View>
                            <View>
                            <Image source={require('../../../Statics/Keyboard.png')}
                            style={{
                              
                            marginTop:screenWidth*0.07,
                        alignSelf:'center',
                                height: screenWidth*0.1,
                                width: screenWidth*0.1,marginRight:screenWidth*0.042,

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                            </View>
</View>
</TouchableOpacity>
<TouchableOpacity activeOpacity={0.7}  onPress={()=>props.navigation.navigate('Relieveinner',getUdayTranslation)}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
    <View style={{flexDirection:'row'}}>
    <View>
    <View style={{backgroundColor:'#CCEFF1', width: screenWidth*0.25,height:screenWidth*0.25,marginLeft:screenWidth*0.042,marginTop:screenWidth*0.042,borderRadius:16}}>
    <Image source={require('../../../Statics/stress_relieve.png')}
                            style={{
                              
                            marginTop:screenWidth*0.034,
                        alignSelf:'center',
                                height: screenWidth*0.18,
                                width: screenWidth*0.18

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                     

    </View>
    </View>
    <View style={{marginLeft:screenWidth*0.042,marginTop:screenWidth*0.11,}}>
    <Text style={{color:'#002325',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>
                                {stress&&stress.name?stress.name:'Relieve Stress'}
                            </Text>
                            <Text style={{color:'#002325',fontFamily:'Source-Regular',fontSize:screenWidth*0.040}}>
                                2 {min&&min.name?min.name:'min'}
                            </Text>
                            </View>
                            </View>
                            <View>
                            <Image source={require('../../../Statics/Keyboard.png')}
                            style={{
                              
                            marginTop:screenWidth*0.11,
                        alignSelf:'center',
                                height: screenWidth*0.1,
                                width: screenWidth*0.1,marginRight:screenWidth*0.042,

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                            </View>
</View>
</TouchableOpacity>
<TouchableOpacity activeOpacity={0.7} onPress={()=>props.navigation.navigate('Anxiety',getUdayTranslation)}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
    <View style={{flexDirection:'row'}}>
    <View>
    <View style={{backgroundColor:'#CCEFF1', width: screenWidth*0.25,height:screenWidth*0.25,marginLeft:screenWidth*0.042,marginTop:screenWidth*0.042,borderRadius:16}}>
    <Image source={require('../../../Statics/anxiety.png')}
                            style={{
                              
                            marginTop:screenWidth*0.034,
                        alignSelf:'center',
                                height: screenWidth*0.18,
                                width: screenWidth*0.18

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                     

    </View>
    </View>
    <View style={{marginLeft:screenWidth*0.042,marginTop:screenWidth*0.11,}}>
    <Text style={{color:'#002325',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>
                                {anxiety&&anxiety.name?anxiety.name:'Anxiety'}
                            </Text>
                            <Text style={{color:'#002325',fontFamily:'Source-Regular',fontSize:screenWidth*0.035}}>
                                2 {min&&min.name?min.name:'min'}
                            </Text>
                            </View>
                            </View>
                            <View>
                            <Image source={require('../../../Statics/Keyboard.png')}
                            style={{
                              
                            marginTop:screenWidth*0.11,
                        alignSelf:'center',
                                height: screenWidth*0.1,
                                width: screenWidth*0.1,marginRight:screenWidth*0.042,

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                            </View>
</View>
</TouchableOpacity>
<TouchableOpacity activeOpacity={0.7} onPress={()=>props.navigation.navigate('Sleepinner',getUdayTranslation)}>
<View style={{flexDirection:'row',justifyContent:'space-between'}}>
    <View style={{flexDirection:'row'}}>
    <View>
    <View style={{backgroundColor:'#CCEFF1', width: screenWidth*0.25,height:screenWidth*0.25,marginLeft:screenWidth*0.042,marginTop:screenWidth*0.042,borderRadius:16}}>
    <Image source={require('../../../Statics/sleep.png')}
                            style={{
                              
                            marginTop:screenWidth*0.034,
                        alignSelf:'center',
                                height: screenWidth*0.18,
                                width: screenWidth*0.18

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                     

    </View>
    </View>
    <View style={{marginLeft:screenWidth*0.042,marginTop:screenWidth*0.11,}}>
    <Text style={{color:'#002325',fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.040}}>
                                {sleep&&sleep.name?sleep.name:'Sleep'}
                            </Text>
                            <Text style={{color:'#002325',fontFamily:'Source-Regular',fontSize:screenWidth*0.035}}>
                                2 {min&&min.name?min.name:'min'}
                            </Text>
                            </View>
                            </View>
                            <View>
                            <Image source={require('../../../Statics/Keyboard.png')}
                            style={{
                              
                            marginTop:screenWidth*0.11,
                        alignSelf:'center',
                                height: screenWidth*0.1,
                                width: screenWidth*0.1,marginRight:screenWidth*0.042,

                                // width:410,
                                // marginTop:-40,
                                // borderRadius:20

                            }} />
                            </View>
</View>
</TouchableOpacity>


</ScrollView>
  </View>
  )
}



function mapStateToProps (state) {
    const { dashboard } = state;
           return {
          dashboard
      }
  };
   
  export default connect(mapStateToProps)(Breathingex);