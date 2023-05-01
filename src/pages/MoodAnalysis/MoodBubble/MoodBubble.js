import React, { Component } from 'react';
// import moment from 'moment';
import { connect } from 'react-redux';
// import { userActions } from '../../_actions';
import { dashboardActions } from '../../../_actions';
import {
    Platform, StyleSheet, View, Text, ScrollView,Dimensions,ActivityIndicator,
    Image, TouchableOpacity, Alert, ImageBackground, TextInput, Modal
} from 'react-native';

import { scaleRatio } from '../../../helpers/index';

// import AsyncStorage from '@react-native-community/async-storage';
import moment from 'moment';

// import DropDownPicker from 'react-native-dropdown-picker';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

// import ModalSelector from 'react-native-modal-selector';

// import { RFPercentage, RFValue } from "react-native-responsive-fontsize";

class MoodAnalysis extends Component {
    constructor(props) {
        super(props)
        this.state = {
            filterReward: {
                label: 'Last 7 Days',
                value: '7days'
            },
            openDropDown: false,



            startData: moment().subtract(7, "days").format("YYYY-MM-DD"),
            endDate: moment().format("YYYY-MM-DD"),

            startDataNotReverse: moment().subtract(7, "days").format("DD-MM-YYYY"),
            endDateNotReverse: moment().format("DD-MM-YYYY"),

            moodName: 'Mood Bubble'

        }
    }
    componentDidMount() {
        let { startData, endDate } = this.state;
        let data = {
            "startDate": startData,
            "endDate": endDate
        }

        this.props.dispatch(dashboardActions.getMoodDetails(data));
// console.log(data);
this.props.dispatch(dashboardActions.getUdayTranslation());

    }

    selectDateFn = (data) => {



        let startData = '';
        let endDate = '';

        let startDataNotReverse = '';
        let endDateNotReverse = '';

        if (data.value === '7days') {
            startData = moment().subtract(7, "days").format("YYYY-MM-DD");
            endDate = moment().format("YYYY-MM-DD");

            startDataNotReverse = moment().subtract(7, "days").format("DD-MM-YYYY");
            endDateNotReverse = moment().format("DD-MM-YYYY");
        }
        else if (data.value === '30days') {
            startData = moment().subtract(30, "days").format("YYYY-MM-DD");
            endDate = moment().format("YYYY-MM-DD");

            startDataNotReverse = moment().subtract(30, "days").format("DD-MM-YYYY");
            endDateNotReverse = moment().format("DD-MM-YYYY");
        }
        else {
            startData = '01-01-1990';
            endDate = moment().format("YYYY-MM-DD");

        }


        this.setState({
            filterReward: data,

            startData: startData,
            endDate: endDate,

            startDataNotReverse: startDataNotReverse,
            endDateNotReverse: endDateNotReverse,

        })


        let data2 = {
            "startDate": startData,
            "endDate": endDate
        }

        this.props.dispatch(dashboardActions.getMoodDetails(data2));



    }


    handleMoodName = (name) => {
        // console.log('moodName:---------------> ',name)
        if (this.state.moodName === name) {
            this.setState({ moodName: 'Mood Bubble' })
        }
        else {
            this.setState({ moodName: name })
        }
    }


    render() {
        let { dashboard } = this.props;
        let { getMoodDetailsData,moodload,getUdayTranslation } = dashboard;
        let { filterReward, startDataNotReverse, endDateNotReverse, moodName } = this.state;


        // console.log('getMoodDetailsData: ',getMoodDetailsData)

        let dropdownList =
            [
                { label: 'Last 7 Days', value: '7days' },
                { label: 'Last 30 Days', value: '30days' },
                { label: 'Lifetime', value: 'lifetime' },
                // {label: 'Custom', value: 'custom'}
            ]


        let moodColors = [
            {
                name: 'Joyful',
                color: '#7cd4de',
                color2: '#33bdcc'
            },
            {
                name: 'Relaxed',
                color: '#e3c868',
                color2: '#d7b128'
            },
            {
                name: 'Motivated',
                color: '#eba64d',
                color2: '#e68d19'
            },
            {
                name: 'Angry',
                color: '#ff9999',
                color2: '#ff4d4d'
            },
            {
                name: 'Lonely',
                color: '#54d688',
                color2: '#2db965'
            },
            {
                name: 'Sad',
                color: '#c97cde',
                color2: '#b347d1'
            }
        ]


        // console.log('filterReward',filterReward)

        let moodList = []

        if (getMoodDetailsData) {
            let total = getMoodDetailsData.number_1 + getMoodDetailsData.number_2 + getMoodDetailsData.number_3 + getMoodDetailsData.number_4 + getMoodDetailsData.number_5 + getMoodDetailsData.number_6;


            function bubbleSize(data) {
                let defaultSize = 15;
                let size = 0;
                let percentage = parseInt((data * 100) / total);
                size = percentage;


                return size;
            }


            moodList = [
                {
                    name: 'Joyful',
                    color: '#7cd4de',
                    color2: '#33bdcc',
                    score: getMoodDetailsData.number_1,
                    size: bubbleSize(getMoodDetailsData.number_1)
                },
                {
                    name: 'Relaxed',
                    color: '#e3c868',
                    color2: '#d7b128',
                    score: getMoodDetailsData.number_2,
                    size: bubbleSize(getMoodDetailsData.number_2)
                },
                {
                    name: 'Motivated',
                    color: '#eba64d',
                    color2: '#e68d19',
                    score: getMoodDetailsData.number_3,
                    size: bubbleSize(getMoodDetailsData.number_3)
                },
                {
                    name: 'Angry',
                    color: '#ff9999',
                    color2: '#ff4d4d',
                    score: getMoodDetailsData.number_4,
                    size: bubbleSize(getMoodDetailsData.number_4)
                },
                {
                    name: 'Lonely',
                    color: '#54d688',
                    color2: '#2db965',
                    score: getMoodDetailsData.number_5,
                    size: bubbleSize(getMoodDetailsData.number_5)
                },
                {
                    name: 'Sad',
                    color: '#c97cde',
                    color2: '#b347d1',
                    score: getMoodDetailsData.number_6,
                    size: bubbleSize(getMoodDetailsData.number_6)
                }
            ]
        }

        moodList.sort((a, b) => a.score - b.score);

        // if(moodList && moodList.length>0){
        //     moodList.forEach((item,index)=>{
        //         if(index===0){

        //         }
        //         else{
        //             if(item.score===moodList[index-1].score){
        //                 moodList[index].size = moodList[index-1].size;
        //             }
        //         }

        //     })
        // }


        // console.log('moodList: ',moodList)


        
        let bubbletitle=''
        let last=''
        let joyfull=''
       let relaxed=''
       let motivated=''
       let angry=''
       let lonely=''
       let sad=''
        if(getUdayTranslation&&getUdayTranslation.length>0){
          getUdayTranslation.map((item,i)=>{
          // subdata=item.name
      
     
       
         if(item&&item.elementKey==='bubbletitle'){
            bubbletitle=item
         }
     else if(item&&item.elementKey==='last'){
        last=item
     }
     else if(item&&item.elementKey==='joyfull'){
        joyfull=item
     }
     else if(item&&item.elementKey==='relaxed'){
        relaxed=item
     }
     else if(item&&item.elementKey==='motivated'){
        motivated=item
     }
     else if(item&&item.elementKey==='angry'){
        angry=item
     }
     else if(item&&item.elementKey==='lonely'){
        lonely=item
     }
     else if(item&&item.elementKey==='sad'){
        sad=item
     }
   
    })}
    // console.log(joyfull.name);
        
        return (
            <View style={{flex:1}}>

            <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={{ backgroundColor: 'white', flex: 1 }}>
                <View style={{ backgroundColor: 'white', flex: 1 }}>

                    <View style={{
                        padding: 10,
                        paddingBottom: 5

                    }}>
                        <Text style={{ textAlign: 'center', padding: screenWidth*0.021, fontFamily:'Poppins-Regular',fontSize: screenWidth*0.035, color: '#79798D' }}>{bubbletitle&&bubbletitle.name?bubbletitle.name:'Mood Bubble helps us identify the most frequent mood you experienced in this time frame. Bigger the bubble higher the frequency of that mood.'}</Text>
                    </View>


                    <View style={{
                        alignItems: 'center'
                    }}>


                        <View style={{ marginBottom: 10 }}>
                            <TouchableOpacity onPress={() => this.setState({ openDropDown: true })}>
                                <View style={{
                                    backgroundColor: '#fff',
                                    marginRight: 15,
                                    padding: 5,
                                    borderRadius: 4,
                                    borderColor: '#000',
                                    borderWidth: 0.3,
                                    width: 120

                                }}>
                                    <Text style={{fontFamily:'Poppins-Regular',fontSize:14 , textAlign: 'center',color:"#3D405B" }}>{filterReward.label}</Text>
                                </View>
                            </TouchableOpacity>
                            {this.state.openDropDown ?
                                <Modal
                                    transparent={true}
                                    visible={this.state.openDropDown}
                                >
                                    <View style={{
                                        backgroundColor: '#000000aa',

                                        padding: 10,
                                        margin: scaleRatio(10),
                                        borderRadius: 4,
                                        marginBottom: scaleRatio(40),
                                        marginTop: scaleRatio(40),

                                        borderColor: '#000',
                                        borderWidth: 0.3,

                                    }}>

                                        <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}>
                                            {dropdownList && dropdownList.length > 0 ?
                                                dropdownList.map((item) =>
                                                    <TouchableOpacity onPress={() => { this.setState({ openDropDown: false }); this.selectDateFn(item) }} style={{ backgroundColor: '#fff', marginBottom: 5 }}>
                                                        <View style={{ padding: 2, borderWidth: 0.3, borderBottomColor: '#000' }}>
                                                            <Text style={{ fontFamily:'Poppins-Regular',fontSize:14 , textAlign: 'center', color: "#00AFB9" }}>{item.label}</Text>
                                                        </View>
                                                    </TouchableOpacity>
                                                ) : null}

                                        </ScrollView>

                                        <TouchableOpacity onPress={() => { this.setState({ openDropDown: false }); }} style={{ backgroundColor: '#fff', margin: 10, borderRadius: 10 }}>
                                            <View style={{ padding: 2, borderWidth: 0.3, borderBottomColor: '#000' }}>
                                                <Text style={{ fontFamily:'Poppins-Regular',fontSize:14 , textAlign: 'center', color: "red" }}>{"Cancel"}</Text>
                                            </View>
                                        </TouchableOpacity>


                                    </View>
                                </Modal>


                                : null}
                        </View>
                        {/* New Dropdown code --- end */}

                    </View>

                    <View style={{
                        padding: 10,
                        height: 100,
                        alignItems: 'center'
                    }}>
                        <Text style={{ fontFamily:'Poppins-SemiBold',fontSize:14 , color: '#3D405B' }}>{(filterReward.value !== 'lifetime') ? startDataNotReverse + ' to ' + endDateNotReverse : "Total Available"}</Text>
                        <Text style={{ color: '#757575', marginTop: 10, fontFamily:'Poppins-Regular',fontSize:14 }}>{moodName}</Text>
                    </View>



                    {moodList && moodList.length > 0 ?
                        <>

                            <View style={{
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>


                                <View style={{
                                    flexDirection: 'row'
                                }}>
                                    <TouchableOpacity onPress={() => this.handleMoodName(moodList[1].name)}>
                                        <View style={{
                                            width: 20,
                                            height: 20,
                                            borderRadius: 20,
                                            borderWidth: 1,
                                            marginTop: 40,
                                            marginLeft: 12,
                                            backgroundColor: moodList[1].color,
                                            borderColor: moodList[1].color2

                                        }}>
                                        </View></TouchableOpacity>

                                    {moodList[1].name === moodName ?
                                        <View style={{
                                            borderWidth: 2,
                                            padding: 2,
                                            position: 'absolute',
                                            zIndex: 20,
                                            backgroundColor: '#fff',
                                            borderRadius: 5,
                                            borderColor: moodList[1].color2,
                                            marginLeft: -75,
                                            marginTop: 30
                                        }}>
                                            <Text style={{ color: moodList[1].color2, fontFamily:'Poppins-SemiBold',fontSize:14  }}>{moodList[1].name}:{moodList[1].score}</Text>
                                        </View>
                                        : null}



                                    <TouchableOpacity onPress={() => this.handleMoodName(moodList[3].name)}>
                                        <View style={{
                                            width: 35,
                                            height: 35,
                                            borderRadius: 35,
                                            borderWidth: 1,
                                            marginTop: 17,
                                            marginLeft: 5,
                                            backgroundColor: moodList[3].color,
                                            borderColor: moodList[3].color2

                                        }}>
                                        </View></TouchableOpacity>


                                    {moodList[3].name === moodName ?
                                        <View style={{
                                            borderWidth: 2,
                                            padding: 2,
                                            position: 'absolute',
                                            zIndex: 20,
                                            backgroundColor: '#fff',
                                            borderRadius: 5,
                                            borderColor: moodList[3].color2,
                                            marginLeft: -10,
                                            marginTop: -10
                                        }}>
                                            <Text style={{ color: moodList[3].color2, fontFamily:'Poppins-SemiBold',fontSize:14}}>{moodList[3].name}:{moodList[3].score}</Text>
                                        </View>
                                        : null}



                                    <TouchableOpacity onPress={() => this.handleMoodName(moodList[5].name)}>
                                        <View style={{
                                            width: 60,
                                            height: 60,
                                            borderRadius: 60,
                                            borderWidth: 1,
                                            marginBottom: 5,
                                            marginLeft: 5,
                                            backgroundColor: moodList[5].color,
                                            borderColor: moodList[5].color2


                                        }}>
                                        </View></TouchableOpacity>


                                    {moodList[5].name === moodName ?
                                        <View style={{
                                            borderWidth: 2,
                                            padding: 2,
                                            position: 'absolute',
                                            zIndex: 20,
                                            backgroundColor: '#fff',
                                            borderRadius: 5,
                                            borderColor: moodList[5].color2,
                                            marginLeft: 127,
                                            marginTop: -25
                                        }}>
                                            <Text style={{ color: moodList[5].color2, fontFamily:'Poppins-SemiBold',fontSize:14 }}>{moodList[5].name}:{moodList[5].score}</Text>
                                        </View>
                                        : null}



                                </View>

                                <View style={{
                                    flexDirection: 'row'
                                }}>

                                    <TouchableOpacity onPress={() => this.handleMoodName(moodList[2].name)}>
                                        <View style={{
                                            width: 27,
                                            height: 27,
                                            borderRadius: 27,
                                            borderWidth: 1,
                                            marginTop: -5,
                                            marginLeft: 15,
                                            backgroundColor: moodList[2].color,
                                            borderColor: moodList[2].color2


                                        }}>
                                        </View></TouchableOpacity>


                                    {moodList[2].name === moodName ?
                                        <View style={{
                                            borderWidth: 2,
                                            padding: 2,
                                            position: 'absolute',
                                            zIndex: 20,
                                            backgroundColor: '#fff',
                                            borderRadius: 5,
                                            borderColor: moodList[2].color2,
                                            marginLeft: -45,
                                            marginTop: 15
                                        }}>
                                            <Text style={{ color: moodList[2].color2, fontFamily:'Poppins-SemiBold',fontSize:14 }}>{moodList[2].name}:{moodList[2].score}</Text>
                                        </View>
                                        : null}




                                    <TouchableOpacity onPress={() => this.handleMoodName(moodList[0].name)}>
                                        <View style={{
                                            width: 15,
                                            height: 15,
                                            borderRadius: 15,
                                            borderWidth: 1,
                                            marginTop: -10,
                                            marginLeft: 5,
                                            backgroundColor: moodList[0].color,
                                            borderColor: moodList[0].color2


                                        }}>
                                        </View>
                                    </TouchableOpacity>


                                    {moodList[0].name === moodName ?
                                        <View style={{
                                            borderWidth: 2,
                                            padding: 2,
                                            position: 'absolute',
                                            zIndex: 20,
                                            backgroundColor: '#fff',
                                            borderRadius: 5,
                                            borderColor: moodList[0].color2,
                                            marginLeft: 70,
                                            marginTop: -25
                                        }}>
                                            <Text style={{ color: moodList[0].color2, fontFamily:'Poppins-SemiBold',fontSize:14 }}>{moodList[0].name}:{moodList[0].score}</Text>
                                        </View>
                                        : null}



                                    <TouchableOpacity onPress={() => this.handleMoodName(moodList[4].name)}>
                                        <View style={{
                                            width: 45,
                                            height: 45,
                                            borderRadius: 45,
                                            borderWidth: 1,
                                            marginLeft: -7,
                                            backgroundColor: moodList[4].color,
                                            borderColor: moodList[4].color2


                                        }}>
                                        </View>
                                    </TouchableOpacity>

                                    {moodList[4].name === moodName ?
                                        <View style={{
                                            borderWidth: 2,
                                            padding: 2,
                                            position: 'absolute',
                                            zIndex: 20,
                                            backgroundColor: '#fff',
                                            borderRadius: 5,
                                            borderColor: moodList[4].color2,
                                            marginLeft: 105,
                                            marginTop: 35
                                        }}>
                                            <Text style={{ color: moodList[4].color2, fontFamily:'Poppins-SemiBold',fontSize:14 }}>{moodList[4].name}:{moodList[4].score}</Text>
                                        </View>
                                        : null}



                                </View>






                            </View>


                            <View style={{
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginTop: 60,
                                flexDirection: 'row',
                                flexWrap: 'wrap',
                                width: '85%',
                                marginLeft: 10,
                            }}>

                                <View style={{
                                    width: '30%',
                                    height: 30,

                                    alignItems: 'center',
                                    paddingLeft: 30,
                                    flexDirection: 'row'
                                }}>
                                    <View style={{
                                        width: 15,
                                        height: 15,
                                        borderWidth: 1,
                                        borderRadius: 15,
                                        backgroundColor: moodColors[0].color,
                                        borderColor: moodColors[0].color2
                                    }}></View>
                                    <Text style={{ marginLeft: 10, fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030, color: '#3D405B' }}>{joyfull&&joyfull.name?joyfull.name:'Joyful'}</Text>
                                </View>

                                <View style={{
                                    width: '30%',
                                    height: 30,

                                    alignItems: 'center',
                                    paddingLeft: 30,
                                    flexDirection: 'row'
                                }}>
                                    <View style={{
                                        width: 15,
                                        height: 15,
                                        borderWidth: 1,
                                        borderRadius: 15,
                                        backgroundColor: moodColors[1].color,
                                        borderColor: moodColors[1].color2
                                    }}></View>
                                    <Text style={{ marginLeft: 10,fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030, color: '#3D405B' }}>{relaxed&&relaxed.name?relaxed.name:'Relaxed'}</Text>
                                </View>

                                <View style={{
                                    width: '35%',
                                    height: 30,

                                    alignItems: 'center',
                                    paddingLeft: 30,
                                    flexDirection: 'row'
                                }}>
                                    <View style={{
                                        width: 15,
                                        height: 15,
                                        borderWidth: 1,
                                        borderRadius: 15,
                                        backgroundColor: moodColors[2].color,
                                        borderColor: moodColors[2].color2
                                    }}></View>
                                    <Text style={{ marginLeft: 10,fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030, color: '#3D405B' }}>{motivated&&motivated.name?motivated.name:'Motivated'}</Text>
                                </View>
                                <View style={{
                                    width: '30%',
                                    height: 30,

                                    alignItems: 'center',
                                    paddingLeft: 30,
                                    flexDirection: 'row'
                                }}>
                                    <View style={{
                                        width: 15,
                                        height: 15,
                                        borderWidth: 1,
                                        borderRadius: 15,
                                        backgroundColor: moodColors[3].color,
                                        borderColor: moodColors[3].color2
                                    }}></View>
                                    <Text style={{ marginLeft: 10,fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030, color: '#3D405B' }}>{angry&&angry.name?angry.name:'Angry'}</Text>
                                </View>

                                <View style={{
                                    width: '30%',
                                    height: 30,

                                    alignItems: 'center',
                                    paddingLeft: 30,
                                    flexDirection: 'row'
                                }}>
                                    <View style={{
                                        width: 15,
                                        height: 15,
                                        borderWidth: 1,
                                        borderRadius: 15,
                                        backgroundColor: moodColors[4].color,
                                        borderColor: moodColors[4].color2
                                    }}></View>
                                    <Text style={{ marginLeft: 10, fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030, color: '#3D405B' }}>{lonely&&lonely.name?lonely.name:'Lonely'}</Text>
                                </View>

                                <View style={{
                                    width: '35%',
                                    height: 30,

                                    alignItems: 'center',
                                    paddingLeft: 30,
                                    flexDirection: 'row'
                                }}>
                                    <View style={{
                                        width: 15,
                                        height: 15,
                                        borderWidth: 1,
                                        borderRadius: 15,
                                        backgroundColor: moodColors[5].color,
                                        borderColor: moodColors[5].color2
                                    }}></View>
                                    <Text style={{ marginLeft: 10, fontFamily:'Poppins-SemiBold',fontSize:screenWidth*0.030, color: '#3D405B' }}>{sad&&sad.name?sad.name:'Sad'}</Text>
                                </View>

                            </View>

                        </>
                        : <View style={{alignSelf:'center',marginTop:screenWidth*0.084}}>
                          <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
                            </View>}











                </View>
            </ScrollView>
    
            </View>
        )
    }
}
function mapStateToProps(state) {
    // console.log("state Home::::::::::::  ", state);
    const { loggingIn } = state.authentication;
    const { users, dashboard } = state;
    return {
        loggingIn,
        users,
        dashboard
    };
}
export default connect(mapStateToProps)(MoodAnalysis);
