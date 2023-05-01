import {
  questionsConstants
} from '../_constants';

export function questions(state = {}, action) {

  switch (action.type) {

      case questionsConstants.ANSWERS_SUBMIT_REQUEST:
        return {
          ...state
        };
      case questionsConstants.ANSWERS_SUBMIT_SUCCESS:
        return {
          ...state,
          answerSubmitSuccess: true
        };
      case questionsConstants.ANSWERS_SUBMIT_FAILURE:
        return {
          ...state,
          error: action.error
        };
  


        case questionsConstants.GET_QUESTION_GETALL_REQUEST:
          return {
            ...state,
            loading: true
          };
        case questionsConstants.GET_QUESTION_GETALL_SUCCESS:
          return {
            ...state,
            
            ...state,
            questionsList: action.questions.questionsList,
            answersList: action.questions.answersList,
            campaignData: action.questions.campaignData,
          
            loading: false
    
          };
        case questionsConstants.GET_QUESTION_GETALL_FAILURE:
          return {
            ...state,
         
            error: action.error,
            loading: false
          };
    
    



        case questionsConstants.GET_CAMPAIGN_GETALL_REQUEST:
        return {
          ...state,
        
        };
      case questionsConstants.GET_CAMPAIGN_GETALL_SUCCESS:
        return {
          ...state,
          questionsList: action.questions.questionsList,
          answersList: action.questions.answersList,
          campaignData: action.questions.campaignData

          
        };
      case questionsConstants.GET_CAMPAIGN_GETALL_FAILURE:
        return {
          ...state,
          error: action.error
        };


        case questionsConstants.GET_CAMPAIGN_GETALL_BUCKET_REQUEST:
          return {
            ...state,
           
          };
        case questionsConstants.GET_CAMPAIGN_GETALL_BUCKET_SUCCESS:
          return {
            ...state,
            questionsList: action.questions.questionsList,
            answersList: action.questions.answersList,
            campaignData: action.questions.campaignData
  
            
          };
        case questionsConstants.GET_CAMPAIGN_GETALL_BUCKET_FAILURE:
          return {
            ...state,
            error: action.error
          };

        case questionsConstants.QUESTIONS_GETALL_REQUEST:
        return {
          ...state,
        
        };
      case questionsConstants.QUESTIONS_GETALL_SUCCESS:
        return {
          ...state,
          questionsList: action.questions.questionsList,
          answersList: action.questions.answersList
        };
      case questionsConstants.QUESTIONS_GETALL_FAILURE:
        return {
          ...state,
          error: action.error
        };







        

    default:
      return state
  }
}