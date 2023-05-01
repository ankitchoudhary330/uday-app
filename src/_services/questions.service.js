
import { authHeader } from '../_helpers';
import { CONST } from '../_config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const questionsService = {
    logout,
    getCampaignByEmployeeID,
    getCampaignByEmployeeIDParameter,
    saveAnswers,
    saveAnswerone,
    getQuestionByDailyTaskId,
    saveAnswersStudentDailyTask
    
};
function logout() {
    // localStorage.removeItem('adminquestions');
    // window.location.href = "#/login";
    //window.location.reload();

}



async function getCampaignByEmployeeID(data,employeeId) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getQuestionListBySurveyID`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data:JSON.stringify(data)
      };
    return axios(options)
    .then(data => {
                    var QuesAns=[];
                    data.data.data.questionList.map((quesData,quesDataIndex)=>{
                        if(quesData.templateId===2){
                            QuesAns.push({
                                questionId:quesData.id,
                                answer:"",
                                questionOptionId:""
                            });
                            return QuesAns;
                        }
                        else{
                            return QuesAns.push({
                                questionId:quesData.id,
                                answer:"",
                                questionOptionId:""
                            })
                    }
                        
                    })
                    let questionObj = {
                        questionsList: data.data.data.questionList,
                        answersList:QuesAns,
                        campaignData:data.data.data.campaignData
                    }
                    // console.log("questionObj  ", questionObj);
        
                    return questionObj;
                });
}

async function getQuestionByDailyTaskId(data,employeeId) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getQuestionByDailyTaskId`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data:JSON.stringify(data)
      };
    return axios(options)
    .then(data => {
                    var QuesAns=[];
                    data.data.data.questionList.map((quesData,quesDataIndex)=>{
                        if(quesData.templateId===2){
                            QuesAns.push({
                                questionId:quesData.id,
                                answer:"",
                                questionOptionId:""
                            });
                            return QuesAns;
                        }
                        else{
                            return QuesAns.push({
                                questionId:quesData.id,
                                answer:"",
                                questionOptionId:""
                            })
                    }
                        
                    })
                    let questionObj = {
                        questionsList: data.data.data.questionList,
                        answersList:QuesAns,
                        campaignData:data.data.data.campaignData
                    }
                    // console.log("questionObj  ", questionObj);
        
                    return questionObj;
                });
}






async function getCampaignByEmployeeIDParameter(data,employeeId) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/getCampaignByEmployeeIDParameter`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data:JSON.stringify(data)
      };
    return axios(options)
        .then(data => {
            var QuesAns=[];
            data.data.data.questionList.map((quesData,quesDataIndex)=>{
                if(quesData.templateId===2){
                    QuesAns.push({
                        questionId:quesData.id,
                        answer:"",
                        questionOptionId:""
                    });
                    return QuesAns;
                }
                else{
                    return QuesAns.push({
                        questionId:quesData.id,
                        answer:"",
                        questionOptionId:""
                    })
            }
                
            })
            let questionObj = {
                questionsList: data.data.data.questionList,
                answersList:QuesAns,
                campaignData:data.data.data.campaignData
            }
            // console.log("questionObj  ", questionObj);

            return questionObj;
        });
}



// async function saveAnswers(data) {

//     // console.log(data)

//     let getData = await AsyncStorage.getItem("UserData");
//     getData = getData ? JSON.parse(getData) : null;
//     let header = new Headers({
//         'Content-Type': 'application/json',
//         "Authorization": getData ? "Bearer " + getData.token : null
//     });
//     const requestOptions = {
//         method: "POST",
//         headers: header,
//         body: JSON.stringify(data)
//     }
//     return fetch(CONST.BACKEND_URL + `/saveAnswersV2`, requestOptions)
//         .then(handleResponse)
//         .then(data => {
//             return data.data;
//         });
// }

async function saveAnswerone(data) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/saveAnswersV2`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)
    };
    return axios(options)
        .then(data => {
            return data.data.data;
        });
}


async function saveAnswersStudentDailyTask(data) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/saveAnswersStudentDailyTask`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data: JSON.stringify(data)
    };
    return axios(options)
        .then(data => {
            return data.data.data;
        });
}


async function saveAnswers(data)

 {
    
   
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;

    const options = {
        url: CONST.BACKEND_URL + `/saveAnswersV4`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        
        data:JSON.stringify(data)
       
      };
    
  
    return axios(options)
    
        .then(data => {
          
            return data.data.data;
        });
}




function handleResponse(response) {
    return response.text().then(text => {
        const data = text && JSON.parse(text);
        if (!response.ok) {
            if (response.status === 401) {
                logout();
            }
            const error = (data && data.message) || response.statusText;
            return Promise.reject(error);
        }
        if (data.error) {
            if (data.code === 3) {
                logout();
            }
            const error = (data && data.message) || response.statusText;
            return Promise.reject(error);
        }
        return data;
    });
}