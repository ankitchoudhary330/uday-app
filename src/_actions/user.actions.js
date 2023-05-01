import { userConstants } from '../_constants';
import { userService } from '../_services';
import { dashboardActions } from './dashboard.actions';

// import AsyncStorage from '@react-native-community/async-storage';

export const userActions = {
    userlogin,
    logout,
    validateOtp,
    uploadProfile

};
function userlogin(data, props,value) {
    return dispatch => {
        dispatch(request({ data }));
        userService.userlogin(data)
            .then(
                user => {
                    dispatch(success(user));
                    // console.log('userlogin: -----> ', user)
                    props.navigation.navigate('Verify', { email: data.username ,value})
                },
                error => {
                    dispatch(failure(error));
                    console.log('usererror: -----> ', error)
                }
            );
    };

    function request(user) { return { type: userConstants.LOGIN_REQUEST, user } }
    function success(user) { return { type: userConstants.LOGIN_SUCCESS, user } }
    function failure(error) { return { type: userConstants.LOGIN_FAILURE, error } }
}

function validateOtp(data, props,CommonActions,value) {
    return dispatch => {
        dispatch(request({ data }));
        userService.validateOtp(data)
            .then(
                user => {
                    dispatch(success(user));
                   
    
                    let data1={"lang":value}
                    props.dispatch(dashboardActions.setWorkerLanguage(data1,props));
                    props.navigation.dispatch(
                        CommonActions.reset({
                        //   index: 0,
                          routes: [{name: 'Home'}],
                        }),
                      );
                  
                    // console.log('validateOtp', user)
                    // let currentStage = user.userinfo.currentStage;
                    // if (currentStage === 0) {
                    //     setTimeout(() => {
                    //         props.navigation.navigate('Home')
                    //     }, 2000);

                    // } else if (currentStage === 1) {
                    //     setTimeout(() => {
                    //         props.navigation.navigate('Home')
                    //     }, 2000);

                    // }
                    // else if (currentStage >= 2) {
                    //     setTimeout(() => {
                    //         props.navigation.navigate('Home')
                    //     }, 2000);
                    // }

                //     dispatch(dashboardActions.getExpertByEmpId());
                //     dispa    dispatch(dashboardActions.getClientProfile());
                // tch(dashboardActions.getExpertCategoryList());


                },
                error => {
                    dispatch(failure(error));
                }
            );
    };

    function request(user) { return { type: userConstants.LOGIN_OTP_REQUEST, user } }
    function success(user) { return { type: userConstants.LOGIN_OTP_SUCCESS, user } }
    function failure(error) { return { type: userConstants.LOGIN_OTP_FAILURE, error } }
}

function uploadProfile(data) {
    return dispatch => {
        userService.uploadProfile(data)
            .then(
                user => {
                    dispatch(success(user));
                    // dispatch(dashboardActions.getClientProfile());

                    setTimeout(() => {
                        window.location.reload();
                        dispatch(dashboardActions.getClientProfile());

                    }, 700);


                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function success(user) { return { type: userConstants.FILE_UPLOAD_STATUS_SUCCESS, user } }
    function failure(error) { return { type: userConstants.FILE_UPLOAD_STATUS_FAILURE, error } }
}


function logout( props,CommonActions) {
    userService.logout();
    props.navigation.dispatch(
        CommonActions.reset({
        //   index: 0,
          routes: [{name:'Selectlang'}],
        }),
      );
     
    return { type: userConstants.LOGOUT_SUCCESS };
}