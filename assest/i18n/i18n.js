import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import ENGLISH from "./ENGLISH.json"
import HINDI from "./HINDI.json"





const availableLanguages = ["ENGLISH", "HINDI"]
const fallbackLng = ["ENGLISH","HINDI"];





i18n.use(initReactI18next).init({
	compatibilityJSON: 'v3',

// fallbackLng: 'en',
resources: {

	  
	ENGLISH:ENGLISH,
	HINDI:HINDI
	
},
fallbackLng,
detection: {
	checkWhitelist: true
  },

  debug: false,

  whitelist: availableLanguages,

interpolation: {
	escapeValue: false // react already safes from xss
}
});




export default i18n;
