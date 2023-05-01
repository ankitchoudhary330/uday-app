import { dashboardConstants } from '../_constants';
import { dashboardService } from '../_services';
// import { alertActions } from '.';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const dashboardActions = {
    getClientProfile,
    getUdayTranslationList,
    getAllInsStory,
    getUdayTranslation,
    getLanguageList,
    getReels,
    getAllResource,
    getMoodDetails,
    getDailiyMoodAnalysis,
    getEmployeeHappynessByMonths,
    getMusic,
    getHomePageUday,
    getWorkerAnnouncement,
    getWorkerVoiceContact,
    uploadFile,
    makeDailyHappiness,
    getWorkerTickets,
    getWorkerSurveyListTestwithScore,
    setWorkerLanguage,
    uploadProfile,
    saveHelpdeskTicket,
    getWorkerContacts,
    getWorkerTraining ,
    getWorkerGallery,
    getWorkerPosh,
    saveWorkerVoice,
    getmyvoice 
,getLanguageList2
};


function getWorkerAnnouncement(data) {
//   console.log("fffff",data)
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerAnnouncement(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_ANNOUNCEMENT_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_ANNOUNCEMENT_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_ANNOUNCEMENT_FAILURE, error } }
}


function getLanguageList2(data) {
//   console.log("fffff",data)
   
    return dispatch => {
        dispatch(request());
        dashboardService.getLanguageList2(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER2_ANNOUNCEMENT_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER2_ANNOUNCEMENT_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER2_ANNOUNCEMENT_FAILURE, error } }
}

function getReels() {
    //   console.log("fffff",data)
       
        return dispatch => {
            dispatch(request());
            dashboardService.getReels()
                .then(
                    
                    dashboard => {
                        dispatch(success(dashboard));
                    },
                    error => {
                        dispatch(failure(error));
                      
                    }
                );
        };
    
        function request() { return { type: dashboardConstants.REELS_ANNOUNCEMENT_REQUEST } }
        function success(dashboard) { return { type: dashboardConstants.REELS_ANNOUNCEMENT_SUCCESS, dashboard } }
        function failure(error) { return { type: dashboardConstants.REELS_ANNOUNCEMENT_FAILURE, error } }
    }
    
function getHomePageUday(data) {
    //   console.log("fffff",data)
       
        return dispatch => {
            dispatch(request());
            dashboardService.getHomePageUday(data)
                .then(
                    
                    dashboard => {
                        dispatch(success(dashboard));
                    },
                    error => {
                        dispatch(failure(error));
                      
                    }
                );
        };
    
        function request() { return { type: dashboardConstants.WORKER_HOMEDAILY_REQUEST } }
        function success(dashboard) { return { type: dashboardConstants.WORKER_HOMEDAILY_SUCCESS, dashboard } }
        function failure(error) { return { type: dashboardConstants.WORKER_HOMEDAILY_FAILURE, error } }
    }
function getMoodDetails(data) {
    //   console.log("fffff",data)
       
        return dispatch => {
            dispatch(request());
            dashboardService.getMoodDetails(data)
                .then(
                    
                    dashboard => {
                        dispatch(success(dashboard));
                    },
                    error => {
                        dispatch(failure(error));
                      
                    }
                );
        };
    
        function request() { return { type: dashboardConstants.WORKER_MOODANNOUNCEMENT_REQUEST } }
        function success(dashboard) { return { type: dashboardConstants.WORKER_MOODANNOUNCEMENT_SUCCESS, dashboard } }
        function failure(error) { return { type: dashboardConstants.WORKER_MOODANNOUNCEMENT_FAILURE, error } }
    }
    function getEmployeeHappynessByMonths(data) {
        //   console.log("fffff",data)
           
            return dispatch => {
                dispatch(request());
                dashboardService.getEmployeeHappynessByMonths(data)
                    .then(
                        
                        dashboard => {
                            dispatch(success(dashboard));
                        },
                        error => {
                            dispatch(failure(error));
                          
                        }
                    );
            };
        
            function request() { return { type: dashboardConstants.WORKER_EMPMOODANNOUNCEMENT_REQUEST } }
            function success(dashboard) { return { type: dashboardConstants.WORKER_EMPMOODANNOUNCEMENT_SUCCESS, dashboard } }
            function failure(error) { return { type: dashboardConstants.WORKER_EMPMOODANNOUNCEMENT_FAILURE, error } }
        }

        function getDailiyMoodAnalysis(data) {
            //   console.log("fffff",data)
               
                return dispatch => {
                    dispatch(request());
                    dashboardService.getDailiyMoodAnalysis(data)
                        .then(
                            
                            dashboard => {
                                dispatch(success(dashboard));
                            },
                            error => {
                                dispatch(failure(error));
                              
                            }
                        );
                };
            
                function request() { return { type: dashboardConstants.WORKER_DAILIIYID_REQUEST } }
                function success(dashboard) { return { type: dashboardConstants.WORKER_DAILIIYID_SUCCESS, dashboard } }
                function failure(error) { return { type: dashboardConstants.WORKER_DAILIIYID_FAILURE, error } }
            }

function getWorkerVoiceContact() {
    //   console.log("fffff",data)
       
        return dispatch => {
            dispatch(request());
            dashboardService.getWorkerVoiceContact()
                .then(
                    
                    dashboard => {
                        dispatch(success(dashboard));
                    },
                    error => {
                        dispatch(failure(error));
                      
                    }
                );
        };
    
        function request() { return { type: dashboardConstants.WORKER_VOICE_ANNOUNCEMENT_REQUEST } }
        function success(dashboard) { return { type: dashboardConstants.WORKER_VOICE_ANNOUNCEMENT_SUCCESS, dashboard } }
        function failure(error) { return { type: dashboardConstants.WORKER_VOICE_ANNOUNCEMENT_FAILURE, error } }
    }
    
    function uploadFile(data) {
     
            return dispatch => {
                dispatch(request());
                dashboardService.uploadFile(data)
                    .then(
                        
                        dashboard => {
                            dispatch(success(dashboard));
                        },
                        error => {
                            dispatch(failure(error));
                          
                        }
                    );
            };
        
            function request() { return { type: dashboardConstants.WORKER_UPLOADFILE_REQUEST } }
            function success(dashboard) { return { type: dashboardConstants.WORKER_UPLOADFILE_SUCCESS, dashboard } }
            function failure(error) { return { type: dashboardConstants.WORKER_UPLOADFILE_FAILURE, error } }
        }

function uploadProfile(data,props) {
    
        return dispatch => {
            dispatch(request());
            dashboardService.uploadProfile(data)
                .then(
                    
                    dashboard => {
                        dispatch(success(dashboard));
                        props.dispatch(dashboardActions.getClientProfile());
                    },
                    error => {
                        dispatch(failure(error));
                      
                    }
                );
        };
    
        function request() { return { type: dashboardConstants.WORKER_UPLOADFILEPROFILE_REQUEST } }
        function success(dashboard) { return { type: dashboardConstants.WORKER_UPLOADFILEPROFILE_SUCCESS, dashboard } }
        function failure(error) { return { type: dashboardConstants.WORKER_UPLOADFILEPROFILE_FAILURE, error } }
    }

function getmyvoice() {
  
   
    return dispatch => {
        dispatch(request());
        dashboardService.getmyvoice()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_MYVOICE_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_MYVOICE_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_MYVOICE_FAILURE, error } }
}
function getWorkerGallery(data) {
  
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerGallery(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_PHOTOGALLERY_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_PHOTOGALLERY_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_PHOTOGALLERY_FAILURE, error } }
}

function getWorkerPosh() {
  
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerPosh()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_POSH_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_POSH_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_POSH_FAILURE, error } }
}

function getWorkerTickets() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerTickets()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_TICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_TICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_TICKETS_FAILURE, error } }
}
function getMusic() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getMusic()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_MUSICTICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_MUSICTICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_MUSICTICKETS_FAILURE, error } }
}
function getAllInsStory() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getAllInsStory()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_STORIESICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_STORIESICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_STORIESICKETS_FAILURE, error } }
}
function makeDailyHappiness(data) {
   
    return dispatch => {
        dispatch(request());
        dashboardService.makeDailyHappiness(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_MOODTICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_MOODTICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_MOODTICKETS_FAILURE, error } }
}
function getAllResource(data) {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getAllResource(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_MAKEMOODTICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_MAKEMOODTICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_MAKEMOODTICKETS_FAILURE, error } }
}
function getLanguageList() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getLanguageList()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_LANGMAKEMOODTICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_LANGMAKEMOODTICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_LANGMAKEMOODTICKETS_FAILURE, error } }
}

function getUdayTranslation() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getUdayTranslation()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_UDAYLANGMAKEMOODTICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_UDAYLANGMAKEMOODTICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_UDAYLANGMAKEMOODTICKETS_FAILURE, error } }
}
function getWorkerContacts() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerContacts()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_CONTACTS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_CONTACTS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_CONTACTS_FAILURE, error } }
}


function getWorkerTraining() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerTraining()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_TRAININGWITH_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_TRAININGWITH_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_TRAININGWITH_FAILURE, error } }
}
function getWorkerSurveyListTestwithScore() {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getWorkerSurveyListTestwithScore()
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.WORKER_SURVEY_TICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.WORKER_SURVEY_TICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.WORKER_SURVEY_TICKETS_FAILURE, error } }
}


function saveHelpdeskTicket(data,props,navigation) {

    return dispatch => {
        dispatch(request());
        dashboardService.saveHelpdeskTicket(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard,props));
             
                    props.dispatch(dashboardActions.getWorkerTickets());
                
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.SAVEWORKER_TICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.SAVEWORKER_TICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.SAVEWORKER_TICKETS_FAILURE, error } }
}

function saveWorkerVoice(data,props,navigation) {

    return dispatch => {
        dispatch(request());
        dashboardService.saveWorkerVoice(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard,props));
                    props.dispatch(dashboardActions.getmyvoice());
                 navigation.navigate("Myvoicesucces")
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.SAVEWORKER_VOICETICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.SAVEWORKER_VOICETICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.SAVEWORKER_VOICETICKETS_FAILURE, error } }
}

function setWorkerLanguage(data1,props) {
   
    return dispatch => {
        dispatch(request());
        dashboardService.setWorkerLanguage(data1)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                    props.dispatch(dashboardActions.getClientProfile());
                    props.dispatch(dashboardActions.getHomePageUday());
                    props.dispatch(dashboardActions.getUdayTranslation());
                    // props.dispatch(dashboardActions.getReels());
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.SETWORKER_TICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.SETWORKER_TICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.SETWORKER_TICKETS_FAILURE, error } }
}

function getUdayTranslationList(data) {
   
    return dispatch => {
        dispatch(request());
        dashboardService.getUdayTranslationList(data)
            .then(
                
                dashboard => {
                    dispatch(success(dashboard));
                    
                },
                error => {
                    dispatch(failure(error));
                  
                }
            );
    };

    function request() { return { type: dashboardConstants.SETWORKER_UDAYTICKETS_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.SETWORKER_UDAYTICKETS_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.SETWORKER_UDAYTICKETS_FAILURE, error } }
}


function getClientProfile(data) {
    // let clearobj = {
    //     getClientProfile: []
    // }
    // return dispatch => {
    //     dispatch(request());
    return dispatch => {
        // dispatch(success(clearobj));
        dispatch(request());
        dashboardService.getClientProfile()
            .then(
             
                dashboard => {
                   let langdata=dashboard && dashboard.clientProfile&& dashboard.clientProfile.profile&&dashboard.clientProfile.profile.languageApp?dashboard.clientProfile.profile.languageApp:"ENGLISH"
                    data&&data.changeLanguage(langdata)
                    // let getData = await AsyncStorage.getItem('langvalue');
                //    console.log('successhvg===>',dashboard);
                    dispatch(success(dashboard));
                 
                },
            
                error => {
                    dispatch(failure(error));
                }
            );
    };
    function request() { return { type: dashboardConstants.CLIENT_PROFILE_REQUEST } }
    function success(dashboard) { return { type: dashboardConstants.CLIENT_PROFILE_SUCCESS, dashboard } }
    function failure(error) { return { type: dashboardConstants.CLIENT_PROFILE_FAILURE, error } }
}


