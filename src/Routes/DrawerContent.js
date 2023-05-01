import React from 'react';
import { View, Text, StyleSheet, Title, Caption, Paragraph, Image, TouchableOpacity,Images ,BackHandler} from 'react-native';
// import { Fonts, Colors, Strings, scaleRatio, Images } from '../helpers/index';
// import {
//     DrawerContentScrollView,
//     DrawerItem
// } from '@react-navigation/drawer';
import {useTranslation} from 'react-i18next';



export function DrawerContent(props) {
    let { profileData } = props;
    const {t} = useTranslation();
  
    return (
            <View style={{flex:1}}>
            {/* <DrawerContentScrollView {...props}>
            <View
        				style={{
        					width: '100%',

        				}}>
        <Image style={{	marginTop: -5,
        								width: "100%",
        								height: 140,
        							borderBottomLeftRadius:25


                                }} source={require('../Statics/ic_profile.png')}/>

                                <View style={{
        					flexDirection: 'row',
        					// backgroundColor: '#3495eb',

        				marginTop:-105

        				}}>
        					<View style={{


        				marginLeft:16


        					}}>
                                {(profileData && profileData.imageLinkV2)?
                                <Image style={{
                                    width:70,
                                    height:70,
                                    borderColor:'white',
                                    borderWidth:4,
                                    borderRadius:50                                              
                                }} source={{uri:profileData.imageLinkV2}}/>
                                :
                                <Image style={{
                                    width:70,
                                    height:70,
                                    borderColor:'white',
                                    borderWidth:4,
                                    borderRadius:50                  
                                }} source={require('../Statics/ic_profile.png')}/>
                                }

                            </View>
                            <View style={{
                                width:'60%',
                                marginLeft:20,

                            }}>
                                <Text style={{color:'#3D405B',fontSize:16,fontFamily:'Poppins-Medium'}}>{(profileData && profileData.name)?profileData.name:'User'}</Text>
                                <Text style={{color:'#3D405B',fontWeight:'normal',fontFamily:'Poppins-Regular'}}>{(profileData && profileData.email)?profileData.email:'User'}</Text>
                            </View>
                        </View>

                     


      

                        <TouchableOpacity style={{
                            marginTop:20
                        }} onPress={()=>props.navigation.navigate('Logout')}>
                        <View style={{
                                backgroundColor:'#f1f1f1',
                                height:50,
                                flexDirection:'row',
                                alignItems:'center',
                            }}>
                                <View style={{
                                    width:'35%',
                                    alignItems:'flex-end'

                                }}>
                                <Image style={{
                                    width:30,
                                    height:30

                                }} source={require('../Statics/ic_logout.png')}/>

                                </View>
                                <View style={{
                                    width:'50%'

                                }}>
                                    <Text style={{
                                        color:'#cf1d1d',
                                        fontSize:17,
                                     fontFamily:"Poppins-Medium",
                                        textAlign:'left',
                                        marginLeft:15
                                    }}>{t("Logout")}</Text> 
                                </View>
                        </View>
                        </TouchableOpacity>


                </View>

            </DrawerContentScrollView> */}
        </View>
     
    )
}
const styles = StyleSheet.create({
    drawerContent: {
        flex: 1,
    },
    userInfoSection: {
        paddingLeft: 20,
    },
    title: {
        fontSize: 16,
        marginTop: 3,
        fontWeight: 'bold',
    },
    caption: {
        fontSize: 14,
        lineHeight: 14,
    },
    row: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    section: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 15,
    },
    paragraph: {
        fontWeight: 'bold',
        marginRight: 3,
    },
    drawerSection: {
        marginTop: 15,
    },
    bottomDrawerSection: {
        marginBottom: 15,
        borderTopColor: '#f4f4f4',
        borderTopWidth: 1
    },
    preference: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
});