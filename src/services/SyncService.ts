import ApiService from './ApiService';
import LocalStorageService from './LocalStorageService';
import { Survey } from '../types/survey';

class SyncService {
  async syncPendingSurveys(): Promise<void> {
    const pendingSurveys: Survey[] = await LocalStorageService.getPendingSurveys();

    for (const survey of pendingSurveys) {
      const success = await ApiService.submitSurvey(survey);
      if (success) {
        // Remove survey from local storage after successful sync
        const remainingSurveys = (await LocalStorageService.getPendingSurveys()).filter(
          (s) => s.id !== survey.id
        );
        await LocalStorageService.clearSurveys();
        for (const s of remainingSurveys) {
          await LocalStorageService.saveSurvey(s);
        }
      }
    }
  }
}

export default new SyncService();