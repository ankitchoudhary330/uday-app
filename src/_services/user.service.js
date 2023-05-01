import { CONST } from '../_config';
import { authHeader } from '../_helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import SyncStorage from 'sync-storage';
import axios from 'axios';

export const userService = {
    userlogin,
    validateOtp,
    uploadProfile,
    logout
    
};
function logout() {
    let  RemoveItem = async () => {
        try {
            await AsyncStorage.removeItem('UserData');           
            console.log('Removed!!!')
            await AsyncStorage.removeItem('languagenew');  

        }
        catch(err) {
            console.log('logout err => ',err)
        }
    }
    RemoveItem();
}
function userlogin(data) {

    let header = new Headers({
            'Content-Type': 'application/json'
        });
        const requestOptions = {
            method: "POST",
            headers: header,
            body: JSON.stringify(data)
        }
        return fetch(CONST.BACKEND_URL + `/userlogin`, requestOptions)
            .then(handleResponse)
            .then(user => {
                let userObj = {
                    userinfoToken: user.data
                }
                
                return userObj;
            });
}

// async function userlogin(data) {
//     console.log("userlogin 1", data);

//     const options = {
//         url: CONST.BACKEND_URL + `/userlogin`,
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         data:JSON.stringify(data)
//       };
//     return axios(options)
//             .then(user => {
//                     console.log("userlogin ", user.data.data);
//                     let userObj = {
//                         userinfoToken: user.data.data
//                     };             
//                     return userObj;
//             });
// }


function validateOtp(data) {

    let header = new Headers({
            'Content-Type': 'application/json'
        });
        const requestOptions = {
            method: "POST",
            headers: header,
            body: JSON.stringify(data)
        }

        return fetch(CONST.BACKEND_URL + `/workervalidateOtp`, requestOptions)
            .then(handleResponse)
            .then(user => {
                let userObj = {
                    userinfo: user.data
                }

                if (user.data) {
                    // SyncStorage.set('UserData2', JSON.stringify(user.data));

                    const storeData  = async(data) =>{
                        try {
                            await AsyncStorage.setItem('UserData', JSON.stringify(data),async()=>{
                                let getData = await AsyncStorage.getItem('UserData');
                                // console.log('success===>',getData);
                            });
                        } catch (e) {
                            // console.log('errr===>',e)
                        }
                    }
                    storeData(user.data);
                }
                
                return userObj;
            });
}

// async function validateOtp(data) {

//     const options = {
//         url: CONST.BACKEND_URL + `/validateOtp`,
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         data:JSON.stringify(data)
//       };
//     return axios(options)
//             .then(user => {
//                 let userObj = {
//                     userinfo: user.data.data
//                 }

//                 if (user.data.data) {
//                     // SyncStorage.set('UserData2', JSON.stringify(user.data));

//                     const storeData  = async(data) =>{
//                         try {
//                             await AsyncStorage.setItem('UserData', JSON.stringify(data),async()=>{
//                                 let getData = await AsyncStorage.getItem('UserData');
//                                 // console.log('success===>',getData);
//                             });
//                         } catch (e) {
//                             // console.log('errr===>',e)
//                         }
//                     }
//                     storeData(user.data.data);
//                 }
                
//                 return userObj;
//             });
// }

// async function uploadProfile(filedata) {

//     let getData = await AsyncStorage.getItem("UserData");
//     getData = getData ? JSON.parse(getData) : null;
//     let header = new Headers({
//         // 'Content-Type': 'application/json',
//         "Authorization": getData ? "Bearer " + getData.token : null
//     });
//     var data = new FormData();
//     data.append('image', filedata);

//     const requestOptions = {
//         method: "POST",
//         headers: header,
//         body: data
//     }
//     return fetch(CONST.BACKEND_URL + `/uploadProfile`, requestOptions)
//         .then(handleResponse)
//         .then(res => {
//             let userObj = {
//                 filesDetails: res.data
//             }
//             return userObj;
//         });
// }


async function uploadProfile(filedata) {
    let getData = await AsyncStorage.getItem("UserData");
    getData = getData ? JSON.parse(getData) : null;
    var data = new FormData();
    data.append('image', filedata);
    const options = {
        url: CONST.BACKEND_URL + `/uploadProfile`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": getData ? "Bearer " + getData.token : null
        },
        data:data
      };
    return axios(options)
        .then(res => {
            let userObj = {
                filesDetails: res.data.data
            }
            return userObj;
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
            const error = (data && data.message) || response.statusText;
            return Promise.reject(error);
        }
        return data;
    });
}