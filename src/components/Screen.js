// import React from "react";
// import { StyleSheet, SafeAreaView, View,StatusBar } from "react-native";

// function Screen({ children, style }) {
//   return (
//     <SafeAreaView style={[styles.screen, style]}>
//       <View style={[styles.view, style]}>{children}</View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     paddingTop: StatusBar.currentHeight,
//     flex: 1,
//   },
//   view: {
//     flex: 1,
//   },
// });

// export default Screen;
import React from "react";
import { StyleSheet, SafeAreaView, View, StatusBar } from "react-native";
import { transparent } from "react-native-paper/lib/typescript/styles/colors";

function Screen({ children, style }) {
  return (
    <SafeAreaView style={[styles.screen, style]}>
      <View style={[styles.view, style]}>{children}</View>
      <StatusBar
      
        backgroundColor='white'
        barStyle="dark-content"
    
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {

    flex: 1,backgroundColor:'white'
  },
  view: {
    flex: 1,
  },
});

export default Screen;

