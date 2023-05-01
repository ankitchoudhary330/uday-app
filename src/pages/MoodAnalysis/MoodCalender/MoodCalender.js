import React, { Component } from 'react';

import { connect } from 'react-redux';

import { dashboardActions } from '../../../_actions';
import {
    Platform, StyleSheet, View, Text, ScrollView,
    Image, TouchableOpacity, Alert, ImageBackground, ActivityIndicator,TextInput, Modal, Dimensions
} from 'react-native';

import Calendar from './Calender';
import moment from 'moment';
// import { RFPercentage, RFValue } from "react-native-responsive-fontsize";

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const numColumns = 2;



const size = Dimensions.get('window').width / numColumns;
const options = {
};


class MoodCalender extends Component {
    constructor(props) {
        super(props)
        this.state = {
            email: '',
            otp_code: '',
            showLogin: true,
            failureMSG: '',
            failureOTPMSG: '',
            show: false,
            show1: false,
            show2: false,
            show3: false,
            singleFile: '',
            respoe: '',

            formData: {
                "name": "",
                "mobile": "",
                "email": "",
                "message": ""
            },

            PresentData: moment().format('YYYY-MM-DD'),
            PresentDateNotReverse: moment().format('DD-MM-YYYY'),
            modalVisiblity: false,
            isDayMissed: true,

            CurrentMoodTextId: ''
        }
    }
    componentDidMount() {
        let currMonth = moment().format('MM');
        let currYear = moment().format('YYYY');

        // console.log('currMonth currYear: ',currMonth,currYear)

        let data = {
            month: currMonth,
            year: currYear
        }
        this.props.dispatch(dashboardActions.getEmployeeHappynessByMonths(data));

        this.props.dispatch(dashboardActions.getUdayTranslation());


    }
    static getDerivedStateFromProps(nextProps, prevState) {
        // console.log("nextProps  ",JSON.stringify(nextProps));
        if (nextProps.dashboard.getEmployeeTrackerSuccess) {
            return {
                ...nextProps,
                trackMessage: 'You can see your tracks here!'

            }
        }
        if (nextProps.dashboard.getEmployeeHappinessSuccess) {
            return {
                ...nextProps,
                trackMessage: 'You can see getEmployeeHappinessSuccess here!'

            }
        } else {
            return {
                ...nextProps
            }
        }

    }

    unhappy = () => {
        this.setState({ show: true })
    }
    moderate = () => {
        this.setState({ show2: true })
    }
    happ = () => {
        this.setState({ show3: true })
    }
    cardCancel = () => {
        this.setState({ show: false })
        this.setState({ show1: false })
        this.setState({ show2: false })
        this.setState({ show3: false })

    }
    happier = () => {
        this.setState({ show1: true })
    }

    handleMoodText = (id) => {
        if (this.state.CurrentMoodTextId === id) {
            this.setState({ CurrentMoodTextId: '' })
        }
        else {
            this.setState({ CurrentMoodTextId: id })
        }
    }


    getMoodAnalysisCall = (date, isMissed, SelectedDateNotReverse) => {
        // console.log('SelectedDate-------------->: ',date)
        this.setState({ PresentData: date, modalVisiblity: true, isDayMissed: isMissed, PresentDateNotReverse: SelectedDateNotReverse })

        let data = {
            "date": date
        }

        this.props.dispatch(dashboardActions.getDailiyMoodAnalysis(data));

    }


    render() {
        let { clientProfile, getDailyMoodAnalysisData, getEmployeeHappinessData,getUdayTranslation } = this.props.dashboard;
        let { PresentData, modalVisiblity, isDayMissed, PresentDateNotReverse, CurrentMoodTextId } = this.state;
        // console.log('getdailyMoodanalyasis', getDailyMoodAnalysisData);




        // console.log('PresentData: --<<><> ',getDailyMoodAnalysisData)
        let moodit = '';
        let total = 0;
        let overall = 0;

        if (getDailyMoodAnalysisData && getDailyMoodAnalysisData.data && getDailyMoodAnalysisData.data.length > 0) {
            getDailyMoodAnalysisData.data.map((item) => {
                total = total + item.marks;

                moodit = item.desc
            });
            overall = (total > 0) ? 'Happy' : (total === 0) ? 'Neutral' : 'Unhappy';

            // console.log('getDailyMoodAnalysisData: ',getDailyMoodAnalysisData)

        }

        // console.log('getEmployeeHappinessData: ',getEmployeeHappinessData)



        let calendartitle=''
        let last=''
        let joyfull=''
       let relaxed=''
       let motivated=''
       let angry=''
       let lonely=''
       let sad=''
       let unhappy1=''
       let unhappydata=''
       let happierdata=''
       let happier1=''
       let moderate1=''
       let happiest1=''
       let ok=''
       let youhave=''
       let youmood=''
       let youwer=''
       let moderatedata=''
       let onn=''
       let happiestdata=''
       let nocomment=''
        if(getUdayTranslation&&getUdayTranslation.length>0){
          getUdayTranslation.map((item,i)=>{
          // subdata=item.name
      
     
       
         if(item&&item.elementKey==='calendartitle'){
            calendartitle=item
         }
     else if(item&&item.elementKey==='last'){
        last=item
     }
     else if(item&&item.elementKey==='nocomment'){
        nocomment=item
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
     else if(item&&item.elementKey==='unhappy1'){
        unhappy1=item
     }
     else if(item&&item.elementKey==='unhappydata'){
        unhappydata=item
     }
       else if(item&&item.elementKey==='happier1'){
        happier1=item
     }
     else if(item&&item.elementKey==='happierdata'){
        happierdata=item
     }
     else if(item&&item.elementKey==='moderate1'){
        moderate1=item
     }
     else if(item&&item.elementKey==='moderatedata'){
        moderatedata=item
     }
     else if(item&&item.elementKey==='happiest1'){
        happiest1=item
     }
     else if(item&&item.elementKey==='happiestdata'){
        happiestdata=item
     }
     else if(item&&item.elementKey==='ok'){
        ok=item
     }
     else if(item&&item.elementKey==='youhave'){
        youhave=item
     }
     else if(item&&item.elementKey==='youwer'){
        youwer=item
     }
   
     else if(item&&item.elementKey==='youmood'){
        youmood=item
     }
     else if(item&&item.elementKey==='onn'){
        onn=item
     }
    })}
    
    let MoodList = [
        {
            "id": 1,
            "name": joyfull&&joyfull.name?joyfull.name:'Joyful',
            "emoji": require('../../../Statics/img/Moods/ic_joyful.png')
        },
        {
            "id": 2,
            "name": relaxed&&relaxed.name?relaxed.name:'Relaxed',
            "emoji": require('../../../Statics/img/Moods/ic_relaxed.png')
        },
        {
            "id": 3,
            "name": motivated&&motivated.name?motivated.name:'Motivated',
            "emoji": require('../../../Statics/img/Moods/ic_motivated.png')
        },
        {
            "id": 4,
            "name":angry&&angry.name?angry.name:'Angry',
            "emoji": require('../../../Statics/img/Moods/ic_angry.png')
        },
        {
            "id": 5,
            "name": lonely&&lonely.name?lonely.name:'Lonely',
            "emoji": require('../../../Statics/img/Moods/ic_lonely.png')
        },
        {
            "id": 6,
            "name": sad&&sad.name?sad.name:'Sad',
            "emoji": require('../../../Statics/img/Moods/ic_sad.png')
        }
    ]
        return (
            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={{
                        padding: 10
                    }}>
                        <Text style={{ textAlign: 'center', fontSize: screenWidth*0.035, color: '#757575', fontFamily:'Poppins-Regular',padding: screenWidth*0.021}}>{calendartitle&&calendartitle.name?calendartitle.name:'Look at this calender and observe your mood distribution over the days/weeks/months'}</Text>

                        <View style={{
                            justifyContent: "center", alignContent: "center", alignItems: "center"
                        }}>
                            <Calendar
                                getMoodAnalysisCall={this.getMoodAnalysisCall}
                                getDailyMoodAnalysisData={getDailyMoodAnalysisData}
                                getEmployeeHappinessData={getEmployeeHappinessData}
                                PresentData={PresentData}
                                getUdayTranslation={getUdayTranslation}
                            />
                        </View>

                        <View style={{
                            marginTop: 24
                        }}>
                            {!isDayMissed ?
                                <Text style={{ textAlign: 'center', fontSize:screenWidth*0.040 }}>{youwer&&youwer.name?youwer.name:'You were overall'} {overall} {onn&onn.name?onn.name:'on'} {PresentDateNotReverse}</Text>
                                :
                                (PresentDateNotReverse === moment().format('DD-MM-YYYY')) ?
                                    <Text style={{ textAlign: 'center', }}></Text>
                                    :
                                    <Text style={{ textAlign: 'center', }}>{youhave&&youhave.name?youhave.name:'You have missed telling us mood on'} {PresentDateNotReverse}</Text>
                            }
                        </View>

                        <Modal
                            transparent={true}
                            visible={modalVisiblity}
                        // visible={true}

                        >
                            <View style={{
                                backgroundColor: '#000000aa',
                                flex: 1
                            }}>

                                <View style={{
                                    backgroundColor: '#00AFB9',
                                    // width:'90%',
                                    height: isDayMissed ? '15%' : '90%',
                                    marginTop: 32,
                                    marginLeft: 8,
                                    marginRight: 8,
                                    // position:'absolute',
                                    // bottom:0,
                                    // flex:1,

                                    borderRadius: 15
                                }}>

                                    <TouchableOpacity onPress={() => this.setState({ modalVisiblity: false })} style={{ alignSelf: 'flex-end', margin: 8 }}>

                                        <Image source={require('../../../../Statics/img/ic_close_white.png')}
                                            style={{ resizeMode: 'contain', height: screenWidth*0.07, width: screenHeight*0.07 }} />

                                    </TouchableOpacity>

                                    <View style={{

                                    }}>

                                        {!isDayMissed ?
                                            <>
                                                <Text style={{
                                                    color: '#fff',
                                                    marginBottom: 20,
                                                    textAlign: 'center',
                                                    marginLeft: 16,
                                                    marginRight: 16,

                                                }}>{youwer&&youwer.name?youwer.name:'You were overall'} {overall} {onn&&onn.name?onn.name:'on'} {PresentDateNotReverse}</Text>
                                                <ScrollView style={{ overflow: 'scroll', height: "85%" }} showsVerticalScrollIndicator={false}>
                                                    <View style={{}}>

                                                        {getDailyMoodAnalysisData && getDailyMoodAnalysisData.data && getDailyMoodAnalysisData.data.length > 0 ?
                                                            getDailyMoodAnalysisData.data.map((item, index) =>

                                                                <View key={index} style={{
                                                                    backgroundColor: '#1ab7c0',



                                                                    borderRadius: 10,

                                                                    marginLeft: 16,
                                                                    marginRight: 16, marginBottom: 8,
                                                                    marginTop: 8

                                                                }}>



                                                                    <View style={{ flexDirection: 'row', marginLeft: 16,   }}>
                                                                        <View style={{
                                                                            // width:'20%',
                                                                            // height:70
                                                                        }}>
                                                                            <Image source={MoodList[item.number - 1].emoji}
                                                                                style={{ resizeMode: 'contain', width: 40 }} />
                                                                        </View>

                                                                        <View style={{
                                                                            marginLeft: 16,
                                                                            marginTop: 20,
                                                                         
                                                                            // height:70
                                                                        }}>
                                                                            <Text style={{ color: '#fff', fontSize:screenWidth*0.040 }}>{MoodList[item.number - 1].name}</Text>
                                                                            <Text style={{ color: '#fff', fontSize:screenWidth*0.040, marginTop: 4, }}>{item.dateV2.slice(11,)}</Text>


                                                                        </View>

                                                                    </View>
                                                                    <Text style={{ color: '#fff', fontSize:screenWidth*0.040, marginBottom: 16, marginTop: -8, marginLeft: 16,marginRight:16 }}>{item && item.desc ? item.desc : (nocomment&&nocomment.name?nocomment.name:'No Comment')}</Text>
                                                                   



                                                                </View>

                                                            )
                                                            :
                                                            <View style={{flex:1}}>
                                                            <View style={{alignSelf:'center',marginTop:screenWidth*0.5}}>
                          <ActivityIndicator size={'large'} color={'#1DE9B6'}/>
                            </View>
                            </View>}

                                                    </View>
                                                </ScrollView>
                                            </>
                                            :
                                            (PresentDateNotReverse === moment().format('DD-MM-YYYY')) ?
                                                <Text style={{
                                                    color: '#fff',
                                                    marginBottom: 16,
                                                    marginLeft: 8,
                                                    marginRight: 8,
                                                    textAlign: 'center',
                                                    fontSize:screenWidth*0.035
                                                }}>{youmood&&youmood.name?youmood.name:'You have missed telling us mood on today!'}</Text>
                                                :
                                                <Text style={{
                                                    color: '#fff',
                                                    marginBottom: 16,
                                                    fontSize:screenWidth*0.035,
                                                    textAlign: 'center',
                                                    marginLeft: 8,
                                                    marginRight: 8
                                                }}>{youhave&&youhave.name?youhave.name:'You have missed telling us mood on'} {PresentDateNotReverse}</Text>
                                        }

                                    </View>



                                </View>


                            </View>
                        </Modal>


                        <View>
                            {this.state.show ?

                                <Modal
                                    transparent={true}
                                    visible={this.state.show}
                                >
                                    <View style={{
                                        backgroundColor: '#000000aa',
                                        flex: 1
                                    }}>
                                        <View style={{
                                            alignItems: 'center',
                                            marginTop: 54,
                                            backgroundColor: '#fff',
                                            width: '14%',
                                            top: screenHeight * 0.28,
                                            zIndex: 10,
                                            left: screenWidth * 0.42,
                                            borderRadius: 60,
                                        }}>


                                        </View>

                                        <View style={{
                                            width: screenWidth - 60,
                                            paddingBottom: 16,
                                            backgroundColor: 'white',
                                            borderRadius: 20,
                                            margin: 30,
                                            marginTop: screenHeight * 0.25

                                        }}>



                                            <View style={{

                                                // height: '120px',
                                            }}>
                                                <Text style={{ fontSize:screenWidth*0.040, alignSelf: "center", marginTop: 16, color: '#e53935', }}>{unhappy1&&unhappy1.name?unhappy1.name:'Unhappy'}</Text>
                                                <Text style={{
                                                    color: '#76798B', fontSize:screenWidth*0.040, marginTop: 10, marginLeft: 24, marginRight: 16,
                                                }}>{unhappydata&&unhappydata.name?unhappydata.name:"You are not living the life to your fullest.There is something in your life be it your work, relationships, health, money or meaningfulness is missing. you know about it but feel stuck."}</Text>
                                            </View>

                                            <View style={{

                                                marginTop: 18,
                                                paddingLeft: 17,
                                                paddingRight: 17
                                            }}>
                                                <Text
                                                    onPress={() => this.cardCancel()}
                                                    style={{



                                                        alignSelf: 'flex-end',
                                                        color: '#00AFB9',
                                                        marginRight: 16,
                                                        marginTop: 0,


                                                        fontSize: 14,

                                                    }}>{ok&&ok.name?ok.name:'OK'}</Text>




                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                                : null}
                        </View>
                        <View>
                            {this.state.show1 ?

                                <Modal
                                    transparent={true}
                                    visible={this.state.show1}
                                >
                                    <View style={{
                                        backgroundColor: '#000000aa',
                                        flex: 1
                                    }}>
                                        <View style={{
                                            alignItems: 'center',
                                            marginTop: 54,
                                            backgroundColor: '#fff',
                                            width: '14%',
                                            top: screenHeight * 0.28,
                                            zIndex: 10,
                                            left: screenWidth * 0.42,
                                            borderRadius: 60,
                                        }}>


                                        </View>

                                        <View style={{
                                            width: screenWidth - 60,
                                            paddingBottom: 16,
                                            backgroundColor: 'white',
                                            borderRadius: 20,
                                            margin: 30,
                                            marginTop: screenHeight * 0.25

                                        }}>



                                            <View style={{

                                                // height: '120px',
                                            }}>
                                                <Text style={{ fontSize:screenWidth*0.040, alignSelf: "center", marginTop: 16, color: '#00cd7e', }}>{happier1&&happier1.name?happier1.name:'Happier'}</Text>
                                                <Text style={{
                                                    color: '#76798B', fontSize:screenWidth*0.040, marginTop: 10, marginLeft: 16, marginRight: 16, textAlign: 'auto',
                                                }}>{happierdata&&happierdata.name?happierdata.name:"You feel great most of time. Life is good. You enjoy good relationships, meaning, work, health etc but there is something which stops you from leading your life to fullest. Others wonder about the goodness of your life and for major part it's great but somewhere you know it could still be better."}</Text>
                                            </View>

                                            <View style={{

                                                marginTop: 18,
                                                paddingLeft: 17,
                                                paddingRight: 17
                                            }}>
                                                <Text
                                                    onPress={() => this.cardCancel()}
                                                    style={{



                                                        alignSelf: 'flex-end',
                                                        color: '#00AFB9',
                                                        marginRight: 16,
                                                        marginTop: 0,


                                                        fontSize: 14,
                                                    }}>{ok&&ok.name?ok.name:'OK'}</Text>




                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                                : null}
                        </View>
                        <View>
                            {this.state.show2 ?

                                <Modal
                                    transparent={true}
                                    visible={this.state.show2}
                                >
                                    <View style={{
                                        backgroundColor: '#000000aa',
                                        flex: 1
                                    }}>
                                        <View style={{
                                            alignItems: 'center',
                                            marginTop: 54,
                                            backgroundColor: '#fff',
                                            width: '14%',
                                            top: screenHeight * 0.28,
                                            zIndex: 10,
                                            left: screenWidth * 0.42,
                                            borderRadius: 60,
                                        }}>


                                        </View>

                                        <View style={{
                                            width: screenWidth - 60,
                                            paddingBottom: 16,
                                            backgroundColor: 'white',
                                            borderRadius: 20,
                                            margin: 30,
                                            marginTop: screenHeight * 0.25

                                        }}>



                                            <View style={{

                                                // height: '120px',
                                            }}>
                                                <Text style={{ fontSize:screenWidth*0.040, alignSelf: "center", marginTop: 16, color: '#ffc107', }}>{moderate1&&moderate1.name?moderate1.name:'Moderate'}</Text>
                                                <Text style={{
                                                    color: '#76798B', fontSize:screenWidth*0.040, marginTop: 10, marginLeft: 16, marginRight: 16, textAlign: 'auto',
                                                }}>{moderatedata&&moderatedata.name?moderatedata.name:"Life is not that bad for you at the same time it's not so great also. Sometimes you feel on top of the world but you are also pulled down periodically & feel helpless. Life is a mixed bag as of now."}</Text>
                                            </View>

                                            <View style={{

                                                marginTop: 18,
                                                paddingLeft: 17,
                                                paddingRight: 17
                                            }}>
                                                <Text
                                                    onPress={() => this.cardCancel()}
                                                    style={{


                                                        alignSelf: 'flex-end',
                                                        color: '#00AFB9',
                                                        marginRight: 16,
                                                        marginTop: 0,


                                                        fontSize: 14,

                                                    }}>{ok&&ok.name?ok.name:'OK'}</Text>




                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                                : null}
                        </View>

                        <View>
                            {this.state.show3 ?

                                <Modal
                                    transparent={true}
                                    visible={this.state.show3}
                                >
                                    <View style={{
                                        backgroundColor: '#000000aa',
                                        flex: 1
                                    }}>
                                        <View style={{
                                            alignItems: 'center',
                                            marginTop: 54,
                                            backgroundColor: '#fff',
                                            width: '14%',
                                            top: screenHeight * 0.28,
                                            zIndex: 10,
                                            left: screenWidth * 0.42,
                                            borderRadius: 60,
                                        }}>


                                        </View>

                                        <View style={{
                                            width: screenWidth - 60,
                                            paddingBottom: 16,
                                            backgroundColor: 'white',
                                            borderRadius: 20,
                                            margin: 30,
                                            marginTop: screenHeight * 0.25

                                        }}>



                                            <View style={{

                                                // height: '120px',
                                            }}>
                                                <Text style={{ fontSize:screenWidth*0.040, alignSelf: "center", marginTop: 16, color: '#ff4081', }}>{happiest1&&happiest1.name?happiest1.name:'Happiest'}</Text>
                                                <Text style={{
                                                    color: '#76798B', fontSize:screenWidth*0.040, marginTop: 10, marginLeft: 16, marginRight: 16, textAlign: 'auto',
                                                }}>{happiestdata&&happiestdata.name?happiestdata.name:"You define, how life should be lived. You have everything what makes someone fill thriving. Be it health, wealth, relationships, meaning everything is in order. You have wisdom and you have control over your mind and senses. In true sense this is a life which everyone dreams about"}</Text>
                                            </View>

                                            <View style={{

                                                marginTop: 18,
                                                paddingLeft: 17,
                                                paddingRight: 17
                                            }}>
                                                <Text
                                                    onPress={() => this.cardCancel()}
                                                    style={{


                                                        alignSelf: 'flex-end',
                                                        color: '#00AFB9',
                                                        marginRight: 16,
                                                        marginTop: 0,


                                                        fontSize: 14,

                                                    }}>{ok&&ok.name?ok.name:'OK'}</Text>




                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                                : null}
                        </View>


                        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 24 }}>
                            <TouchableOpacity activeOpacity={1} onPress={() => this.unhappy()}>
                                <View style={{
                                    backgroundColor: '#fff',

                                    width: screenWidth * 0.37,
                                    height: screenHeight * 0.045,
                                    borderRadius: 7,
                                    borderWidth: 1,


                                    marginBottom: 10,
                                    borderColor: '#DDDDDD'
                                }}>
                                    <View>
                                        <Text style={{ alignSelf: 'center', padding: screenHeight * 0.008, marginLeft: 30, color: '#3D405B', fontSize:screenWidth*0.035}}>{unhappy1&&unhappy1.name?unhappy1.name:'Unhappy'}</Text>
                                    </View>

                                    <View style={{
                                        backgroundColor: '#e53935',

                                        width: screenHeight * 0.017,
                                        height: screenHeight * 0.017,
                                        borderRadius: 100,
                                        marginTop: -screenHeight * 0.027,
                                        marginLeft: screenWidth * 0.08





                                    }} />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity activeOpacity={1} onPress={() => this.happier()}>
                                <View style={{
                                    backgroundColor: '#fff',

                                    width: screenWidth * 0.37,
                                    height: screenHeight * 0.045,
                                    borderRadius: 7,
                                    borderWidth: 1,
                                    marginBottom: 10,

                                    borderColor: '#DDDDDD'

                                }}>
                                    <View>
                                        <Text style={{ alignSelf: 'center', padding: screenHeight * 0.008, marginLeft: 26, color: '#3D405B',  fontSize:screenWidth*0.035 }} >{happier1&&happier1.name?happier1.name:'Happier'}</Text>
                                    </View>
                                    <View>
                                        <View style={{
                                            backgroundColor: '#00cd7e',

                                            width: screenHeight * 0.017,
                                            height: screenHeight * 0.017,
                                            borderRadius: 100,
                                            marginTop: -screenHeight * 0.027,
                                            marginLeft: screenWidth * 0.08




                                        }} />

                                    </View>
                                </View>

                            </TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', }}>
                            <TouchableOpacity activeOpacity={1} onPress={() => this.moderate()}>
                                <View style={{
                                    backgroundColor: '#fff',

                                    width: screenWidth * 0.37,
                                    height: screenHeight * 0.045,
                                    borderRadius: 7,
                                    borderWidth: 1,

                                    marginTop: 10,
                                    marginBottom: 10,

                                    borderColor: '#DDDDDD'
                                }}>

                                    <View>
                                        <Text style={{ alignSelf: 'center', padding: screenHeight * 0.008, marginLeft: 34, color: '#3D405B',  fontSize:screenWidth*0.035 }}>{moderate1&&moderate1.name?moderate1.name:'Moderate'}</Text>
                                    </View>

                                    <View>
                                        <View style={{
                                            backgroundColor: '#ffc107',

                                            width: screenHeight * 0.017,
                                            height: screenHeight * 0.017,
                                            borderRadius: 100,
                                            marginTop: -screenHeight * 0.027,
                                            marginLeft: screenWidth * 0.08


                                        }} />

                                    </View>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity activeOpacity={1} onPress={() => this.happ()}>
                                <View style={{
                                    backgroundColor: '#fff',

                                    width: screenWidth * 0.37,
                                    height: screenHeight * 0.045,
                                    borderRadius: 7,
                                    borderWidth: 1,


                                    marginTop: 10,
                                    marginBottom: 10,
                                    borderColor: '#DDDDDD'

                                }}>
                                    <View>
                                        <Text style={{ alignSelf: 'center', padding: screenHeight * 0.008, marginLeft: 30, color: '#3D405B',  fontSize:screenWidth*0.035 }}>{happiest1&&happiest1.name?happiest1.name:'Happiest'}</Text>
                                    </View>
                                    <View>
                                        <View style={{
                                            backgroundColor: '#ff4081',

                                            width: screenHeight * 0.017,
                                            height: screenHeight * 0.017,
                                            borderRadius: 100,
                                            marginTop: -screenHeight * 0.027,
                                            marginLeft: screenWidth * 0.08




                                        }} />

                                    </View>
                                </View>

                            </TouchableOpacity>
                        </View>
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
export default connect(mapStateToProps)(MoodCalender);
