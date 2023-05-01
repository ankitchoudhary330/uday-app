import { StyleSheet, Text, View,StatusBar } from 'react-native';
import { WebView ,BackHandler} from 'react-native-webview';

import React from 'react'


function Videoexpe(props) {


    let valueall=props.route.params
  
       

    return   <View style={{flex:1 }}><StatusBar    
    backgroundColor='white'
    barStyle="dark-content"
  /><WebView
    style={{flex:1,marginTop:16}}
    javaScriptEnabled={true}
    source={{uri: valueall}}
/></View>
    
}

export default Videoexpe