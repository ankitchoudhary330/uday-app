import {
  dashboardConstants
} from '../_constants';

export function dashboard(state = {}, action) {

  switch (action.type) {

    case dashboardConstants.CLIENT_PROFILE_REQUEST:
      return {
        ...state,
        // loading: true
      };
    case dashboardConstants.CLIENT_PROFILE_SUCCESS:
      return {
        ...state,

        clientProfile: action.dashboard.clientProfile,

        loading: false

      };
    case dashboardConstants.CLIENT_PROFILE_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false
      };
      
      case dashboardConstants.WORKER_ANNOUNCEMENT_REQUEST:
        return {
          ...state,
          loadingannounce: true
        };
      case dashboardConstants.WORKER_ANNOUNCEMENT_SUCCESS:
        return {
          ...state,
  
          getWorkerAnnouncement: action.dashboard.getWorkerAnnouncement,
  
          loadingannounce: false
  
        };
      case dashboardConstants.WORKER_ANNOUNCEMENT_FAILURE:
        return {
          ...state,
          error: action.error,
          loadingannounce: false
        };
  
        case dashboardConstants.REELS_ANNOUNCEMENT_REQUEST:
          return {
            ...state,
         reelsload:true
          };
        case dashboardConstants.REELS_ANNOUNCEMENT_SUCCESS:
          return {
            ...state,
    
            getReels: action.dashboard.getReels.list,
    
            reelsload:false
    
          };
        case dashboardConstants.REELS_ANNOUNCEMENT_FAILURE:
          return {
            ...state,
            error: action.error,
            reelsload:false
          };


          


        case dashboardConstants.WORKER_MAKEMOODTICKETS_REQUEST:
          return {
            ...state,
            loadingquotes:true
          };
        case dashboardConstants.WORKER_MAKEMOODTICKETS_SUCCESS:
          return {
            ...state,
    
            getAllResource: action.dashboard.getAllResource.list,
    
            loadingquotes:false
    
          };
        case dashboardConstants.WORKER_MAKEMOODTICKETS_FAILURE:
          return {
            ...state,
            error: action.error,
            loadingquotes:false
          };
    


          case dashboardConstants.WORKER_UDAYLANGMAKEMOODTICKETS_REQUEST:
            return {
              ...state,
              langload:true
          
            };
          case dashboardConstants.WORKER_UDAYLANGMAKEMOODTICKETS_SUCCESS:
            return {
              ...state,
           
              getUdayTranslation: action.dashboard.getUdayTranslation.list,
              langload:false
           
      
            };
          case dashboardConstants.WORKER_UDAYLANGMAKEMOODTICKETS_FAILURE:
            return {
              ...state,
              error: action.error,
              langload:false
            };
      


            case dashboardConstants.WORKER2_ANNOUNCEMENT_REQUEST:
              return {
                ...state,
          
              };
            case dashboardConstants.WORKER2_ANNOUNCEMENT_SUCCESS:
              return {
                ...state,
             
                getLanguageList2: action.dashboard.getLanguageList2.list,
              
             
        
              };
            case dashboardConstants.WORKER2_ANNOUNCEMENT_FAILURE:
              return {
                ...state,
                error: action.error,
            
              };
        
  
  
            case dashboardConstants.SETWORKER_UDAYTICKETS_REQUEST:
              return {
                ...state,
             splashdata:true
              };
            case dashboardConstants.SETWORKER_UDAYTICKETS_SUCCESS:
              return {
                ...state,
             
                getUdayTranslationList: action.dashboard.getUdayTranslationList.list,
                splashdata:false
             
        
              };
            case dashboardConstants.SETWORKER_UDAYTICKETS_FAILURE:
              return {
                ...state,
                error: action.error,
                splashdata:false
              };
        
  


        case dashboardConstants.WORKER_HOMEDAILY_REQUEST:
          return {
            ...state,
       
          };
        case dashboardConstants.WORKER_HOMEDAILY_SUCCESS:
          return {
            ...state,
    
            getHomePageUday: action.dashboard.getHomePageUday,
    
    
    
          };
        case dashboardConstants.WORKER_HOMEDAILY_FAILURE:
          return {
            ...state,
            error: action.error,
    
          };
    

        case dashboardConstants.WORKER_DAILIIYID_REQUEST:
          return {
            ...state,
         
          };
        case dashboardConstants.WORKER_DAILIIYID_SUCCESS:
          return {
            ...state,
    
            getDailyMoodAnalysisData: action.dashboard.getDailyMoodAnalysisData,
    
        
    
          };
        case dashboardConstants.WORKER_DAILIIYID_FAILURE:
          return {
            ...state,
            error: action.error,
        
          };
    
  
        case dashboardConstants.WORKER_EMPMOODANNOUNCEMENT_REQUEST:
          return {
            ...state,
   
          };
        case dashboardConstants.WORKER_EMPMOODANNOUNCEMENT_SUCCESS:
          return {
            ...state,
    
            getEmployeeHappinessData: action.dashboard.getEmployeeHappinessData,
    
          
    
          };
        case dashboardConstants.WORKER_EMPMOODANNOUNCEMENT_FAILURE:
          return {
            ...state,
            error: action.error,
       
          };
    
  

        case dashboardConstants.WORKER_MOODANNOUNCEMENT_REQUEST:
          return {
            ...state,
        
          };
        case dashboardConstants.WORKER_MOODANNOUNCEMENT_SUCCESS:
          return {
            ...state,
    
            getMoodDetailsData: action.dashboard.getMoodDetailsData,
    
     
    
          };
        case dashboardConstants.WORKER_MOODANNOUNCEMENT_FAILURE:
          return {
            ...state,
            error: action.error,
     
          };
    


        case dashboardConstants.WORKER_MOODTICKETS_REQUEST:
          return {
            ...state,
            loading: true
          };
        case dashboardConstants.WORKER_MOODTICKETS_SUCCESS:
          return {
            ...state,
    
            makeDailyHappiness: action.dashboard.makeDailyHappiness,
    
            loading: false
    
          };
        case dashboardConstants.WORKER_MOODTICKETS_FAILURE:
          return {
            ...state,
            error: action.error,
            loading: false
          };
    
        case dashboardConstants.WORKER_STORIESICKETS_REQUEST:
          return {
            ...state,
            loadingstories:true
          };
        case dashboardConstants.WORKER_STORIESICKETS_SUCCESS:
          return {
            ...state,
    
            AllInsStory: action.dashboard.AllInsStory,
    
            loadingstories:false
          };
        case dashboardConstants.WORKER_STORIESICKETS_FAILURE:
          return {
            ...state,
            error: action.error,
            loadingstories:false
          };
    
        case dashboardConstants.WORKER_MUSICTICKETS_REQUEST:
          return {
            ...state,
        
          };
        case dashboardConstants.WORKER_MUSICTICKETS_SUCCESS:
          return {
            ...state,
    
            getMusic: action.dashboard.getMusic,
    
          
    
          };
        case dashboardConstants.WORKER_MUSICTICKETS_FAILURE:
          return {
            ...state,
            error: action.error,
        
          };
    
        case dashboardConstants.WORKER_TICKETS_REQUEST:
        return {
          ...state,
         
        };
      case dashboardConstants.WORKER_TICKETS_SUCCESS:
        return {
          ...state,
  
          getWorkerTickets: action.dashboard.getWorkerTickets,
  
     
  
        };
      case dashboardConstants.WORKER_TICKETS_FAILURE:
        return {
          ...state,
          error: action.error,
     
        };
  

        case dashboardConstants.WORKER_VOICE_ANNOUNCEMENT_REQUEST:
          return {
            ...state,
        
          };
        case dashboardConstants.WORKER_VOICE_ANNOUNCEMENT_SUCCESS:
          return {
            ...state,
    
            getWorkerVoiceContact: action.dashboard.getWorkerVoiceContact,
    
          
    
          };
        case dashboardConstants.WORKER_VOICE_ANNOUNCEMENT_FAILURE:
          return {
            ...state,
            error: action.error,
          
          };
    
          case dashboardConstants.WORKER_LANGMAKEMOODTICKETS_REQUEST:
            return {
              ...state,
          dataload:true
            };
          case dashboardConstants.WORKER_LANGMAKEMOODTICKETS_SUCCESS:
            return {
              ...state,
      
              getLanguageList: action.dashboard.getLanguageList.list,
              dataload:false
            
      
            };
          case dashboardConstants.WORKER_LANGMAKEMOODTICKETS_FAILURE:
            return {
              ...state,
              error: action.error,
              dataload:false
            };
      

        case dashboardConstants.WORKER_SURVEY_TICKETS_REQUEST:
          return {
            ...state,
            loadingSurvey: true
          };
        case dashboardConstants.WORKER_SURVEY_TICKETS_SUCCESS:
          return {
            ...state,
    
            getWorkerSurveyListTestwithScore: action.dashboard.getWorkerSurveyListTestwithScore,
    
            loadingSurvey: false
    
          };
        case dashboardConstants.WORKER_SURVEY_TICKETS_FAILURE:
          return {
            ...state,
            error: action.error,
            loadingSurvey: false
          };

          case dashboardConstants.WORKER_TRAININGWITH_REQUEST:
            return {
              ...state,
              loading: true
            };
          case dashboardConstants.WORKER_TRAININGWITH_SUCCESS:
            return {
              ...state,
      
              getWorkerTraining: action.dashboard.getWorkerTraining,
      
              loading: false
      
            };
          case dashboardConstants.WORKER_TRAININGWITH_FAILURE:
            return {
              ...state,
              error: action.error,
              loading: false
            };
      
            
            case dashboardConstants.WORKER_UPLOADFILEPROFILE_REQUEST:
              return {
                ...state,
                loading: true
              };
            case dashboardConstants.WORKER_UPLOADFILEPROFILE_SUCCESS:
              return {
                ...state,
        
                uploadProfile: action.dashboard.uploadProfile,
        
                loading: false
        
              };
            case dashboardConstants.WORKER_UPLOADFILEPROFILE_FAILURE:
              return {
                ...state,
                error: action.error,
                loading: false
              };
        
              
          case dashboardConstants.WORKER_PHOTOGALLERY_REQUEST:
            return {
              ...state,
              loadinggall: true
            };
          case dashboardConstants.WORKER_PHOTOGALLERY_SUCCESS:
            return {
              ...state,
      
              getWorkerGallery: action.dashboard.getWorkerGallery,
      
              loadinggall: false
      
            };
          case dashboardConstants.WORKER_PHOTOGALLERY_FAILURE:
            return {
              ...state,
              error: action.error,
              loadinggall: false
            };
      
            case dashboardConstants.WORKER_POSH_REQUEST:
              return {
                ...state,
                loadingPosh: true
              };
            case dashboardConstants.WORKER_POSH_SUCCESS:
              return {
                ...state,
        
                getWorkerPosh: action.dashboard.getWorkerPosh,
        
                loadingPosh: false
        
              };
            case dashboardConstants.WORKER_POSH_FAILURE:
              return {
                ...state,
                error: action.error,
                loadingPosh: false
              };
        
              
            case dashboardConstants.WORKER_MYVOICE_REQUEST:
              return {
                ...state,
                // loading: true
             
              };
            case dashboardConstants.WORKER_MYVOICE_SUCCESS:
              return {
                ...state,
        
                getmyvoice: action.dashboard.getmyvoice,
                // loading: false
        
              };
            case dashboardConstants.WORKER_MYVOICE_FAILURE:
              return {
                ...state,
                error: action.error,
                // loading: false
              };
        
              case dashboardConstants.WORKER_UPLOADFILE_REQUEST:
                return {
                  ...state,
                  // loading: true
                };
              case dashboardConstants.WORKER_UPLOADFILE_SUCCESS:
                return {
                  ...state,
          
                  uploadFile: action.dashboard.uploadFile,
          
                  // loading: false
          
                };
              case dashboardConstants.WORKER_UPLOADFILE_FAILURE:
                return {
                  ...state,
                  error: action.error,
                  // loading: false
                };
          
  


            case dashboardConstants.WORKER_CONTACTS_REQUEST:
              return {
                ...state,
                loadingEmg: true
              };
            case dashboardConstants.WORKER_CONTACTS_SUCCESS:
              return {
                ...state,
        
                getWorkerContacts: action.dashboard.getWorkerContacts,
        
                loadingEmg: false
        
              };
            case dashboardConstants.WORKER_CONTACTS_FAILURE:
              return {
                ...state,
                error: action.error,
                loadingEmg: false
              };
        

    default:
      return state
  }
}