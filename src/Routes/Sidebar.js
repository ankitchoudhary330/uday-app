/*Example of RealM Database in React Native*/
import React, { Component } from 'react';
import { connect } from 'react-redux';


import { SafeAreaView, StatusBar } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context';


import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';



import AsyncStorage from '@react-native-async-storage/async-storage';


import Home from '../pages/Home/Home';


import { RouteStackNavigation, AuthStackNavigation, Loading } from './src/Routes/Routes';

// import { DrawerContent } from './DrawerContent';

import { dashboardActions } from '../_actions';

// const RouteStack = createStackNavigator();
// const Drawer = createDrawerNavigator();

class Sidebar extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isLoggedIn: false,
      isLoading: true
    }
  }


  componentDidMount() {
    this.props.dispatch(dashboardActions.getClientProfile());

    


  }


  render() {
    let { dashboard } = this.props;
    let { clientProfile } = dashboard;

    let profileData = '';
    if (clientProfile && clientProfile.profile) {
      profileData = clientProfile.profile;

    }

    // let { isLoggedIn, isLoading }  = this.state;

    return (


<View>
      {/* <Drawer.Navigator headerMode='none' initialRouteName='Home' drawerContent={props => <DrawerContent {...props} profileData={profileData} />}> */}

        {/* <Drawer.Screen name="Home" component={Home} options={{ header: () => null }} /> */}
        {/* <Drawer.Screen name="BottomTab" component={BottomTab} options={{ header: () => null }} /> */}





      {/* </Drawer.Navigator> */}
      </View>


    );
  }
}




function mapStateToProps(state) {
  // console.log("state  ", state.users);
  const { loggingIn } = state.authentication;
  const { users, dashboard } = state;
  return {
    loggingIn,
    users,
    dashboard
  };
}
export default connect(mapStateToProps)(Sidebar);
