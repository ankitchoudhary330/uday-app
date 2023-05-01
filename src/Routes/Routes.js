import React, { Component } from 'react';
import { connect } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { dashboardActions } from '../_actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Splash from '../pages/Splash';
import Intro from '../pages/Intro/Intro';
import Login from '../pages/Login/Login';
import Home from '../pages/Home/Home';
import Verify from '../pages/Login/Verify';
// import BottomTab from './BottomTab';
import Loader from '../pages/Loader'
import Logout from '../pages/Logout/Logout'
import Workeranncouncement from '../pages/Workerannouncement/Workeranncouncement';
import Workerhelpdesk from '../pages/Workerhelpdesk/Workerhelpdesk';
import Workertraining from '../pages/WorkerTraining/Workertraining';
import Workeremgcontact from '../pages/Workeremgcontact/Workeremgcontact';
import Workersurvey from '../pages/Workersurvey/Workersurvey';
import Posh from '../pages/Posh/Posh';
// import Sidebar from './Sidebar';
import Myvoice from '../pages/Myvoice/Myvoice';
import Profile from '../pages/Profile/Profile';
import Myresoleticket from '../pages/Workerhelpdesk/Myresoleticket';
import Photogallery from '../pages/PhotoGallery/Photogallery';
import Workerannouncementinner from '../pages/Workerannouncement/Workerannouncementinner';
import Myvoicesucces from '../pages/Myvoice/Myvoicesucces';
import WorkerWeb from '../pages/Workersurvey/WorkerWeb';

import Detailspage from '../pages/Workerhelpdesk/Detailspage';
import Detailvoice from '../pages/Myvoice/Detailvoice';
import Videoplayername from '../pages/WorkerTraining/Videoplayername';
import Videoexpe from '../pages/WorkerTraining/Videoexpe';
import Breathingex from '../pages/Breathing/Breathingex';
import Anxiety from '../pages/Breathing/Anxiety';
import Relieveinner from '../pages/Breathing/Relieveinner';
import Sleepinner from '../pages/Breathing/Sleepinner';
import Breathinginner from '../pages/Breathing/Breathinginner';
import MoodSelect from '../pages/Home/MoodSelect';
import Music from '../pages/Music/Music';
import StoryCard from '../pages/StoryCard/StoryCard';
import StoriesDetailsScreen from '../pages/StoriesDetailsScreen/StoriesDetailsScreen';
import MoodAnalysis from '../pages/MoodAnalysis/MoodAnalysis';
// import Reels from '../pages/App/Reels';
import Quotes from '../pages/Quotes/Quotes';
import Musicinner from '../pages/Music/Musicinner';
import Homesc from '../pages/App/Screens/Homesc';
import ReelsPage from '../pages/Home/ReelsPage';
import Splash2 from '../pages/Splash2';
import Selectlang from '../pages/Languagecreen/Selectlang';


const RouteStack = createStackNavigator();

class Routes extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isLoggedIn: false,
      userData: '',
      isLoading: true
    }
  }


 
  async componentDidMount() {
    this.props.dispatch(dashboardActions.getClientProfile());


    let userData = await AsyncStorage.getItem("UserData");
    if (userData) {
      this.setState({ userData: JSON.parse(userData) })
    }

    setTimeout(() => {
      this.setState({ isLoading: false })
    }, 5200);


  }


  render() {


    let { users, dashboard } = this.props;
    let { UserCurrentStage, token } = users;
    let { clientProfile } = dashboard;

    let { userData, isLoading } = this.state;



    let profileCurrentstage = 11;
    let isLoggedIn = false;
    let loading = true;




    if (token) {
      isLoggedIn = true;
      profileCurrentstage = UserCurrentStage;

    }
    else if (userData && userData.token) {
      isLoggedIn = true;
      if (clientProfile && clientProfile.profile && clientProfile.profile.currentStage) {
        profileCurrentstage = clientProfile.profile.currentStage;
      }
    }
let loginvalue=userData.email

    let allroute='';

    if(loginvalue){
    if(loginvalue===null){
      allroute='Login'
    
    }
 else if(loginvalue>0){ allroute='Home'}
  }
    // console.log("profilecurr",userData);
    let RouteName = '';
   
    if (isLoggedIn) {

      if (profileCurrentstage === 0) {
        RouteName = 'Home'
      }
      else if (profileCurrentstage === 1) {
        RouteName = 'Home'
      }
      else if (profileCurrentstage >= 2 && profileCurrentstage < 11) {
        RouteName = 'Home'
      }
      loading = false;

    }

    else {

      RouteName = 'Splash';
      loading = false;

    }







    return (
      <>{isLoading ?
        
        <Splash2/>
        :

        <SafeAreaProvider>
          <NavigationContainer>
            {!isLoggedIn ?
              <RouteStack.Navigator headerMode='none' initialRouteName="Selectlang">

                {/* <RouteStack.Screen name="Intro" component={Intro} /> */}
                <RouteStack.Screen name="Selectlang" component={Selectlang} /> 
                <RouteStack.Screen name="Login" component={Login} />
                <RouteStack.Screen name="Verify" component={Verify} />


              </RouteStack.Navigator>
           :
              < RouteStack.Navigator headerMode='none' initialRouteName={("Home")}>
              
                <RouteStack.Screen name="Splash" component={Splash} />
                <RouteStack.Screen name="Loader" component={Loader} />
                <RouteStack.Screen name="Intro" component={Intro} />
                <RouteStack.Screen name="Login" component={Login} />
                <RouteStack.Screen name="Home" component={Home} /> 
                <RouteStack.Screen name="Verify" component={Verify} />
                <RouteStack.Screen name="Logout" component={Logout} />
           
                <RouteStack.Screen name="Selectlang" component={Selectlang} />
                <RouteStack.Screen name="Workeranncouncement" component={Workeranncouncement} />

                <RouteStack.Screen name="Splash2" component={Splash2} />
                <RouteStack.Screen name="Workerhelpdesk" component={Workerhelpdesk} />
               
                <RouteStack.Screen name="Workertraining" component={Workertraining} />
                <RouteStack.Screen name="Workeremgcontact" component={Workeremgcontact} />
                <RouteStack.Screen name="Workersurvey" component={Workersurvey} />
                <RouteStack.Screen name="Posh" component={Posh} />
                <RouteStack.Screen name="Myvoice" component={Myvoice} />
                <RouteStack.Screen name="Profile" component={Profile} />
                <RouteStack.Screen name="Myresoleticket" component={Myresoleticket} />
                <RouteStack.Screen name="Photogallery" component={Photogallery} />
              
                   <RouteStack.Screen name="Workerannouncementinner" component={Workerannouncementinner} />

                   <RouteStack.Screen name="Myvoicesucces" component={Myvoicesucces} />
                   <RouteStack.Screen name="WorkerWeb" component={WorkerWeb} />
                  
                   <RouteStack.Screen name="Detailspage" component={Detailspage} />
                   <RouteStack.Screen name="Detailvoice" component={Detailvoice} />
                   <RouteStack.Screen name="Videoplayername" component={Videoplayername} />
                   <RouteStack.Screen name="Videoexpe" component={Videoexpe} />
                   
                   <RouteStack.Screen name="Breathingex" component={Breathingex} />
                   <RouteStack.Screen name="Anxiety" component={Anxiety} />
                   <RouteStack.Screen name="Relieveinner" component={Relieveinner} />
                   <RouteStack.Screen name="Sleepinner" component={Sleepinner} />
                   <RouteStack.Screen name="Breathinginner" component={Breathinginner} />
                   
                   <RouteStack.Screen name="MoodSelect" component={MoodSelect} />
                   <RouteStack.Screen name="Music" component={Music} />
                   <RouteStack.Screen name="StoryCard" component={StoryCard} />
              
                   <RouteStack.Screen name="StoriesDetailsScreen" component={StoriesDetailsScreen} />
                   <RouteStack.Screen name="MoodAnalysis" component={MoodAnalysis} />
                   {/* <RouteStack.Screen name="Reels" component={Reels} /> */}
                   <RouteStack.Screen name="Quotes" component={Quotes} />
                   <RouteStack.Screen name="Musicinner" component={Musicinner} />
                   <RouteStack.Screen name="Homesc" component={Homesc} />

                   <RouteStack.Screen name="ReelsPage" component={ReelsPage} />

              </RouteStack.Navigator>
            }

          </NavigationContainer>
        </SafeAreaProvider>
      }
      </>
    );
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
export default connect(mapStateToProps)(Routes);