import axios from 'axios';
import { Survey } from '../types/survey';
import { API_BASE_URL } from '../utils/constants';

class ApiService {
  private client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000,
  });

  async submitSurvey(survey: Survey): Promise<boolean> {
    try {
      const response = await this.client.post('/surveys', survey);
      return response.status === 200;
    } catch (error) {
      console.error('API submitSurvey error:', error);
      return false;
    }
  }

  // Add more API methods as needed
}

export default new ApiService();