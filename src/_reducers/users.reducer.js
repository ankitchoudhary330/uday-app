import {
  userConstants
} from '../_constants';

export function users(state = {}, action) {

  switch (action.type) {

    //LOGIN
    case userConstants.LOGIN_REQUEST:
      return {
        ...state,
        loading: true
      };
    case userConstants.LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        UserLoginEmailSuccess: true,
        UserLoginSuccess: false,
        UserLoginFailure: false,
        UserLoginOTPFailure: false,

        UserEmailToken: (action.user.userinfoToken && action.user.userinfoToken.token) ? action.user.userinfoToken.token : null

      };
    case userConstants.LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
        UserLoginFailure: true


      };

    //LOGIN OTP
    case userConstants.LOGIN_OTP_REQUEST:
      return {
        ...state,
        loading: true
      };
    case userConstants.LOGIN_OTP_SUCCESS:
      return {
        ...state,
        loading: false,
        UserLoginSuccess: true,
        UserLoginEmailSuccess: false,
        UserLoginOTPFailure: false,
        UserCurrentStage: action.user.userinfo.currentStage,
        token: action.user.userinfo.token

      };
    case userConstants.LOGIN_OTP_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
        UserLoginOTPFailure: true


      };






    //LOGOUT

    // case userConstants.LOGOUT_SUCCESS:
    //   return {
    //     ...state,
    //     UserLoginSuccess: false,
    //     UserLoginEmailSuccess: false,
    //     UserLoginOTPFailure: false,
    //     UserCurrentStage:11,
    //     token:null
    //   };



    case userConstants.FILE_UPLOAD_STATUS_REQUEST:
      return {
        ...state,
        loading: true
      };
    case userConstants.FILE_UPLOAD_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        uploadProfileSuccess: true
      };
    case userConstants.FILE_UPLOAD_STATUS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error
      };




    default:
      return state
  }
}