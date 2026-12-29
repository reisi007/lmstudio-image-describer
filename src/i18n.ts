
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    de: { 
      translation: { 
        title: 'Bildbeschreiber', 
        upload: 'Bild hochladen', 
        shortMode: 'Kurzfassung', 
        longMode: 'Langfassung', 
        describe: 'Beschreiben',
        connected: 'LM Studio Verbunden',
        disconnected: 'LM Studio Getrennt',
        compressing: 'Komprimiere {{filename}}...',
        analyzing: 'Analysiere {{filename}}...',
        batchFailed: 'Diese Bilder konnten nicht verarbeitet werden:',
        retryFailed: 'Fehlgeschlagene Bilder erneut versuchen',
        jsonOutput: 'JSON Ausgabe',
        previewAlt: 'Hochgeladene Vorschau'
      } 
    },
    en: { 
      translation: { 
        title: 'Image Describer', 
        upload: 'Upload Image', 
        shortMode: 'Short Version', 
        longMode: 'Long Version', 
        describe: 'Describe',
        connected: 'LM Studio Connected',
        disconnected: 'LM Studio Disconnected',
        compressing: 'Compressing {{filename}}...',
        analyzing: 'Analyzing {{filename}}...',
        batchFailed: 'These images could not be processed:',
        retryFailed: 'Retry failed images',
        jsonOutput: 'JSON Output',
        previewAlt: 'Uploaded preview'
      } 
    },
    hu: { 
      translation: { 
        title: 'Képleíró', 
        upload: 'Kép feltöltése', 
        shortMode: 'Rövid verzió', 
        longMode: 'Hosszú verzió', 
        describe: 'Leírás',
        connected: 'LM Studio Csatlakoztatva',
        disconnected: 'LM Studio Leválasztva',
        compressing: 'Tömörítés: {{filename}}...',
        analyzing: 'Elemzés: {{filename}}...',
        batchFailed: 'Ezeket a képeket nem sikerült feldolgozni:',
        retryFailed: 'Sikertelen képek újrapróbálása',
        jsonOutput: 'JSON Kimenet',
        previewAlt: 'Feltöltött előnézet'
      } 
    }
  },
  lng: 'de',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
