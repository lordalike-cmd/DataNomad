import { ADD_SURVEY, SET_SURVEYS } from './actions';
import { Survey } from '../types/survey';

interface SurveyState {
  surveys: Survey[];
}

const initialState: SurveyState = {
  surveys: [],
};

type Action = {
  type: string;
  payload: any;
};

export const surveyReducer = (state = initialState, action: Action): SurveyState => {
  switch (action.type) {
    case ADD_SURVEY:
      return { ...state, surveys: [...state.surveys, action.payload] };
    case SET_SURVEYS:
      return { ...state, surveys: action.payload };
    default:
      return state;
  }
};