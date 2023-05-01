import React from 'react'
import { View,Text } from 'react-native'
import { AppContextProvider } from '../App/Context'
import Homesc from '../App/Screens/Homesc';
import CommonStyle from '../App/Theme/CommonStyle';

function ReelsPage(props) {
  let {item,getReels,ndex}=props.route.params

let newreel=item&&item.id
  
// console.log(ndex);
let allvideo=[]
if(getReels&&getReels.list&&getReels.list.length>0){
  getReels.list.map((item,i)=>{
;
allvideo.push(item.videoLink)
}
)
}


  // console.log('hii',allvideo);
  return (
   <View style={{flex:1,backgroundColor:'black'}}>
 <AppContextProvider>
<View style={CommonStyle.flexContainer}> 
<Homesc newdata={newreel} allvideo={getReels} ndex={ndex}/>
  </View>
</AppContextProvider>
   </View>
  )
}

export default ReelsPage