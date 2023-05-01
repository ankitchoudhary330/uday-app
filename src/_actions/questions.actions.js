import { questionsConstants } from '../_constants';
import { questionsService } from '../_services';

import { dashboardActions } from '../_actions';

export const questionsActions = {
    handleSubmitPre,
    saveAnswerstest,
    getQuestionByDailyTaskId,
    saveAnswers,
    getCampaignByEmployeeID,
    getCampaignByEmployee,
    getCampaignByEmployeeIDParameter,
    handleSubmitPreChange,saveAnswersStudentDailyTask
};

function getCampaignByEmployee(props) {
    return dispatch => {
        dispatch(request());
        questionsService.getCampaignByEmployeeID()
            .then(
                questions => {

                    dispatch(success(questions));
                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.GET_CAMPAIGN_GETALL_REQUEST } }
    function success(questions) { return { type: questionsConstants.GET_CAMPAIGN_GETALL_SUCCESS, questions } }
    function failure(error) { return { type: questionsConstants.GET_CAMPAIGN_GETALL_FAILURE, error } }
}



function handleSubmitPreChange(currQues, answersList, questionsList, value, ansIndex) {
    let questionObj = {};
    if (currQues.templateId === 2) {

        let currIndex = answersList.findIndex(element => element.questionId === currQues.id);
        if (answersList[currIndex]['answer'] === "") {
            answersList[currIndex]['questionOptionId'] = value.id;
            answersList[currIndex]['answer'] = value.name;
        }
        else {
            answersList[currIndex]['questionOptionId'] = "";
            answersList[currIndex]['answer'] = "";
        }

        questionObj = {
            questionsList: questionsList,
            answersList: answersList
        }
    }
    else {
        let currIndex = answersList.findIndex(element => element.questionId === currQues.id);

        answersList[currIndex]['questionOptionId'] = value.id;
        answersList[currIndex]['answer'] = value.name;

        questionObj = {
            questionsList: questionsList,
            answersList: answersList
        }
    }

    return dispatch => {
        dispatch(success(questionObj));

    };
    function success(questions) { return { type: questionsConstants.QUESTIONS_GETALL_SUCCESS, questions } }

}


function getCampaignByEmployeeID(props) {
    return dispatch => {
        dispatch(request());
        questionsService.getCampaignByEmployeeID()
            .then(
                questions => {
                    dispatch(success(questions));
                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.GET_CAMPAIGN_GETALL_REQUEST } }
    function success(questions) { return { type: questionsConstants.GET_CAMPAIGN_GETALL_SUCCESS, questions } }
    function failure(error) { return { type: questionsConstants.GET_CAMPAIGN_GETALL_FAILURE, error } }
}


function getQuestionByDailyTaskId(data) {
    return dispatch => {
        dispatch(request());
        questionsService.getQuestionByDailyTaskId(data)
            .then(
                questions => {
                    dispatch(success(questions));
                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.GET_QUESTION_GETALL_REQUEST } }
    function success(questions) { return { type: questionsConstants.GET_QUESTION_GETALL_SUCCESS, questions } }
    function failure(error) { return { type: questionsConstants.GET_QUESTION_GETALL_FAILURE, error } }
}

function getCampaignByEmployeeIDParameter(data) {
    return dispatch => {
        dispatch(request());
        questionsService.getCampaignByEmployeeIDParameter(data)
            .then(
                questions => {
                    dispatch(success(questions));
                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.GET_CAMPAIGN_GETALL_BUCKET_REQUEST } }
    function success(questions) { return { type: questionsConstants.GET_CAMPAIGN_GETALL_BUCKET_SUCCESS, questions } }
    function failure(error) { return { type: questionsConstants.GET_CAMPAIGN_GETALL_BUCKET_FAILURE, error } }
}





function saveAnswers(answersList, data, campaignData, props, profileData, surveyNumber, dimensionId) {


    let ansData = {

        surveyId: campaignData.surveyId.id,
        campaignId: campaignData.campaignId,
        answers: []
    }

    answersList.forEach((surveyData) => {
        ansData.answers.push({
            questionId: surveyData.questionId,
            questionOptionId: surveyData.questionOptionId,
            answer: surveyData.answer
        })
    })


    return dispatch => {
        dispatch(request());
        dispatch(success2({ questionsList: null }));
        questionsService.saveAnswerone(ansData)

            .then(
                answers => {
                    dispatch(success(answers));
                    if (profileData && profileData.currentStage === 0) {
                        props.navigation.navigate('CongratulationFirstSurvey');
                    }
                    else {
                        if (surveyNumber === 1) {
                            props.navigation.navigate('CongratulationFirstSurvey');
                        }
                        else if (surveyNumber === 2) {
                            props.navigation.navigate('CongratulationFirstSurvey');
                            // props.navigation.navigate('CongratulationSecondSurvey',{dimensionId:dimensionId});
                        }
                        else {
                            props.navigation.navigate('CongratulationFirstSurvey');
                        }
                    }
                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.ANSWERS_SUBMIT_REQUEST } }
    function success(answers) { return { type: questionsConstants.ANSWERS_SUBMIT_SUCCESS, answers } }
    function failure(error) { return { type: questionsConstants.ANSWERS_SUBMIT_FAILURE, error } }

    function success2(questions) { return { type: questionsConstants.QUESTIONS_GETALL_SUCCESS, questions } }

}


function saveAnswersStudentDailyTask(answersList, props, profileData,questionsList,datas) {


    let ansData = {

        surveyIdas:'',
      
        answers: ''
    }

    answersList.forEach((surveyData) => {
        ansData.answers=({
            questionId: surveyData.questionId,
            answerId: surveyData.questionOptionId,
            // surveyId:surveyData.surveyId
        })
    })
    questionsList.forEach((surveyData) => {
            ansData.surveyIdas=({
                surveyId:surveyData.surveyId
            })
    })


let data={questionId:ansData&&ansData.answers&&ansData.answers.questionId,answerId:ansData&&ansData.answers&&ansData.answers.answerId,surveyId:ansData&&ansData.surveyIdas&&ansData.surveyIdas.surveyId}

    return dispatch => {
        dispatch(request());
        dispatch(success2({ questionsList: null }));
        questionsService.saveAnswersStudentDailyTask(data)

            .then(
                answers => {
                    dispatch(success(answers));
                    
                    dispatch(dashboardActions.getTodayRewardDefination(datas));
                    dispatch(dashboardActions.getStudentDailyTask());
                    props.navigation.navigate('Home');

                                 },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.ANSWERS_SUBMIT_Q_REQUEST } }
    function success(answers) { return { type: questionsConstants.ANSWERS_SUBMIT_Q_SUCCESS, answers } }
    function failure(error) { return { type: questionsConstants.ANSWERS_SUBMIT_Q_FAILURE, error } }

    function success2(questions) { return { type: questionsConstants.QUESTIONS_GETALL_SUCCESS, questions } }

}


function handleSubmitPre(currQues, answersList, questionsList, value, ansIndex) {
    let questionObj = {};
    if (currQues.templateId === 2) {

        let currIndex = answersList.findIndex(element => element.questionId === currQues.id);
        if (answersList[currIndex]['answer'] === "") {
            answersList[currIndex]['questionOptionId'] = value.id;
            answersList[currIndex]['answer'] = value.name;
        }
        else {
            answersList[currIndex]['questionOptionId'] = "";
            answersList[currIndex]['answer'] = "";
        }

        questionObj = {
            questionsList: questionsList,
            answersList: answersList
        }
    }
    else {
        let currIndex = answersList.findIndex(element => element.questionId === currQues.id);

        answersList[currIndex]['questionOptionId'] = value.id;
        answersList[currIndex]['answer'] = value.name;

        questionObj = {
            questionsList: questionsList,
            answersList: answersList
        }
    }

    return dispatch => {
        dispatch(success(questionObj));

    };
    function success(questions) { return { type: questionsConstants.QUESTIONS_GETALL_SUCCESS, questions } }

}

function saveAnswerstest(data, answersList, campaignData, props, profileData, surveyNumber, dimensionId,) {

    let ansData = {
        surveyId: data.surveyId,
        answers: []
    }

  
    answersList.forEach((surveyData)=>{
        ansData.answers.push({
            questionId:surveyData.questionId,
            questionOptionId:surveyData.questionOptionId,
            answer:surveyData.answer
        })
    })


    return dispatch => {
        dispatch(request({}));
        dispatch(success2({ questionsList: null }));


        questionsService.saveAnswers(ansData)

            .then(
                answers => {
                    dispatch(success(answers));

                    let data1 = answers && answers.data

                    props.navigation.navigate('CongratulationsSurvey', { data1 })



                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: questionsConstants.ANSWERS_SUBMIT_REQUEST } }
    function success(answers) { return { type: questionsConstants.ANSWERS_SUBMIT_SUCCESS, answers } }
    function failure(error) { return { type: questionsConstants.ANSWERS_SUBMIT_FAILURE, error } }

    function success2(questions) { return { type: questionsConstants.QUESTIONS_GETALL_SUCCESS, questions } }

}


