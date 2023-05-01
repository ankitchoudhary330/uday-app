import React, { useState,useEffect } from 'react'
import { View,Text,TouchableOpacity,Dimensions,Image, Modal,BackHandler,ToastAndroid} from 'react-native'
import { ScrollView, TextInput ,} from 'react-native-gesture-handler'
import {useTranslation} from 'react-i18next';
import SelectDropdown from 'react-native-select-dropdown'
import { profileActions, dashboardActions } from '../../_actions';
const screenHeight=Dimensions.get('window').height
const screenWidth=Dimensions.get('window').width
import { connect } from 'react-redux';

import {useNavigation} from '@react-navigation/native';

import LinearGradient from 'react-native-linear-gradient';
import RNFetchBlob from "rn-fetch-blob";
import DocumentPicker from 'react-native-document-picker';

function Raiseaticket(props) {
  const fs = RNFetchBlob.fs;
 
 
 
 
  const navigation = useNavigation();
  const [photo, setPhoto] = useState(null);
  // onPress = throttle(onPress, 500, {trailing: false})

  const [usedata,setdata]=useState(null)
  const [usealert,setalert]=useState(false)
  const [usealert1,setalert1]=useState(false)
  const [usealert2,setalert2]=useState(false)
  const [usealert3,setalert3]=useState(false)
const [usecat,setcat]=useState(null)
const [usetext,settext]=useState("")
const [usetext1,settext1]=useState("")
  const {t, i18n} = useTranslation();
  
  var handleLoginInput=(text)=>{
    settext(text);
    setalert1(false)
  }
  

  useEffect(() => { 
  
    // props.dispatch(dashboardActions.getWorkerTickets());

    props.dispatch(dashboardActions.getUdayTranslation());

    
  }, [] )

  let {dashboard}=props;
  let {uploadFile,getUdayTranslation}=dashboard;


  // console.log(getUdayTranslation);


  let datanull=''
  let tickcat=''
let choosean=''
  let ticktitle=''
  let attendance=''
  let leave=''
  let nmurgent=''
  let vrurgent=''
  let doissue=''
  let seltype=''
  let dyproblem=''
  let uploadatt=''
  let chfile=''
  let nfchoosen=''
  let filesize=''
  let submit=''
  if(getUdayTranslation&&getUdayTranslation.length>0){
    getUdayTranslation.map((item,i)=>{
    // subdata=item.name
   if(item&&item.elementKey==='ticketitle'){
    datanull=item
   } 
   else if(item&&item.elementKey==='ticketcat'){
    tickcat=item
   } 
   else if(item&&item.elementKey==='etttitle'){
    ticktitle=item
   } 
   else if(item&&item.elementKey==='choosean'){
    choosean=item
   } 
   else if(item&&item.elementKey==='attendance'){
    attendance=item
   }
   else if(item&&item.elementKey==='leave'){
    leave=item
   }
   else if(item&&item.elementKey==='nmurgent'){
    nmurgent=item
   }
   else if(item&&item.elementKey==='seltype'){
    seltype=item
   }
   else if(item&&item.elementKey==='vrurgent'){
    vrurgent=item
   }
   else if(item&&item.elementKey==='doissue'){
    doissue=item
   }
   else if(item&&item.elementKey==='dyproblem'){
    dyproblem=item
   }
   else if(item&&item.elementKey==='uploadatt'){
    uploadatt=item
   }
   else if(item&&item.elementKey==='chfile'){
    chfile=item
   }
   else if(item&&item.elementKey==='nfchoosen'){
    nfchoosen=item
   }
   else if(item&&item.elementKey==='filesize'){
    filesize=item
   }
   else if(item&&item.elementKey==='submit'){
    submit=item
   }

  }
    )
   } 


  //  console.log(datanull);
  const handleChoosePhoto=async()=>{
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
        
      });
     
      setPhoto({ singleFile: res });
    

      props.dispatch(dashboardActions.uploadFile(res));
      ToastAndroid.show(('Upload successful'), ToastAndroid.SHORT)

    } catch (err) {
        //Handling any exception (If any)
        if (DocumentPicker.isCancel(err)) {
          ToastAndroid.show(('Operation Cancelled By User'), ToastAndroid.SHORT)
          // alert('Canceled from single doc picker');
        } else {
          //For Unknown Error
          // alert('Unknown Error: ' + JSON.stringify(err));
          throw err;
        }
      }


  }



  var handleLogintitle=(text)=>{
    settext1(text);
    setalert(false)

  }

  const countries = [(attendance&&attendance.name?attendance.name:"Attendance"), (leave&&leave.name?leave.name:"Leave")]
  const datatype = [(nmurgent&&nmurgent.name?nmurgent.name:"Normal Urgent"), (vrurgent&&vrurgent.name?vrurgent.name:"Very Urgent")]

  let  activatesubmit=()=>{
    if(usetext1===""){

      setalert(true)
      ToastAndroid.show(('Please Enter Ticket Title'), ToastAndroid.SHORT)
    }
  
    else if(usecat===null){
      setalert2(true)
      ToastAndroid.show(('Please Select Category'), ToastAndroid.SHORT)
    }
    else if(usedata===null){
      setalert3(true)
      ToastAndroid.show(('Please Select Ticket Type'), ToastAndroid.SHORT)
    }
    else if(usetext===""){
      setalert1(true)
      ToastAndroid.show(('Please Enter Ticket Description'), ToastAndroid.SHORT)
    }
    else{
      let data={"title":usetext1,"categoryId":usecat,"urgenttype":usedata,"desc":usetext,"imagelink":uploadFile&&uploadFile.uploadedImageName?uploadFile.uploadedImageName:null}
   
      props.dispatch(dashboardActions.saveHelpdeskTicket(data,props,navigation));
      // console.log("data",data);
      navigation.navigate("Myresoleticket")
      ToastAndroid.show(('Ticket successfully submitted'), ToastAndroid.SHORT)
  
     
    }
 
   
  }

  let nullalldata=()=>{
    let res=''

    props.dispatch(dashboardActions.uploadFile(res));
    ToastAndroid.show(('Removed'), ToastAndroid.SHORT)
    setPhoto('')
  
  }
  
 
  return (
    <View style={{flex:1,backgroundColor:'white'}}>



      <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}>
        <View style={{margin:16}}>
        <Text style={{fontFamily:'Poppins-Medium',fontSize:12, color: '#3D405B',opacity:0.7}}>{datanull&&datanull.name?datanull.name:"Ticket"} <Text style={{color:'red',fontSize:14}}>*</Text></Text>
        <TextInput
     
       style={{borderColor:usealert?'red':'#CFD8DC',borderWidth:1,marginTop:8,paddingLeft:16,fontFamily:'Poppins-Regular',fontSize:14,borderRadius:4 ,color:'#3D405B'}}
       placeholder={ticktitle&&ticktitle.name?ticktitle.name:"Enter ticket title"}
      placeholderTextColor="#9698A6"
      // opacity={0.5}
       onChangeText={(text) => handleLogintitle(text)}
       
      //  blurOnSubmit
      
       
       />
       <View>
          <Text style={{marginTop:16,fontFamily:'Poppins-Medium',fontSize:12,marginBottom:8,color: '#3D405B',opacity:0.7}}>{tickcat&&tickcat.name?tickcat.name:"Category"} <Text style={{color:'red',fontSize:14}}>*</Text></Text>
       <SelectDropdown 
           buttonTextStyle= { {textAlign:'left',fontSize:14,fontFamily:'Poppins-Regular',color:'#3D405B'}} 
           defaultButtonText={choosean&&choosean.name?choosean.name:'Choose an Option'}
           buttonStyle={{width:"100%",height:48,backgroundColor:'white',borderWidth:1,justifyContent:"flex-start",borderColor:usealert2?"red":'#CFD8DC',borderRadius:4}}
           rowStyle={{ backgroundColor: 'white', height: 50,borderRadius:10}}
         
           renderDropdownIcon={isOpened => {
            return isOpened ? <Image style={{
                                      
              width: 30,
              height: 30,
                     

            }} source={require('../../Statics/dropdown.png')} /> : <Image style={{
                                      
            
              width: 30,
              height: 30,
                               

          }} source={require('../../Statics/dropdownup.png')} /> 
          }}
           rowTextStyle={{padding:5,color:'#3D405B',}}
       color= 'white'
        data={countries}
       onSelect={(selectedItem, index) => {
        setcat(selectedItem)
        setalert2(false)
       }}>
     
       <View>
    
      
       </View>
       </SelectDropdown>

</View>
<View>
          <Text style={{marginTop:16,fontFamily:'Poppins-Medium',fontSize:12,marginBottom:8,color: '#3D405B',opacity:0.7}}>{seltype&&seltype.name?seltype.name:"Select Type"} <Text style={{color:'red',fontSize:14}}>*</Text></Text>
       <SelectDropdown 
           buttonTextStyle= { {textAlign:'left',fontSize:14,fontFamily:'Poppins-Regular',color:'#3D405B'}} 
           defaultButtonText={choosean&&choosean.name?choosean.name:'Choose an Option'}
           buttonStyle={{width:"100%",height:48,backgroundColor:'white',borderWidth:1,justifyContent:"flex-start",borderColor:usealert3?"red":'#CFD8DC',borderRadius:4}}
           rowStyle={{color:'red', backgroundColor: 'white', height: 50,borderRadius:10}}
         
           renderDropdownIcon={isOpened => {
            return isOpened ? <Image style={{
                                      
              width: 30,
              height: 30,
                     

            }} source={require('../../Statics/dropdown.png')} /> : <Image style={{
                                      
            
                width: 30,
                height: 30,
                                 

            }} source={require('../../Statics/dropdownup.png')} /> 
          }}
           rowTextStyle={{padding:5,color:'#3D405B',}}
       color= 'white'
        data={datatype}
       onSelect={(selectedItem, index) => {
        
         setdata(selectedItem)
         setalert3(false)
       }}>
     
       <View>
    
      
       </View>
       </SelectDropdown>

</View>


     
       <Text style={{fontFamily:'Poppins-Medium',fontSize:12,marginTop:16,color: '#3D405B',opacity:0.7,}}>{doissue&&doissue.name?doissue.name:"Description of issue"} <Text style={{color:'red',fontSize:14}}>*</Text></Text>
        <TextInput
       style={{borderColor:usealert1?"red":'#CFD8DC',fontSize:14,borderWidth:1,height:80,paddingLeft:16,paddingRight:16,marginTop:8,borderRadius:4,fontFamily:'Poppins-Regular',textAlignVertical:'top',color:'#3D405B'}}
       placeholder={dyproblem&&dyproblem.name?dyproblem.name:"Describe your problem"}  onChangeText={(text) => handleLoginInput(text)}
       multiline
       placeholderTextColor="#9698A6"
      
       
       />
       <View style={{width:'100%'}}>
       <Text style={{marginTop:16,fontFamily:'Poppins-Medium',fontSize:12,color: '#3D405B',opacity:0.7}}>{uploadatt&&uploadatt.name?uploadatt.name:"Upload Attachment"}</Text>
     
       <View style={{marginTop:8,borderStyle:'dashed',borderColor:'#CFD8DC',borderWidth:1,backgroundColor:'#ECEFF1',borderRadius:4}}>

<View style={{flexDirection:'row',justifyContent:"space-between",marginRight:8}}>
  <View style={{flexDirection:'row'}}>
<TouchableOpacity activeOpacity={0.6} onPress={()=>handleChoosePhoto()}>
        <Text style={{marginTop:16,borderRadius:4,marginLeft:16,backgroundColor:"white",paddingTop:8,paddingLeft:10,paddingRight:10,paddingBottom:8,color: '#3D405B',fontFamily:'Poppins-Regular',fontSize:12}}>
            {chfile&&chfile.name?chfile.name:"Choose file"}
        </Text>
        </TouchableOpacity>
     
        <View>
        {photo?
       
       
        <Text style={{marginTop:26,marginLeft:0,color: '#3D405B',opacity:0.6,fontFamily:'Poppins-Medium',paddingLeft:8,fontSize:12,width:screenWidth*0.4}}>{photo&&photo.singleFile&&photo.singleFile.name?photo.singleFile.name:'Image File'}</Text>
      
      
      
    
        :  <Text style={{marginTop:26,marginLeft:0,color: '#3D405B',opacity:0.6,fontFamily:'Poppins-Medium',paddingLeft:8,fontSize:12}}>{nfchoosen&&nfchoosen.name?nfchoosen.name:"No file choosen"}</Text>

}
</View>
</View>
<View>
 <TouchableOpacity activeOpacity={0.6} onPress={()=>nullalldata()}><Image style={{
                                      
                                      width: 25,
                                      height: 25,
                                      marginTop:18,
                              
                                             
                        
                                    }} source={require('../../Statics/close1.png')} /></TouchableOpacity>
       </View>
       </View>

       <Text style={{color: '#3D405B',opacity:0.6,fontSize:12,paddingLeft:16,fontFamily:'Poppins-Regular',paddingTop:8,paddingBottom:8}}>
      {filesize&&filesize.name?filesize.name:"Max. file size should be 2 MB"}
        </Text>
        
       </View>
     
       </View>
      

  < TouchableOpacity activeOpacity={0.6} onPress={()=>activatesubmit()} >
  <LinearGradient colors={["#00BCD4","#1DE9B6"]}   start={{ x: 0, y: 1 }}
  end={{ x: 1, y: 1 }}  style={{alignItems:'center',height:48,backgroundColor:'#009688',marginTop:16,borderRadius:4}}>
    <View style={{}}>
        <Text style={{color:'white',fontSize:14,fontFamily:'Poppins-Medium',paddingTop:14}}>
        {submit&&submit.name?submit.name:"SUBMIT"}
        </Text>
 
</View>
</LinearGradient>
</TouchableOpacity>


        </View>
        </ScrollView>
    </View>
  )
}

function mapStateToProps (state) {
  const { dashboard } = state;
         return {
        dashboard
    }
};
export default connect(mapStateToProps)(Raiseaticket);