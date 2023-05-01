import React from "react";
import { StyleSheet, SafeAreaView, View, StatusBar } from "react-native";

function Screen({ children, style }) {
  return (
    <SafeAreaView style={[styles.screen, style]}>
      <View style={[styles.view, style]}>{children}</View>
      <StatusBar
        // backgroundColor="#03a9f4"
        backgroundColor='#CCEFF1'
        barStyle="dark-content"
      // backgroundColor="transparent"
      // translucent={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {

    flex: 1,
  },
  view: {
    flex: 1,
  },
});

export default Screen;
