
import { StyleSheet, Text, View } from 'react-native';
import { WebView ,BackHandler} from 'react-native-webview';

// ...

import React from 'react'


function WorkerWeb(props) {
    let linkall=props.route.params

    return <WebView source={{ uri:linkall }} />;
}

export default WorkerWeb