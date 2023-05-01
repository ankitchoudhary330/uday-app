import { combineReducers } from 'redux';
import { authentication } from './authentication.reducer';
import { users } from './users.reducer';
import { dashboard } from './dashboard.reducer';
import { questions } from './questions.reducer';


const rootReducer = combineReducers({
  authentication,
  users,
  dashboard,
  questions
 

});

export default rootReducer;
