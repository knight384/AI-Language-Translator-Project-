import type { TranslationEntry } from '../types';

/**
 * Mock translation dataset.
 *
 * This is NOT a real translation engine — it is a fixed dictionary of common
 * phrases, each pre-translated into all six supported languages. The `key`
 * field is always the normalized (lowercase, trimmed) English phrase, and is
 * used as the canonical lookup key regardless of which language the user is
 * translating from (see utils/translate.ts for the reverse-lookup logic that
 * makes this work for non-English source languages too).
 *
 * Dataset size: 45 entries.
 */
export const MOCK_TRANSLATIONS: TranslationEntry[] = [
  {
    key: 'hello',
    translations: { en: 'Hello', hi: 'नमस्ते', ta: 'வணக்கம்', fr: 'Bonjour', es: 'Hola', de: 'Hallo' },
  },
  {
    key: 'good morning',
    translations: { en: 'Good morning', hi: 'सुप्रभात', ta: 'காலை வணக்கம்', fr: 'Bonjour', es: 'Buenos días', de: 'Guten Morgen' },
  },
  {
    key: 'good night',
    translations: { en: 'Good night', hi: 'शुभ रात्रि', ta: 'இனிய இரவு', fr: 'Bonne nuit', es: 'Buenas noches', de: 'Gute Nacht' },
  },
  {
    key: 'how are you',
    translations: { en: 'How are you?', hi: 'आप कैसे हैं?', ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்?', fr: 'Comment allez-vous ?', es: '¿Cómo estás?', de: 'Wie geht es dir?' },
  },
  {
    key: 'i am fine',
    translations: { en: 'I am fine', hi: 'मैं ठीक हूँ', ta: 'நான் நலமாக இருக்கிறேன்', fr: 'Je vais bien', es: 'Estoy bien', de: 'Mir geht es gut' },
  },
  {
    key: 'thank you',
    translations: { en: 'Thank you', hi: 'धन्यवाद', ta: 'நன்றி', fr: 'Merci', es: 'Gracias', de: 'Danke' },
  },
  {
    key: 'you are welcome',
    translations: { en: "You're welcome", hi: 'आपका स्वागत है', ta: 'வரவேற்கிறேன்', fr: 'De rien', es: 'De nada', de: 'Bitte' },
  },
  {
    key: 'please',
    translations: { en: 'Please', hi: 'कृपया', ta: 'தயவுசெய்து', fr: "S'il vous plaît", es: 'Por favor', de: 'Bitte' },
  },
  {
    key: 'sorry',
    translations: { en: 'Sorry', hi: 'क्षमा करें', ta: 'மன்னிக்கவும்', fr: 'Pardon', es: 'Lo siento', de: 'Entschuldigung' },
  },
  {
    key: 'excuse me',
    translations: { en: 'Excuse me', hi: 'माफ़ कीजिए', ta: 'தயவுசெய்து மன்னிக்கவும்', fr: 'Excusez-moi', es: 'Disculpe', de: 'Entschuldigen Sie' },
  },
  {
    key: 'yes',
    translations: { en: 'Yes', hi: 'हाँ', ta: 'ஆம்', fr: 'Oui', es: 'Sí', de: 'Ja' },
  },
  {
    key: 'no',
    translations: { en: 'No', hi: 'नहीं', ta: 'இல்லை', fr: 'Non', es: 'No', de: 'Nein' },
  },
  {
    key: 'goodbye',
    translations: { en: 'Goodbye', hi: 'अलविदा', ta: 'போய் வருகிறேன்', fr: 'Au revoir', es: 'Adiós', de: 'Auf Wiedersehen' },
  },
  {
    key: 'see you later',
    translations: { en: 'See you later', hi: 'फिर मिलेंगे', ta: 'பிறகு பார்க்கலாம்', fr: 'À plus tard', es: 'Hasta luego', de: 'Bis später' },
  },
  {
    key: 'what is your name',
    translations: { en: 'What is your name?', hi: 'आपका नाम क्या है?', ta: 'உங்கள் பெயர் என்ன?', fr: 'Comment vous appelez-vous ?', es: '¿Cómo te llamas?', de: 'Wie heißt du?' },
  },
  {
    key: 'my name is',
    translations: { en: 'My name is', hi: 'मेरा नाम है', ta: 'என் பெயர்', fr: "Je m'appelle", es: 'Me llamo', de: 'Ich heiße' },
  },
  {
    key: 'nice to meet you',
    translations: { en: 'Nice to meet you', hi: 'आपसे मिलकर खुशी हुई', ta: 'உங்களை சந்தித்ததில் மகிழ்ச்சி', fr: 'Ravi de vous rencontrer', es: 'Mucho gusto', de: 'Schön, dich kennenzulernen' },
  },
  {
    key: 'where are you from',
    translations: { en: 'Where are you from?', hi: 'आप कहाँ से हैं?', ta: 'நீங்கள் எங்கிருந்து வருகிறீர்கள்?', fr: "D'où venez-vous ?", es: '¿De dónde eres?', de: 'Woher kommst du?' },
  },
  {
    key: 'i love you',
    translations: { en: 'I love you', hi: 'मैं तुमसे प्यार करता हूँ', ta: 'நான் உன்னை காதலிக்கிறேன்', fr: "Je t'aime", es: 'Te quiero', de: 'Ich liebe dich' },
  },
  {
    key: 'help me',
    translations: { en: 'Help me', hi: 'मेरी मदद करो', ta: 'எனக்கு உதவி செய்', fr: 'Aidez-moi', es: 'Ayúdame', de: 'Hilf mir' },
  },
  {
    key: 'i do not understand',
    translations: { en: "I don't understand", hi: 'मुझे समझ नहीं आया', ta: 'எனக்கு புரியவில்லை', fr: 'Je ne comprends pas', es: 'No entiendo', de: 'Ich verstehe nicht' },
  },
  {
    key: 'can you help me',
    translations: { en: 'Can you help me?', hi: 'क्या आप मेरी मदद कर सकते हैं?', ta: 'நீங்கள் எனக்கு உதவ முடியுமா?', fr: "Pouvez-vous m'aider ?", es: '¿Puedes ayudarme?', de: 'Kannst du mir helfen?' },
  },
  {
    key: 'where is the bathroom',
    translations: { en: 'Where is the bathroom?', hi: 'शौचालय कहाँ है?', ta: 'கழிப்பறை எங்கே உள்ளது?', fr: 'Où sont les toilettes ?', es: '¿Dónde está el baño?', de: 'Wo ist die Toilette?' },
  },
  {
    key: 'how much does this cost',
    translations: { en: 'How much does this cost?', hi: 'इसकी कीमत क्या है?', ta: 'இதன் விலை என்ன?', fr: 'Combien ça coûte ?', es: '¿Cuánto cuesta esto?', de: 'Wie viel kostet das?' },
  },
  {
    key: 'i am hungry',
    translations: { en: 'I am hungry', hi: 'मुझे भूख लगी है', ta: 'எனக்கு பசிக்கிறது', fr: "J'ai faim", es: 'Tengo hambre', de: 'Ich habe Hunger' },
  },
  {
    key: 'i am thirsty',
    translations: { en: 'I am thirsty', hi: 'मुझे प्यास लगी है', ta: 'எனக்கு தாகமாக இருக்கிறது', fr: "J'ai soif", es: 'Tengo sed', de: 'Ich habe Durst' },
  },
  {
    key: 'water',
    translations: { en: 'Water', hi: 'पानी', ta: 'தண்ணீர்', fr: 'Eau', es: 'Agua', de: 'Wasser' },
  },
  {
    key: 'food',
    translations: { en: 'Food', hi: 'खाना', ta: 'உணவு', fr: 'Nourriture', es: 'Comida', de: 'Essen' },
  },
  {
    key: 'today',
    translations: { en: 'Today', hi: 'आज', ta: 'இன்று', fr: "Aujourd'hui", es: 'Hoy', de: 'Heute' },
  },
  {
    key: 'tomorrow',
    translations: { en: 'Tomorrow', hi: 'कल', ta: 'நாளை', fr: 'Demain', es: 'Mañana', de: 'Morgen' },
  },
  {
    key: 'yesterday',
    translations: { en: 'Yesterday', hi: 'बीता हुआ कल', ta: 'நேற்று', fr: 'Hier', es: 'Ayer', de: 'Gestern' },
  },
  {
    key: 'time',
    translations: { en: 'Time', hi: 'समय', ta: 'நேரம்', fr: 'Temps', es: 'Tiempo', de: 'Zeit' },
  },
  {
    key: 'what time is it',
    translations: { en: 'What time is it?', hi: 'अभी क्या समय हुआ है?', ta: 'இப்போது நேரம் என்ன?', fr: 'Quelle heure est-il ?', es: '¿Qué hora es?', de: 'Wie viel Uhr ist es?' },
  },
  {
    key: 'friend',
    translations: { en: 'Friend', hi: 'दोस्त', ta: 'நண்பன்', fr: 'Ami', es: 'Amigo', de: 'Freund' },
  },
  {
    key: 'family',
    translations: { en: 'Family', hi: 'परिवार', ta: 'குடும்பம்', fr: 'Famille', es: 'Familia', de: 'Familie' },
  },
  {
    key: 'house',
    translations: { en: 'House', hi: 'घर', ta: 'வீடு', fr: 'Maison', es: 'Casa', de: 'Haus' },
  },
  {
    key: 'school',
    translations: { en: 'School', hi: 'विद्यालय', ta: 'பள்ளி', fr: 'École', es: 'Escuela', de: 'Schule' },
  },
  {
    key: 'work',
    translations: { en: 'Work', hi: 'काम', ta: 'வேலை', fr: 'Travail', es: 'Trabajo', de: 'Arbeit' },
  },
  {
    key: 'congratulations',
    translations: { en: 'Congratulations', hi: 'बधाई हो', ta: 'வாழ்த்துக்கள்', fr: 'Félicitations', es: 'Felicidades', de: 'Glückwunsch' },
  },
  {
    key: 'happy birthday',
    translations: { en: 'Happy birthday', hi: 'जन्मदिन की शुभकामनाएं', ta: 'பிறந்தநாள் வாழ்த்துக்கள்', fr: 'Joyeux anniversaire', es: 'Feliz cumpleaños', de: 'Alles Gute zum Geburtstag' },
  },
  {
    key: 'welcome',
    translations: { en: 'Welcome', hi: 'स्वागत है', ta: 'வரவேற்பு', fr: 'Bienvenue', es: 'Bienvenido', de: 'Willkommen' },
  },
  {
    key: 'i am sorry for being late',
    translations: { en: 'I am sorry for being late', hi: 'देर से आने के लिए माफ़ करें', ta: 'தாமதமாக வந்ததற்கு வருந்துகிறேன்', fr: "Je suis désolé d'être en retard", es: 'Siento llegar tarde', de: 'Es tut mir leid, dass ich spät bin' },
  },
  {
    key: 'have a nice day',
    translations: { en: 'Have a nice day', hi: 'आपका दिन शुभ हो', ta: 'நல்ல நாளாக இருக்கட்டும்', fr: 'Passez une bonne journée', es: 'Que tengas un buen día', de: 'Einen schönen Tag noch' },
  },
  {
    key: 'i need a doctor',
    translations: { en: 'I need a doctor', hi: 'मुझे डॉक्टर की ज़रूरत है', ta: 'எனக்கு மருத்துவர் தேவை', fr: "J'ai besoin d'un médecin", es: 'Necesito un médico', de: 'Ich brauche einen Arzt' },
  },
  {
    key: 'call the police',
    translations: { en: 'Call the police', hi: 'पुलिस को बुलाओ', ta: 'காவல்துறையை அழைக்கவும்', fr: 'Appelez la police', es: 'Llama a la policía', de: 'Rufen Sie die Polizei' },
  },
  {
    key: 'i am learning a new language',
    translations: { en: 'I am learning a new language', hi: 'मैं एक नई भाषा सीख रहा हूँ', ta: 'நான் ஒரு புதிய மொழியைக் கற்றுக்கொண்டிருக்கிறேன்', fr: "J'apprends une nouvelle langue", es: 'Estoy aprendiendo un nuevo idioma', de: 'Ich lerne eine neue Sprache' },
  },
];
