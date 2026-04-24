import { combineReducers } from 'redux';
import counterReducer from './reducers/counterReducer.ts';
import counterValueReducer from './reducers/counterValueReducer.ts';


const rootReducer = combineReducers({
  counter: counterReducer,
  counterValue: counterValueReducer
});

export default rootReducer;
