import { authHeader } from '../_helpers';
import { CONST } from '../_config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const dashboardService = {
    getClientProfile,
    getUdayTranslationList,
    getHomePageUday,
    getLanguageList2,

    getUdayTranslation,
    getReels,
    getLanguageList,
    getAllResource,
    getEmployeeHappynessByMonths,
    getMusic,
    getMoodDetails,
    getAllInsStory,
    getWorkerAnnouncement,
    getWorkerVoiceContact,
    getDailiyMoodAnalysis,
    getWorkerGallery,
    makeDailyHappiness,
    getWorkerTickets,
    getWorkerTraining,
    setWorkerLanguage,
    saveHelpdeskTicket,
    getWorkerContacts,
    saveWorkerVoice,
    getWorkerPosh,
    getWorkerSurveyListTestwithScore,
    getmyvoice,
    uploadFile,
    uploadProfile
};



async function uploadFile(filedata) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    var data = new FormData();
    data.append('image', filedata);

    const options = {
        url: CONST.BACKEND_URL + `/uploadFileWorker`,
        method: 'POST',
        headers: {
            // 'Content-Type': 'application/json',
            'Content-Type': 'multipart/form-data',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: data
    };
    return axios(options)
        .then(data => {
            // console.log("uploadProfile ", data.data.data);
            let userObj = {
                uploadFile: data.data.data
            };
            return userObj;
        });
}

async function uploadProfile(filedata) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    var data = new FormData();
    data.append('image', filedata);

    const options = {
        url: CONST.BACKEND_URL + `/uploadProfileWorker`,
        method: 'POST',
        headers: {
            // 'Content-Type': 'application/json',
            'Content-Type': 'multipart/form-data',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: data
    };
    return axios(options)
        .then(data => {
            // console.log("uploadProfile ", data.data.data);
            let userObj = {
                uploadProfile: data.data.data
            };
            return userObj;
        });
}


async function getClientProfile() {


    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerClientProfile`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null

        }
    };
    return axios(options)
        .then(data => {

            let bucketObj = {
                clientProfile: data.data.data
            }

            // console.log("asasa",data.data.data);
            return bucketObj;
        });
}

async function getWorkerVoiceContact() {


    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerVoiceContact`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null

        }
    };
    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerVoiceContact: data.data.data
            }

            // console.log("asasa",data.data.data);
            return bucketObj;
        });
}

async function getWorkerAnnouncement(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerAnnouncement`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerAnnouncement: data.data.data
            };

            return bucketObj;
        });
}
async function getMoodDetails(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getMoodDetails`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {
            //  console.log( data.data.data);
            let bucketObj = {
                getMoodDetailsData: data.data.data
            };

            return bucketObj;
        });
}
async function getDailiyMoodAnalysis(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getDailiyMoodAnalysis`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getDailyMoodAnalysisData: data.data.data
            };

            return bucketObj;
        });
}
async function getEmployeeHappynessByMonths(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getEmployeeHappynessByMonths`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getEmployeeHappinessData: data.data.data
            };

            return bucketObj;
        });
}
async function getAllResource() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getQuotes`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        // data:JSON.stringify(data)

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getAllResource: data.data.data
            };

            return bucketObj;
        });
}
async function getLanguageList() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerLanguageListClient`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        }
     

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getLanguageList: data.data.data
            };

            return bucketObj;
        });
}
async function getLanguageList2(data) {
    // let setToken1 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1ZjY4YWEyNjc2MmYzMzM3N2JiNDFjMWMiLCJjaHVuayI6MSwiaXNBZG1pbiI6dHJ1ZSwicm9sZSI6IlNfQURNSU4iLCJ1c2VyTmFtZSI6ImFkbWluIiwiaWF0IjoxNjc3MDU3ODY0LCJleHAiOjE2OTAwMTc4NjR9.RIBtczwyaZPlusrnErFjOiksPLXaxLWD10Zqzqjytww"
   
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getLanguageList`,
        method: 'POST',
        // headers: {
        //     'Content-Type': 'application/json',
        //     // "Authorization":  "Bearer " + setToken1
        // },
        // data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {
            // console.log(data.data.data,'data.data.data');
            let bucketObj = {
                getLanguageList2: data.data.data
            };

            return bucketObj;
        });
}

async function getUdayTranslationList(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;
    let setToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1ZjY4YWEyNjc2MmYzMzM3N2JiNDFjMWMiLCJjaHVuayI6MSwiaXNBZG1pbiI6dHJ1ZSwicm9sZSI6IlNfQURNSU4iLCJ1c2VyTmFtZSI6ImFkbWluIiwiaWF0IjoxNjc3MDU3ODY0LCJleHAiOjE2OTAwMTc4NjR9.RIBtczwyaZPlusrnErFjOiksPLXaxLWD10Zqzqjytww"
    const options = {
        url: CONST.BACKEND_URL + `/getUdayTranslationList`,
        method: 'POST',
        // headers: {
        //     'Content-Type': 'application/json',
        //     // "Authorization": "Bearer " + setToken
        // }
        // data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {
           
            let bucketObj = {
                getUdayTranslationList: data.data.data
            };

            return bucketObj;
        });
}
async function getHomePageUday() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getHomePageUday`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getHomePageUday: data.data.data
            };

            return bucketObj;
        });
}
async function getUdayTranslation() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getUdayTranslation`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getUdayTranslation: data.data.data
            };

            return bucketObj;
        });
}
async function getMusic() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getMusic`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getMusic: data.data.data
            };

            return bucketObj;
        });
}


async function getReels() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getReels`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getReels: data.data.data
            };

            return bucketObj;
        });
}
async function getAllInsStory() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getAllInsStory`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                AllInsStory: data.data.data
            };

            return bucketObj;
        });
}
async function getmyvoice(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getmyvoice`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getmyvoice: data.data.data
            };

            return bucketObj;
        });
}

async function getWorkerPosh(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerPosh`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        }


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerPosh: data.data.data
            };

            return bucketObj;
        });
}
async function getWorkerGallery() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerGallery`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        }


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerGallery: data.data.data
            };

            return bucketObj;
        });
}

async function getWorkerTraining() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerTraining`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        }


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerTraining: data.data.data
            };

            return bucketObj;
        });
}
async function getWorkerSurveyListTestwithScore() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerSurvey`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        }


    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerSurveyListTestwithScore: data.data.data
            };

            return bucketObj;
        });
}
async function saveHelpdeskTicket(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/saveHelpdeskTicket`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                saveHelpdeskTicket: data.data.data
            };

            return bucketObj;
        });
}
async function saveWorkerVoice(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/saveWorkerVoice`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                saveWorkerVoice: data.data.data
            };

            return bucketObj;
        });
}

async function getWorkerTickets() {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerTickets`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },

    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerTickets: data.data.data
            };

            return bucketObj;
        });
}

async function makeDailyHappiness(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/makeDailyHappiness`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)
    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                makeDailyHappiness: data.data.data
            };

            return bucketObj;
        });
}
async function setWorkerLanguage(data1) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/setWorkerLanguage`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },

        data: JSON.stringify(data1)
    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                setWorkerLanguage: data.data.data
            };

            return bucketObj;
        });
}

async function getWorkerContacts(data) {

    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getWorkerContacts`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',

            "Authorization": getData ? "Bearer " + getData.token : null
        },

        data: JSON.stringify(data)
    };

    return axios(options)
        .then(data => {

            let bucketObj = {
                getWorkerContacts: data.data.data
            };

            return bucketObj;
        });
}
