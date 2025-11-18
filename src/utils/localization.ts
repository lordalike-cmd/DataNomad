const translations = {
  en: {
    welcome: 'Welcome to ADA Data Collection',
    submitSuccess: 'Survey submitted successfully!',
    offlineNotice: 'You are offline. Data will be saved locally.',
  },
  de: {
    welcome: 'Willkommen bei ADA Datensammlung',
    submitSuccess: 'Umfrage erfolgreich gesendet!',
    offlineNotice: 'Sie sind offline. Daten werden lokal gespeichert.',
  },
};

export const translate = (key: string, lang = 'en'): string => {
  return translations[lang][key] || key;
};