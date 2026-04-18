const API_KEY = import.meta.env.VITE_GOOGLE_TRANSLATE_API_KEY;

export const translateText = async (text, targetLang) => {
  if (!API_KEY || targetLang === 'en') return text;

  try {
    const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`, {
      method: 'POST',
      body: JSON.stringify({
        q: text,
        target: targetLang
      })
    });
    const data = await response.json();
    return data.data.translations[0].translatedText;
  } catch (error) {
    console.error("Translation Error:", error);
    return text;
  }
};

export const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'gu', name: 'Gujarati' },
  { code: 'ta', name: 'Tamil' },
  { code: 'bn', name: 'Bengali' }
];
