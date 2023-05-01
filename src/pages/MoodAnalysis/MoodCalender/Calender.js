import React, { Component } from 'react';
import { connect } from 'react-redux';
import { dashboardActions } from '../../../_actions';
import moment from 'moment';

import {
  Platform, StyleSheet, View, Text, Dimensions,
  Image, TouchableOpacity, Alert, ImageBackground, TextInput
} from 'react-native';
// import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
class DailyCalender extends Component {
  constructor(props) {
    super(props);
    this.state = {
      InputMoment: moment(),
      number: 0,
      loader: false
    }

    this.inputRef = React.createRef();

  }
  componentDidMount() {

    // var dateFromX = moment(moment().format('YYYY-MM')).subtract(2,'months');
    // var momentFn = moment()
    let momentFn = this.state.InputMoment;

    let currMonth = momentFn.format('MM');
    let currYear = momentFn.format('YYYY');




    // let currMonth= '10';
    // let currYear= '2020';

    this.props.dispatch(dashboardActions.getEmployeeHappynessByMonths({
      month: currMonth,
      year: currYear
    }));

  }
  static getDerivedStateFromProps(nextProps, prevState) {

    if (nextProps.dashboard.getEmployeeHappinessSuccess) {
      return {
        ...nextProps,
        trackMessage: 'You can see getEmployeeHappinessSuccess here!',
        loader: false

      }
    } else {
      return {
        ...nextProps
      }
    }

  }




  openDailyHappyNPS = () => {
    this.setState({ openDailyHappinessModal: true })
  }

  closeDailyHappyNPS = () => {
    this.setState({ openDailyHappinessModal: false })
  }



  readMoreStories = (story) => {
    // this.setState({readMore:story.id, currStory:story})
    this.props.history.push('/app/inspirationalstorydetails/' + story.id.toString())
  }

  readMoreBooks = (book) => {
    this.props.history.push('/app/resourcedetails/books/' + book.id.toString())
  }



  changeMonth = (value) => {
    //   console.log('onClick={()=>this.changeMonth(1)}')
    this.setState({ loader: true })

    let { number, InputMoment } = this.state;

    if (InputMoment.format('YYYY') === moment().format('YYYY')) {

      if (value === 1 && InputMoment.format('MM') !== '01') {
        number = number + 1;

      }
      else if (value === 2 && InputMoment.format('MM') !== '12') {
        number = number - 1;

      }
      else {
        //no code
      }


      this.setState({ InputMoment: moment(moment().format('YYYY-MM')).subtract(number, 'months'), number })

      let momentFn = moment(moment().format('YYYY-MM')).subtract(number, 'months');

      let currMonth = momentFn.format('MM');
      let currYear = momentFn.format('YYYY');

      this.props.dispatch(dashboardActions.getEmployeeHappynessByMonths({
        month: currMonth,
        year: currYear
      }));
    }



  }

  onDayClick = (data, isMissed, SelectedDateNotReverse, isDay) => {
    if (isDay) {
      let { getMoodAnalysisCall } = this.props;
      getMoodAnalysisCall(data, isMissed, SelectedDateNotReverse);
    }
  }


  render() {

    let { getMoodAnalysisCall, getEmployeeHappinessData, PresentData,getUdayTranslation } = this.props;

    let momentFn = this.state.InputMoment;


    let currYearMonth = momentFn.format('YYYY-MM');
    // let currYearMonth = '2021-01-01';


    let currMonth = moment(currYearMonth).format('MM');
    let currYear = moment(currYearMonth).format('YYYY');
    // let PresentDate = momentFn.format('DD-MM-YYYY');

    let monthYearLabel = moment(currYearMonth).format('MMMM  YYYY');
    let currMonthSTARTDAY = moment(currYearMonth).startOf('month').day();
    let currMonthENDDAY = moment(currYearMonth).endOf('month').day();
    var PreviousMonth = moment(currYearMonth).subtract(1, 'months').daysInMonth();
    var NextMonth = moment(currYearMonth).subtract(-1, 'months').daysInMonth();
    let PreviousMonthDayTemp = (PreviousMonth - currMonthSTARTDAY + 1);
    let monthDays = moment(currYearMonth, "YYYY-MM").daysInMonth();
    let daysNo = (parseInt(moment(currYearMonth, "YYYY-MM").daysInMonth()) + currMonthSTARTDAY + (6 - (parseInt(currMonthENDDAY) + 1)));

    let daysNoArray = [...Array(daysNo + 1).keys()]

    let indexing = [
      {
        value1: 0,
        value2: 7
      },
      {
        value1: 7,
        value2: 14
      },
      {
        value1: 14,
        value2: 21
      },
      {
        value1: 21,
        value2: 28
      },
      {
        value1: 28,
        value2: 35
      },
      {
        value1: 35,
        value2: 42
      }
    ]



    // console.log('daysNoArray ',daysNoArray)







    // console.log('monthDays',monthDays)
    let sunday=''
    let mon=''
    let tue=''
   let wed=''
   let thu=''
   let fri=''
   let sat=''
   let sad=''
    if(getUdayTranslation&&getUdayTranslation.length>0){
      getUdayTranslation.map((item,i)=>{
      // subdata=item.name
  
 
   
     if(item&&item.elementKey==='sunday'){
        sunday=item
     }
 else if(item&&item.elementKey==='mon'){
    mon=item
 }
 else if(item&&item.elementKey==='tue'){
    tue=item
 }
 else if(item&&item.elementKey==='wed'){
    wed=item
 }
 else if(item&&item.elementKey==='thu'){
    thu=item
 }
 else if(item&&item.elementKey==='fri'){
    fri=item
 }
 else if(item&&item.elementKey==='sat'){
    sat=item
 }
 else if(item&&item.elementKey==='sad'){
    sad=item
 }

})}


    return (
      <>

        <View style={{}}>
          <View style={{

            flexDirection: "row", justifyContent: "space-between",
            padding: 10
          }}>
            {/* <TouchableOpacity style={{width:'33%',}} onPress={() => this.changeMonth(1)}> 
                     <Image source={require('../../Statics/img/Button/arrow-left.png')}
                     style={{ flex: 1 ,resizeMode:'contain', height:40, width:40 }} />
                </TouchableOpacity> */}

            <Text onPress={() => this.changeMonth(1)} style={{ marginLeft: 8, fontWeight: 'bold', color: '#757575', height: 40 }}>
              <Image source={require('../../../Statics/img/Button/arrow-left.png')}
                style={{ flex: 1, resizeMode: 'contain', height: 30, width: 30 }} />
            </Text>
            <Text style={{ textAlign: 'center', fontWeight: 'bold', color: '#757575', marginTop: 15 }}>{monthYearLabel}</Text>


            <Text onPress={() => this.changeMonth(2)} style={{ marginRight: 8, fontWeight: 'bold', color: '#757575', height: 40, marginTop: 1 }}>
              <Image source={require('../../../Statics/img/Button/arrow-right.png')}
                style={{ flex: 1, resizeMode: 'contain', height: 30, width: 30 }} />
            </Text>

          </View>

          <View style={{
            // paddingLeft: screenHeight * 0.017,
            // marginLeft: -screenWidth * 0.015,
            // paddingRight: 8,
            // alignSelf: 'flex-start',
            paddingTop: 24,
            paddingTop: 0,
alignSelf:'center',
            flexDirection: 'row'
          }}>
            {[sunday&&sunday.name?sunday.name.slice(0,4):'Sun', mon&&mon.name?mon.name.slice(0,4):'Mon', tue&&tue.name?tue.name.slice(0,4):'Tue', wed&&wed.name?wed.name.slice(0,4):'Wed', thu&&thu.name?thu.name.slice(0,4):'Thu', fri&&fri.name?fri.name.slice(0,4):'Fri', sat&&sat.name?sat.name.slice(0,4):'Sat'].map((name, index) =>
              <Text key={index} style={{ color: '#757575', fontSize:screenWidth*0.036, paddingRight: screenWidth * 0.034,fontFamily:'Source-SemiBold',paddingLeft:screenWidth*0.034, }}>{name}</Text>
            )}



          </View>
          <View style={{
            // marginLeft: screenHeight * 0.017,
            alignSelf: 'center',
            paddingTop: 16
          }}>
            {indexing.map((item, indexmain) =>
              <>
                <View key={indexmain} style={{ flexDirection: 'row', }}>
                  {daysNoArray.map((cell, index) =>
                    <View key={index}>
                      {(index + 1 > item.value1) && (index + 1 <= item.value2) ?
                        <CalenderColumn

                          cell={cell}
                          index={index}
                          key={index}
                          currMonth={currMonth}
                          currYear={currYear}
                          firstDayNo={currMonthSTARTDAY + 1}
                          monthDays={monthDays}
                          PreviousMonthDayTemp={PreviousMonthDayTemp}

                          getMoodAnalysisCall={getMoodAnalysisCall}

                          getEmployeeHappinessData={getEmployeeHappinessData}

                          PresentDate={PresentData}

                          onDayClick={this.onDayClick}
                        />
                        : null}
                    </View>
                  )}
                </View>

              </>
            )}
          </View>
          <View>

          </View>


        </View>

      </>
    );
  }
}


function CalenderColumn(props) {

  const { onDayClick, PresentDate, index, getEmployeeHappinessData, currMonth, currYear, firstDayNo, monthDays, PreviousMonthDayTemp, getMoodAnalysisCall } = props;

  //   let firstDayNo = moment().startOf('month').day()







  let indexCount = index + 1;


  let isDay = false;
  let DayLabel = ''
  if ((indexCount >= firstDayNo) && (indexCount - (firstDayNo - 1)) <= monthDays) {
    isDay = true;
    DayLabel = ((indexCount) - (firstDayNo - 1)).toString()
  }
  else if ((indexCount >= firstDayNo) && (indexCount - (firstDayNo - 1)) > monthDays) {
    isDay = false;
    DayLabel = (((indexCount) - (firstDayNo - 1)) - monthDays).toString();
  }
  else {
    isDay = false;
    DayLabel = (PreviousMonthDayTemp + index).toString();
  }










  let SelectedDate = '';
  let SelectedDateNotReverse = '';
  let currentDate = ''
  let currentDateReverse = ''

  if (DayLabel.length === 1) {
    SelectedDate = currYear + '-' + currMonth + '-' + '0' + DayLabel;
    SelectedDateNotReverse = '0' + DayLabel + '-' + currMonth + '-' + currYear;
    currentDate = '0' + DayLabel + '-' + currMonth + '-' + currYear;
    currentDateReverse = currYear + '-' + currMonth + '-' + '0' + DayLabel;
  }
  else {
    SelectedDate = currYear + '-' + currMonth + '-' + DayLabel;
    SelectedDateNotReverse = DayLabel + '-' + currMonth + '-' + currYear;
    currentDate = DayLabel + '-' + currMonth + '-' + currYear;
    currentDateReverse = currYear + '-' + currMonth + '-' + DayLabel;
  }


  // let currentDate = DayLabel+'-'+currMonth+'-'+currYear;
  // let currentDateReverse = currYear+'-'+currMonth+'-'+DayLabel;



  let CurrentItem = '';
  if (getEmployeeHappinessData && getEmployeeHappinessData.length > 0) {
    getEmployeeHappinessData.forEach((item) => {
      if (isDay) {
        // console.log('---->>>----->>>>----->>.',item.currentdate + ' '+currentDate)
        if ((item.currentdate === currentDate) && (item.number !== 0)) {
          CurrentItem = item;
        }
      }

    });
  }


  // console.log('item:',CurrentItem);

  let isMissed = true;
  if (CurrentItem) {
    isMissed = false;
  }


  let selectorColorBlue = '#177deb';
  let selectorColorGray = '#fafafa';

  let bgColorWhite = '#fff';
  let bgColorGreen = '#1ed670';
  let bgColorRed = '#f55f5f';
  let bgColorYellow = '#f0a905';

  let textColorBlack = '#000'
  let textColorWhite = '#fff'
  let textColorGray = '#cfcfcf'


  let BGCOLOR = '';
  let TEXTCOLOR = '';


  let isSelected = false;






  //   if(DayLabel){
  if (isDay) {

    if (PresentDate === currentDateReverse) {
      isSelected = true
    }

    // isSelected = true;
    // console.log("CurrentItem",CurrentItem);

    if (CurrentItem && CurrentItem.marks > 0) {
      BGCOLOR = bgColorGreen;
      TEXTCOLOR = textColorWhite;
    }
    else if (CurrentItem && CurrentItem.marks < 0) {
      BGCOLOR = bgColorRed;
      TEXTCOLOR = textColorWhite;
    }
    else if (CurrentItem && CurrentItem.marks === 0) {
      BGCOLOR = bgColorYellow;
      TEXTCOLOR = textColorWhite;
    }
    else {
      BGCOLOR = bgColorWhite;
      TEXTCOLOR = textColorBlack;
    }
  }
  else {
    //   isSelected = false;
    BGCOLOR = bgColorWhite;
    TEXTCOLOR = textColorGray;
  }

  // }
  // else{
  //   isSelected = false;
  //   BGCOLOR = bgColorWhite;
  //   if(isDay){
  //       TEXTCOLOR = textColorBlack;

  //   }
  //   else{
  //       TEXTCOLOR = textColorGray;
  //   }
  // }








  return (
    <>
      <View style={{marginLeft:screenWidth*0.015,marginRight:screenWidth*0.015, paddingTop: 8 }} >

        <TouchableOpacity onPress={() => onDayClick(SelectedDate, isMissed, SelectedDateNotReverse, isDay)}

          style={{
            width: screenWidth * 0.1,
            // width: 40,
            height: screenWidth * 0.1, borderRadius: 25, borderWidth: 5, color: '#757575', alignContent: "center", justifyContent: "center",

            backgroundColor: BGCOLOR,
            color: TEXTCOLOR,
            borderColor: (isSelected) ? '#00AFB9' : 'white',


          }}>

          <Text style={{
            textAlign: 'center',
            fontSize: screenWidth*0.035,color: "#3D405B",opacity:0.7,fontFamily:'Source-Regular'
          }}>{DayLabel}</Text>

        </TouchableOpacity>

      </View>

    </>
  );
}

function mapStateToProps(state) {
  // console.log("state  ", state);
  const { loggingIn } = state.authentication;
  const { users, dashboard } = state;
  return {
    loggingIn,
    users,
    dashboard
  };
}


export default connect(mapStateToProps)(DailyCalender);
