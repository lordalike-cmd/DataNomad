import AsyncStorage from '@react-native-async-storage/async-storage';
import { Survey } from '../types/survey';

const SURVEY_STORAGE_KEY = '@local_surveys';

class LocalStorageService {
  async saveSurvey(survey: Survey): Promise<void> {
    try {
      const existingData = await AsyncStorage.getItem(SURVEY_STORAGE_KEY);
      const surveys: Survey[] = existingData ? JSON.parse(existingData) : [];
      surveys.push(survey);
      await AsyncStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(surveys));
    } catch (error) {
      console.error('LocalStorage saveSurvey error:', error);
    }
  }

  async getPendingSurveys(): Promise<Survey[]> {
    try {
      const data = await AsyncStorage.getItem(SURVEY_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('LocalStorage getPendingSurveys error:', error);
      return [];
    }
  }

  async clearSurveys(): Promise<void> {
    try {
      await AsyncStorage.removeItem(SURVEY_STORAGE_KEY);
    } catch (error) {
      console.error('LocalStorage clearSurveys error:', error);
    }
  }
}

export default new LocalStorageService();