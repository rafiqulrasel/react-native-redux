import { ActionType } from '../actions/counterValueActions.ts';

let initialState ={
  count:0
}

let counterValueReducer = (state = initialState, action: ActionType) => {
  switch (action.type) {
    case 'INCREMENT_COUNTER':
      return { ...state, count: state.count + action.value };
    case 'DECREMENT_COUNTER':
      return { ...state, count: state.count - action.value };
    default:
      return state;
  }
}
export default counterValueReducer;
