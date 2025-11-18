import { createStore, combineReducers } from 'redux';
import { surveyReducer } from './reducers';

const rootReducer = combineReducers({
  survey: surveyReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const store = createStore(rootReducer);

export default store;