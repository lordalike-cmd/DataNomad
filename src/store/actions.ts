import { Survey } from '../types/survey';

// Action types
export const ADD_SURVEY = 'ADD_SURVEY';
export const SET_SURVEYS = 'SET_SURVEYS';

// Action creators
export const addSurvey = (survey: Survey) => ({
  type: ADD_SURVEY,
  payload: survey,
});

export const setSurveys = (surveys: Survey[]) => ({
  type: SET_SURVEYS,
  payload: surveys,
});