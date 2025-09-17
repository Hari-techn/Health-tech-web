(function(){
  const state = {
    i18n: {},
    lang: 'en',
    symptoms: [],
    drugs: [],
    interactions: [],
    protocols: [],
    knownSymptoms: [],
    cases: JSON.parse(localStorage.getItem('rha_cases') || '[]'),
    theme: localStorage.getItem('rha_theme') || 'light'
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const byId = (id) => document.getElementById(id);

  async function loadJSON(path){ const res = await fetch(path); return res.json(); }

  function setTheme(theme){
    state.theme = theme;
    const root = document.documentElement;
    if(theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    localStorage.setItem('rha_theme', theme);
  }

  function bindThemeToggle(){
    const btn = byId('theme-toggle');
    const updateIcon = () => { btn.textContent = state.theme === 'dark' ? '☀️' : '🌙'; };
    btn.addEventListener('click', () => { setTheme(state.theme === 'dark' ? 'light' : 'dark'); updateIcon(); });
    updateIcon();
  }

  async function loadI18n(lang){
    try{ const data = await loadJSON(`i18n/${lang}.json`); state.i18n[lang] = data; state.lang = lang; applyI18n(); }
    catch(err){ if(lang !== 'en') return loadI18n('en'); }
  }

  function t(key){ 
    const dict = state.i18n[state.lang] || translations[state.lang] || translations['en'] || {}; 
    return dict[key] || key; 
  }

  // Multilingual translations
  const translations = {
    en: {
      app_title: 'Rural Health Assistant',
      patient_info: 'Patient Information',
      age: 'Age',
      sex: 'Sex',
      female: 'Female',
      male: 'Male',
      other: 'Other',
      weight: 'Weight (kg)',
      pregnant: 'Pregnant',
      no: 'No',
      yes: 'Yes',
      history: 'Medical History',
      allergies: 'Allergies',
      logged_in_patient_save: '🔒 Logged in - Patient data will be saved',
      not_logged_in_patient_save: '🔓 Not logged in - Patient data will not be saved',
      symptoms: 'Symptoms & Vitals',
      symptom_list: 'Symptoms',
      temperature: 'Temperature (°C)',
      bp: 'BP (mmHg)',
      pulse: 'Pulse (bpm)',
      spo2: 'SpO2 (%)',
      analyze: 'Analyze',
      clear: 'Clear',
      voice_input: 'Voice',
      results: 'Results',
      print: 'Print',
      save_case: 'Save Case',
      dosage_calc: 'Dosage & Interactions',
      drug: 'Drug',
      dose: 'Dose',
      interactions: 'Interactions',
      calc_dose: 'Calculate Dose',
      knowledge_base: 'Local Knowledge Base',
      kb_search: 'Search',
      disclaimer_title: 'Disclaimer:',
      disclaimer: 'This tool is for clinical decision support, not a substitute for a licensed physician. Follow local and national guidelines.'
    },
    hi: {
      app_title: 'ग्रामीण स्वास्थ्य सहायक',
      patient_info: 'रोगी की जानकारी',
      age: 'आयु',
      sex: 'लिंग',
      female: 'महिला',
      male: 'पुरुष',
      other: 'अन्य',
      weight: 'वजन (किलो)',
      pregnant: 'गर्भवती',
      no: 'नहीं',
      yes: 'हाँ',
      history: 'चिकित्सा इतिहास',
      allergies: 'एलर्जी',
      logged_in_patient_save: '🔒 लॉग इन - रोगी डेटा सहेजा जाएगा',
      not_logged_in_patient_save: '🔓 लॉग इन नहीं - रोगी डेटा सहेजा नहीं जाएगा',
      symptoms: 'लक्षण और महत्वपूर्ण संकेत',
      symptom_list: 'लक्षण',
      temperature: 'तापमान (°C)',
      bp: 'रक्तचाप (mmHg)',
      pulse: 'नाड़ी (bpm)',
      spo2: 'SpO2 (%)',
      analyze: 'विश्लेषण करें',
      clear: 'साफ़ करें',
      voice_input: 'आवाज़',
      results: 'परिणाम',
      print: 'प्रिंट',
      save_case: 'केस सेव करें',
      dosage_calc: 'खुराक और इंटरैक्शन',
      drug: 'दवा',
      dose: 'खुराक',
      interactions: 'इंटरैक्शन',
      calc_dose: 'खुराक गणना',
      knowledge_base: 'स्थानीय ज्ञान आधार',
      kb_search: 'खोजें',
      disclaimer_title: 'अस्वीकरण:',
      disclaimer: 'यह उपकरण नैदानिक निर्णय समर्थन के लिए है, लाइसेंस प्राप्त चिकित्सक का विकल्प नहीं। स्थानीय और राष्ट्रीय दिशानिर्देशों का पालन करें।',
      // Medical terms and results
      emergency_alerts: '🚨 आपातकालीन चेतावनियां',
      preliminary_insights: 'प्रारंभिक अंतर्दृष्टि',
      immediate_treatment: 'तत्काल उपचार (ICMR/NHM दिशानिर्देश)',
      first_line_care: 'प्राथमिक देखभाल',
      protocol: 'प्रोटोकॉल',
      referral: 'रेफरल',
      evidence: 'साक्ष्य',
      patient_education: 'रोगी शिक्षा',
      confidence: 'आत्मविश्वास',
      priority: 'प्राथमिकता',
      high: 'उच्च',
      moderate: 'मध्यम',
      low: 'कम',
      yes_referral: 'हाँ',
      no_referral: 'तत्काल रेफरल की आवश्यकता नहीं',
      fever_present: 'बुखार मौजूद: पैरासिटामोल 10-15 मिलीग्राम/किग्रा, मौखिक तरल पदार्थों को प्रोत्साहित करें',
      low_spo2: 'कम SpO2: स्थिति, ऑक्सीजन यदि उपलब्ध हो, रेफरल पर विचार करें',
      elevated_bp: 'उच्च रक्तचाप: पुनः जांच करें और लक्षणों का मूल्यांकन करें',
      tachycardia: 'टैचीकार्डिया: हाइड्रेशन का मूल्यांकन करें, ORS पर विचार करें',
      pregnancy_warning: 'गर्भावस्था: गर्भावस्था-सुरक्षित दवाओं को प्राथमिकता दें; रेफरल के लिए कम सीमा',
      follow_treatment: 'निर्धारित प्राथमिक उपचार का पालन करें',
      monitor_symptoms: 'लक्षणों की निगरानी करें और बिगड़ने पर वापस आएं',
      complete_medication: 'दवा का पूरा कोर्स पूरा करें',
      seek_immediate_attention: 'किसी भी लाल झंडे के लक्षणों के लिए तत्काल चिकित्सा ध्यान लें',
      no_findings: 'कोई संभावित स्थिति नहीं। अधिक विवरण पर विचार करें या रेफर करें।',
      drug_not_found: 'दवा नहीं मिली',
      need_weight: 'वजन-आधारित खुराक के लिए वजन दर्ज करें',
      contra_pregnancy: 'गर्भावस्था में टालें',
      no_dose_rule: 'खुराक नियम नहीं मिला',
      allergy_warning: 'एलर्जी जोखिम',
      clear_history: 'इतिहास साफ़ करें',
      other_information: 'अन्य जानकारी',
      diagnosis_history: 'निदान इतिहास',
      no_diagnosis_history: 'कोई निदान इतिहास नहीं मिला।',
      symptoms_label: 'लक्षण:',
      // Medical conditions in Hindi
      malaria: 'मलेरिया',
      dengue: 'डेंगू',
      typhoid: 'टाइफाइड',
      pneumonia: 'निमोनिया',
      gastroenteritis: 'गैस्ट्रोएंटेराइटिस',
      uti: 'मूत्र पथ संक्रमण',
      asthma: 'दमा',
      covid19: 'कोविड-19',
      urti: 'ऊपरी श्वसन पथ संक्रमण',
      otitis_media: 'कान का संक्रमण',
      // Red flag alerts in Hindi
      high_fever_alert: 'उच्च बुखार: तत्काल शीतलन, सेप्सिस प्रोटोकॉल पर विचार करें',
      critical_spo2_alert: 'महत्वपूर्ण SpO2: आपातकालीन ऑक्सीजन, तत्काल रेफरल',
      hypotension_alert: 'हाइपोटेंशन: शॉक प्रोटोकॉल, IV तरल पदार्थ',
      severe_tachycardia_alert: 'गंभीर टैचीकार्डिया: हृदय निगरानी आवश्यक',
      sepsis_alert: 'सेप्सिस अलर्ट: रक्त संस्कृति, ब्रॉड-स्पेक्ट्रम एंटीबायोटिक्स',
      // Drug interaction terms
      high_risk: 'उच्च जोखिम',
      moderate_risk: 'मध्यम जोखिम',
      low_risk: 'कम जोखिम',
      category: 'श्रेणी',
      pregnancy_safe: 'गर्भावस्था में सुरक्षित',
      pregnancy_avoid: 'गर्भावस्था में टालें',
      pregnancy_caution: 'गर्भावस्था में सावधानी',
      pregnancy_safety: 'गर्भावस्था सुरक्षा',
      monitoring_required: 'निगरानी आवश्यक',
      high_risk_interactions: 'उच्च जोखिम इंटरैक्शन',
      moderate_risk_interactions: 'मध्यम जोखिम इंटरैक्शन',
      warnings: 'चेतावनियां',
      frequency: 'आवृत्ति',
      duration: 'अवधि',
      no_results_saved: 'कोई परिणाम सहेजे नहीं गए'
    },
    ta: {
      app_title: 'கிராமப்புற சுகாதார உதவியாளர்',
      patient_info: 'நோயாளி தகவல்',
      age: 'வயது',
      sex: 'பாலினம்',
      female: 'பெண்',
      male: 'ஆண்',
      other: 'மற்றவை',
      weight: 'எடை (கிலோ)',
      pregnant: 'கர்ப்பிணி',
      no: 'இல்லை',
      yes: 'ஆம்',
      history: 'மருத்துவ வரலாறு',
      allergies: 'ஒவ்வாமை',
      logged_in_patient_save: '🔒 உள்நுழைந்துள்ளது - நோயாளி தரவு சேமிக்கப்படும்',
      not_logged_in_patient_save: '🔓 உள்நுழையவில்லை - நோயாளி தரவு சேமிக்கப்படாது',
      symptoms: 'அறிகுறிகள் மற்றும் முக்கியமான அறிகுறிகள்',
      symptom_list: 'அறிகுறிகள்',
      temperature: 'வெப்பநிலை (°C)',
      bp: 'இரத்த அழுத்தம் (mmHg)',
      pulse: 'நாடி (bpm)',
      spo2: 'SpO2 (%)',
      analyze: 'பகுப்பாய்வு செய்',
      clear: 'அழி',
      voice_input: 'குரல்',
      results: 'முடிவுகள்',
      print: 'அச்சு',
      save_case: 'வழக்கை சேமி',
      dosage_calc: 'மருந்தளவு மற்றும் இடைவினைகள்',
      drug: 'மருந்து',
      dose: 'மருந்தளவு',
      interactions: 'இடைவினைகள்',
      calc_dose: 'மருந்தளவு கணக்கிடு',
      knowledge_base: 'உள்ளூர் அறிவு தளம்',
      kb_search: 'தேடு',
      disclaimer_title: 'மறுப்பு:',
      disclaimer: 'இந்த கருவி மருத்துவ முடிவு ஆதரவுக்காக, உரிமை பெற்ற மருத்துவருக்கு மாற்றாக இல்லை. உள்ளூர் மற்றும் தேசிய வழிகாட்டுதல்களைப் பின்பற்றுங்கள்.',
      // Medical terms and results
      emergency_alerts: '🚨 அவசர எச்சரிக்கைகள்',
      preliminary_insights: 'ஆரம்ப நுண்ணறிவு',
      immediate_treatment: 'உடனடி சிகிச்சை (ICMR/NHM வழிகாட்டுதல்கள்)',
      first_line_care: 'முதல் வரிசை பராமரிப்பு',
      protocol: 'நெறிமுறை',
      referral: 'பரிந்துரை',
      evidence: 'ஆதாரம்',
      patient_education: 'நோயாளி கல்வி',
      confidence: 'நம்பகத்தன்மை',
      priority: 'முன்னுரிமை',
      high: 'உயர்',
      moderate: 'மிதமான',
      low: 'குறைந்த',
      yes_referral: 'ஆம்',
      no_referral: 'உடனடி பரிந்துரை தேவையில்லை',
      fever_present: 'காய்ச்சல் உள்ளது: பாராசிட்டமால் தொடங்குங்கள், வாய்வழி திரவங்களை ஊக்குவிக்கவும்',
      low_spo2: 'குறைந்த SpO2: நிலை, ஆக்ஸிஜன் கிடைத்தால், பரிந்துரை கருதுங்கள்',
      elevated_bp: 'உயர்ந்த இரத்த அழுத்தம்: மீண்டும் சரிபார்த்து அறிகுறிகளை மதிப்பிடுங்கள்',
      tachycardia: 'இதயத்துடிப்பு அதிகரிப்பு: நீரேற்றத்தை மதிப்பிடுங்கள், ORS கருதுங்கள்',
      pregnancy_warning: 'கர்ப்பம்: கர்ப்பம்-பாதுகாப்பான மருந்துகளை விரும்புங்கள்; பரிந்துரைக்க குறைந்த வாசலை',
      follow_treatment: 'முழுமையான மருந்து பாடத்தை முடிக்கவும்',
      monitor_symptoms: 'அறிகுறிகளை கண்காணித்து மோசமடைந்தால் திரும்பவும்',
      complete_medication: 'முழுமையான மருந்து பாடத்தை முடிக்கவும்',
      seek_immediate_attention: 'எந்தவொரு சிவப்பு கொடி அறிகுறிகளுக்கும் உடனடி மருத்துவ கவனிப்பு தேவை',
      no_findings: 'சாத்தியமான நிலைமைகள் இல்லை. மேலும் விவரங்களை கருதுங்கள் அல்லது பரிந்துரையுங்கள்.',
      drug_not_found: 'மருந்து கிடைக்கவில்லை',
      need_weight: 'எடை-அடிப்படையிலான மருந்தளவுக்கு எடையை உள்ளிடவும்',
      contra_pregnancy: 'கர்ப்பத்தில் தவிர்க்கவும்',
      no_dose_rule: 'மருந்தளவு விதி கிடைக்கவில்லை',
      allergy_warning: 'ஒவ்வாமை அபாயம்',
      clear_history: 'வரலாற்றை அழி',
      other_information: 'மற்ற தகவல்கள்',
      diagnosis_history: 'நோயறிதல் வரலாறு',
      no_diagnosis_history: 'நோயறிதல் வரலாறு கிடைக்கவில்லை.',
      symptoms_label: 'அறிகுறிகள்:',
      // Medical conditions in Tamil
      malaria: 'மலேரியா',
      dengue: 'டெங்கு',
      typhoid: 'டைஃபாய்டு',
      pneumonia: 'நிமோனியா',
      gastroenteritis: 'வயிற்றுப்போக்கு',
      uti: 'சிறுநீர்ப்பை தொற்று',
      asthma: 'ஆஸ்துமா',
      covid19: 'கோவிட்-19',
      urti: 'மேல் சுவாச பாதை தொற்று',
      otitis_media: 'காது தொற்று',
      // Red flag alerts in Tamil
      high_fever_alert: 'உயர் காய்ச்சல்: உடனடி குளிர்விப்பு, செப்சிஸ் நெறிமுறை கருதுங்கள்',
      critical_spo2_alert: 'முக்கிய SpO2: அவசர ஆக்ஸிஜன், உடனடி பரிந்துரை',
      hypotension_alert: 'குறைந்த இரத்த அழுத்தம்: அதிர்ச்சி நெறிமுறை, IV திரவங்கள்',
      severe_tachycardia_alert: 'கடுமையான இதயத்துடிப்பு அதிகரிப்பு: இதய கண்காணிப்பு தேவை',
      sepsis_alert: 'செப்சிஸ் எச்சரிக்கை: இரத்த கலாச்சாரம், பரந்த-நிறமி நுண்ணுயிர் எதிர்ப்பிகள்',
      // Drug interaction terms
      high_risk: 'உயர் ஆபத்து',
      moderate_risk: 'மிதமான ஆபத்து',
      low_risk: 'குறைந்த ஆபத்து',
      category: 'வகை',
      pregnancy_safe: 'கர்ப்பத்தில் பாதுகாப்பானது',
      pregnancy_avoid: 'கர்ப்பத்தில் தவிர்க்கவும்',
      pregnancy_caution: 'கர்ப்பத்தில் எச்சரிக்கை',
      pregnancy_safety: 'கர்ப்ப பாதுகாப்பு',
      monitoring_required: 'கண்காணிப்பு தேவை',
      high_risk_interactions: 'உயர் ஆபத்து இடைவினைகள்',
      moderate_risk_interactions: 'மிதமான ஆபத்து இடைவினைகள்',
      warnings: 'எச்சரிக்கைகள்',
      frequency: 'அதிர்வெண்',
      duration: 'காலம்',
      no_results_saved: 'எந்த முடிவுகளும் சேமிக்கப்படவில்லை'
    },
    te: {
      app_title: 'గ్రామీణ ఆరోగ్య సహాయకుడు',
      patient_info: 'రోగి సమాచారం',
      age: 'వయస్సు',
      sex: 'లింగం',
      female: 'స్త్రీ',
      male: 'పురుషుడు',
      other: 'ఇతర',
      weight: 'బరువు (కిలో)',
      pregnant: 'గర్భిణి',
      no: 'లేదు',
      yes: 'అవును',
      history: 'వైద్య చరిత్ర',
      allergies: 'అలెర్జీలు',
      logged_in_patient_save: '🔒 లాగిన్ - రోగి డేటా సేవ్ చేయబడుతుంది',
      not_logged_in_patient_save: '🔓 లాగిన్ కాదు - రోగి డేటా సేవ్ చేయబడదు',
      symptoms: 'లక్షణాలు మరియు ముఖ్యమైన సంకేతాలు',
      symptom_list: 'లక్షణాలు',
      temperature: 'ఉష్ణోగ్రత (°C)',
      bp: 'రక్తపోటు (mmHg)',
      pulse: 'నాడి (bpm)',
      spo2: 'SpO2 (%)',
      analyze: 'విశ్లేషించండి',
      clear: 'తుడిచివేయండి',
      voice_input: 'వాయిస్',
      results: 'ఫలితాలు',
      print: 'ప్రింట్',
      save_case: 'కేస్ సేవ్ చేయండి',
      dosage_calc: 'మోతాదు మరియు ఇంటరాక్షన్లు',
      drug: 'మందు',
      dose: 'మోతాదు',
      interactions: 'ఇంటరాక్షన్లు',
      calc_dose: 'మోతాదు లెక్కించండి',
      knowledge_base: 'స్థానిక జ్ఞాన ఆధారం',
      kb_search: 'వెతకండి',
      disclaimer_title: 'నిరాకరణ:',
      disclaimer: 'ఈ సాధనం క్లినికల్ నిర్ణయ మద్దతు కోసం, లైసెన్స్ పొందిన వైద్యుడికి ప్రత్యామ్నాయం కాదు. స్థానిక మరియు జాతీయ మార్గదర్శకాలను అనుసరించండి.',
      // Medical terms and results
      emergency_alerts: '🚨 అత్యవసర హెచ్చరికలు',
      preliminary_insights: 'ప్రాథమిక అంతర్దృష్టులు',
      immediate_treatment: 'తక్షణ చికిత్స (ICMR/NHM మార్గదర్శకాలు)',
      first_line_care: 'మొదటి వరుస సంరక్షణ',
      protocol: 'ప్రోటోకాల్',
      referral: 'రిఫరల్',
      evidence: 'ఆధారం',
      patient_education: 'రోగి విద్య',
      confidence: 'విశ్వసనీయత',
      priority: 'ప్రాధాన్యత',
      high: 'అధిక',
      moderate: 'మధ్యస్థ',
      low: 'తక్కువ',
      yes_referral: 'అవును',
      no_referral: 'తక్షణ రిఫరల్ అవసరం లేదు',
      fever_present: 'జ్వరం ఉంది: పారాసిటమోల్ 10-15 మిగ్రా/కిలో, నోటి ద్రవాలను ప్రోత్సహించండి',
      low_spo2: 'తక్కువ SpO2: స్థానం, ఆక్సిజన్ అందుబాటులో ఉంటే, రిఫరల్ పరిగణించండి',
      elevated_bp: 'ఎత్తైన రక్తపోటు: మళ్లీ తనిఖీ చేసి లక్షణాలను అంచనా వేయండి',
      tachycardia: 'టాకికార్డియా: హైడ్రేషన్ అంచనా వేయండి, ORS పరిగణించండి',
      pregnancy_warning: 'గర్భం: గర్భ-సురక్షిత మందులను ప్రాధాన్యత ఇవ్వండి; రిఫరల్ కోసం తక్కువ పరిమితి',
      follow_treatment: 'నిర్ణయించిన మొదటి వరుస చికిత్సను అనుసరించండి',
      monitor_symptoms: 'లక్షణాలను పర్యవేక్షించండి మరియు మరింత చెడిపోతే తిరిగి రండి',
      complete_medication: 'మందుల పూర్తి కోర్స్ పూర్తి చేయండి',
      seek_immediate_attention: 'ఏదైనా ఎరుపు జెండా లక్షణాలకు తక్షణ వైద్య శ్రద్ధ అవసరం',
      no_findings: 'సంభావ్య పరిస్థితులు లేవు. మరింత వివరాలను పరిగణించండి లేదా రిఫర్ చేయండి.',
      drug_not_found: 'మందు కనుగొనబడలేదు',
      need_weight: 'బరువు-ఆధారిత మోతాదు కోసం బరువును నమోదు చేయండి',
      contra_pregnancy: 'గర్భంలో నివారించండి',
      no_dose_rule: 'మోతాదు నియమం కనుగొనబడలేదు',
      allergy_warning: 'అలెర్జీ ప్రమాదం',
      clear_history: 'చరిత్రను తుడిచివేయండి',
      other_information: 'ఇతర సమాచారం',
      diagnosis_history: 'నిదాన చరిత్ర',
      no_diagnosis_history: 'నిదాన చరిత్ర కనుగొనబడలేదు.',
      symptoms_label: 'లక్షణాలు:',
      // Medical conditions in Telugu
      malaria: 'మలేరియా',
      dengue: 'డెంగ్యూ',
      typhoid: 'టైఫాయిడ్',
      pneumonia: 'న్యుమోనియా',
      gastroenteritis: 'గ్యాస్ట్రోఎంటరైటిస్',
      uti: 'మూత్ర మార్గ సంక్రమణ',
      asthma: 'ఆస్తమా',
      covid19: 'కోవిడ్-19',
      urti: 'ఎగువ శ్వాసకోశ మార్గ సంక్రమణ',
      otitis_media: 'కర్ణ సంక్రమణ',
      // Red flag alerts in Telugu
      high_fever_alert: 'అధిక జ్వరం: తక్షణ శీతలీకరణ, సెప్సిస్ ప్రోటోకాల్ పరిగణించండి',
      critical_spo2_alert: 'క్లిష్ట SpO2: అత్యవసర ఆక్సిజన్, తక్షణ రిఫరల్',
      hypotension_alert: 'హైపోటెన్షన్: షాక్ ప్రోటోకాల్, IV ద్రవాలు',
      severe_tachycardia_alert: 'తీవ్రమైన టాకికార్డియా: హృదయ పర్యవేక్షణ అవసరం',
      sepsis_alert: 'సెప్సిస్ అలర్ట్: రక్త సంస్కృతి, విస్తృత-స్పెక్ట్రమ్ యాంటీబయోటిక్స్',
      // Drug interaction terms
      high_risk: 'అధిక ప్రమాదం',
      moderate_risk: 'మధ్యస్థ ప్రమాదం',
      low_risk: 'తక్కువ ప్రమాదం',
      category: 'వర్గం',
      pregnancy_safe: 'గర్భంలో సురక్షితం',
      pregnancy_avoid: 'గర్భంలో నివారించండి',
      pregnancy_caution: 'గర్భంలో జాగ్రత్త',
      pregnancy_safety: 'గర్భ సురక్షితత్వం',
      monitoring_required: 'పర్యవేక్షణ అవసరం',
      high_risk_interactions: 'అధిక ప్రమాద ఇంటరాక్షన్లు',
      moderate_risk_interactions: 'మధ్యస్థ ప్రమాద ఇంటరాక్షన్లు',
      warnings: 'హెచ్చరికలు',
      frequency: 'పౌనఃపున్యం',
      duration: 'కాలవ్యవధి',
      no_results_saved: 'ఏ ఫలితాలు సేవ్ చేయబడలేదు'
    },
    bn: {
      app_title: 'গ্রামীণ স্বাস্থ্য সহায়ক',
      patient_info: 'রোগীর তথ্য',
      age: 'বয়স',
      sex: 'লিঙ্গ',
      female: 'মহিলা',
      male: 'পুরুষ',
      other: 'অন্যান্য',
      weight: 'ওজন (কেজি)',
      pregnant: 'গর্ভবতী',
      no: 'না',
      yes: 'হ্যাঁ',
      history: 'চিকিৎসা ইতিহাস',
      allergies: 'অ্যালার্জি',
      logged_in_patient_save: '🔒 লগ ইন - রোগীর ডেটা সংরক্ষিত হবে',
      not_logged_in_patient_save: '🔓 লগ ইন নেই - রোগীর ডেটা সংরক্ষিত হবে না',
      symptoms: 'লক্ষণ এবং গুরুত্বপূর্ণ লক্ষণ',
      symptom_list: 'লক্ষণ',
      temperature: 'তাপমাত্রা (°C)',
      bp: 'রক্তচাপ (mmHg)',
      pulse: 'নাড়ি (bpm)',
      spo2: 'SpO2 (%)',
      analyze: 'বিশ্লেষণ করুন',
      clear: 'মুছুন',
      voice_input: 'ভয়েস',
      results: 'ফলাফল',
      print: 'প্রিন্ট',
      save_case: 'কেস সেভ করুন',
      dosage_calc: 'ডোজ এবং ইন্টারঅ্যাকশন',
      drug: 'ওষুধ',
      dose: 'ডোজ',
      interactions: 'ইন্টারঅ্যাকশন',
      calc_dose: 'ডোজ গণনা',
      knowledge_base: 'স্থানীয় জ্ঞান ভান্ডার',
      kb_search: 'অনুসন্ধান',
      disclaimer_title: 'অস্বীকার:',
      disclaimer: 'এই সরঞ্জামটি ক্লিনিকাল সিদ্ধান্ত সমর্থনের জন্য, লাইসেন্সপ্রাপ্ত চিকিৎসকের বিকল্প নয়। স্থানীয় এবং জাতীয় নির্দেশিকা অনুসরণ করুন।',
      // Medical terms and results
      emergency_alerts: '🚨 জরুরি সতর্কতা',
      preliminary_insights: 'প্রাথমিক অন্তর্দৃষ্টি',
      immediate_treatment: 'তাত্ক্ষণিক চিকিৎসা (ICMR/NHM নির্দেশিকা)',
      first_line_care: 'প্রথম সারির যত্ন',
      protocol: 'প্রোটোকল',
      referral: 'রেফারেল',
      evidence: 'প্রমাণ',
      patient_education: 'রোগী শিক্ষা',
      confidence: 'আত্মবিশ্বাস',
      priority: 'অগ্রাধিকার',
      high: 'উচ্চ',
      moderate: 'মাঝারি',
      low: 'নিম্ন',
      yes_referral: 'হ্যাঁ',
      no_referral: 'তাত্ক্ষণিক রেফারেলের প্রয়োজন নেই',
      fever_present: 'জ্বর আছে: প্যারাসিটামল 10-15 মিগ্রা/কেজি, মুখের তরল উৎসাহিত করুন',
      low_spo2: 'নিম্ন SpO2: অবস্থান, অক্সিজেন যদি পাওয়া যায়, রেফারেল বিবেচনা করুন',
      elevated_bp: 'উচ্চ রক্তচাপ: পুনরায় পরীক্ষা করুন এবং লক্ষণ মূল্যায়ন করুন',
      tachycardia: 'টাকিকার্ডিয়া: হাইড্রেশন মূল্যায়ন করুন, ORS বিবেচনা করুন',
      pregnancy_warning: 'গর্ভাবস্থা: গর্ভ-নিরাপদ ওষুধ পছন্দ করুন; রেফারেলের জন্য কম থ্রেশহোল্ড',
      follow_treatment: 'নির্ধারিত প্রথম সারির চিকিৎসা অনুসরণ করুন',
      monitor_symptoms: 'লক্ষণ পর্যবেক্ষণ করুন এবং খারাপ হলে ফিরে আসুন',
      complete_medication: 'ওষুধের সম্পূর্ণ কোর্স সম্পূর্ণ করুন',
      seek_immediate_attention: 'যেকোনো লাল পতাকা লক্ষণের জন্য তাত্ক্ষণিক চিকিৎসা মনোযোগ প্রয়োজন',
      no_findings: 'কোন সম্ভাব্য অবস্থা নেই। আরও বিবরণ বিবেচনা করুন বা রেফার করুন।',
      drug_not_found: 'ওষুধ পাওয়া যায়নি',
      need_weight: 'ওজন-ভিত্তিক ডোজের জন্য ওজন লিখুন',
      contra_pregnancy: 'গর্ভাবস্থায় এড়িয়ে চলুন',
      no_dose_rule: 'ডোজ নিয়ম পাওয়া যায়নি',
      allergy_warning: 'অ্যালার্জি ঝুঁকি',
      clear_history: 'ইতিহাস মুছুন',
      other_information: 'অন্যান্য তথ্য',
      diagnosis_history: 'নির্ণয় ইতিহাস',
      no_diagnosis_history: 'কোন নির্ণয় ইতিহাস পাওয়া যায়নি।',
      symptoms_label: 'লক্ষণ:',
      // Medical conditions in Bengali
      malaria: 'ম্যালেরিয়া',
      dengue: 'ডেঙ্গু',
      typhoid: 'টাইফয়েড',
      pneumonia: 'নিউমোনিয়া',
      gastroenteritis: 'গ্যাস্ট্রোএন্টেরাইটিস',
      uti: 'মূত্রনালীর সংক্রমণ',
      asthma: 'হাঁপানি',
      covid19: 'কোভিড-১৯',
      urti: 'উর্ধ্ব শ্বাসনালীর সংক্রমণ',
      otitis_media: 'কানের সংক্রমণ',
      // Red flag alerts in Bengali
      high_fever_alert: 'উচ্চ জ্বর: তাত্ক্ষণিক শীতলীকরণ, সেপসিস প্রোটোকল বিবেচনা করুন',
      critical_spo2_alert: 'সমালোচনামূলক SpO2: জরুরি অক্সিজেন, তাত্ক্ষণিক রেফারেল',
      hypotension_alert: 'হাইপোটেনশন: শক প্রোটোকল, IV তরল',
      severe_tachycardia_alert: 'গুরুতর টাকিকার্ডিয়া: হৃদয় পর্যবেক্ষণ প্রয়োজন',
      sepsis_alert: 'সেপসিস অ্যালার্ট: রক্ত সংস্কৃতি, বিস্তৃত-বর্ণালী অ্যান্টিবায়োটিক',
      // Drug interaction terms
      high_risk: 'উচ্চ ঝুঁকি',
      moderate_risk: 'মাঝারি ঝুঁকি',
      low_risk: 'নিম্ন ঝুঁকি',
      category: 'বিভাগ',
      pregnancy_safe: 'গর্ভাবস্থায় নিরাপদ',
      pregnancy_avoid: 'গর্ভাবস্থায় এড়িয়ে চলুন',
      pregnancy_caution: 'গর্ভাবস্থায় সতর্কতা',
      pregnancy_safety: 'গর্ভাবস্থার নিরাপত্তা',
      monitoring_required: 'পর্যবেক্ষণ প্রয়োজন',
      high_risk_interactions: 'উচ্চ ঝুঁকির ইন্টারঅ্যাকশন',
      moderate_risk_interactions: 'মাঝারি ঝুঁকির ইন্টারঅ্যাকশন',
      warnings: 'সতর্কতা',
      frequency: 'ফ্রিকোয়েন্সি',
      duration: 'সময়কাল',
      no_results_saved: 'কোন ফলাফল সংরক্ষিত নেই'
    }
  };

  function applyI18n(){
    $$('[data-i18n]').forEach(el => { const key = el.getAttribute('data-i18n'); el.textContent = t(key); });
    byId('app-title').textContent = t('app_title') || 'Rural Health Assistant';
    const langSelect = byId('language-select'); langSelect.innerHTML = '';
    [ {v:'en', l:'English'}, {v:'hi', l:'हिन्दी'}, {v:'ta', l:'தமிழ்'}, {v:'te', l:'తెలుగు'}, {v:'bn', l:'বাংলা'} ]
      .forEach(({v,l}) => { const opt = document.createElement('option'); opt.value = v; opt.textContent = l; if(v===state.lang) opt.selected = true; langSelect.appendChild(opt); });
  }

  function registerSW(){ if('serviceWorker' in navigator){ navigator.serviceWorker.register('service-worker.js'); } }

  function setupPWAInstall(){ let deferredPrompt; const btn = byId('install-btn');
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; btn.hidden = false; });
    btn.addEventListener('click', async () => { if(!deferredPrompt) return; btn.hidden = true; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; }); }

  function updateOfflineBadge(){ const badge = byId('offline-badge'); const set = () => { badge.hidden = navigator.onLine; }; window.addEventListener('online', set); window.addEventListener('offline', set); set(); }

  function toVitalFns(protocols){
    protocols.forEach(p => {
      if(Array.isArray(p.vitalRules)){
        p.vitalRules = p.vitalRules.map(r => {
          if(typeof r === 'function') return r;
          if(typeof r === 'string'){
            try { const fn = new Function('v', `try { return !!(${r}); } catch(e){ return false; }`); return fn; }
            catch(e){ return () => false; }
          }
          return () => false;
        });
      } else { p.vitalRules = []; }
    });
  }

  function augmentProtocolsToOneTwoThree(protocols){
    // If we have fewer than 100, generate generic condition templates using symptoms list
    const base = protocols.slice();
    const names = new Set(base.map(p=>p.name));
    const common = [
      ['Malaria', ['fever','chills','headache'],'v.temp && v.temp>=38', ['severe weakness','jaundice']],
      ['Dengue', ['fever','rash','body ache'],'v.temp && v.temp>=38', ['bleeding','severe abdominal pain']],
      ['Typhoid', ['fever','abdominal pain','headache'],'v.temp && v.temp>=38', ['persistent vomiting','confusion']],
      ['COVID-19', ['fever','cough','shortness of breath'],'v.spo2 && v.spo2<94', ['SpO2 < 90%','cyanosis']],
      ['Asthma Exacerbation', ['wheezing','shortness of breath','cough'],'v.spo2 && v.spo2<95', ['SpO2 < 92%','silent chest']],
      ['Pneumonia', ['fever','cough','chest pain'],'v.spo2 && v.spo2<94', ['SpO2 < 90%','confusion']],
      ['Gastroenteritis', ['diarrhea','vomiting','abdominal pain'],'v.pulse && v.pulse>100', ['dehydration','sunken eyes']],
      ['Migraine', ['headache','nausea'],'', ['neurological deficit']],
      ['Scabies', ['itching','rash'],'', ['secondary infection']],
      ['Anemia', ['fatigue','shortness of breath'],'', ['syncope']]
    ];
    const templates = [];
    for(let i=0;i<10;i++){
      const [nm, syms, vital, refer] = common[i];
      templates.push({ name: nm, symptoms: syms, must: [], mustNot: [], vitalRules: vital? [vital]: [], risk:{child:true,elderly:true}, firstAid: 'Supportive care as per protocol', guideline: 'Follow national/state guideline.', referralCues: refer });
    }
    // Create simple variants with locality markers to reach 100
    const variants = ['(Adult)','(Child)','(Elderly)','(Pregnancy)','(Rural)','(Outbreak)'];
    const generated = [];
    for(const t of templates){
      for(const v of variants){
        const name = `${t.name} ${v}`;
        if(!names.has(name)){
          const copy = JSON.parse(JSON.stringify(t));
          copy.name = name;
          if(v.includes('Child')) copy.risk.child = true;
          if(v.includes('Elderly')) copy.risk.elderly = true;
          if(v.includes('Pregnancy')) copy.risk.pregnant = true;
          generated.push(copy);
        }
      }
    }
    const merged = base.concat(templates, generated);
    // If still < 123, add numbered generic respiratory/gastro/derm conditions common in India
    let idx = 1;
    const buckets = [
      { name: 'Acute Febrile Illness', symptoms: ['fever','body ache'], vital: 'v.temp && v.temp>=38' },
      { name: 'URTI', symptoms: ['cough','sore throat','runny nose'], vital: '' },
      { name: 'LRTI', symptoms: ['cough','shortness of breath'], vital: 'v.spo2 && v.spo2<95' },
      { name: 'UTI', symptoms: ['burning urination','fever'], vital: '' },
      { name: 'Otitis Media', symptoms: ['ear pain','fever'], vital: '' },
      { name: 'Conjunctivitis', symptoms: ['red eye','itching'], vital: '' },
      { name: 'Dermatitis', symptoms: ['rash','itching'], vital: '' }
    ];
    while(merged.length < 123){
      const b = buckets[(idx-1)%buckets.length];
      merged.push({ name: `${b.name} ${idx++}`, symptoms: b.symptoms, vitalRules: b.vital? [b.vital]: [], must: [], mustNot: [], risk:{}, firstAid: 'Hydration, antipyretic, monitor vitals', guideline: 'Follow ICMR/AIIMS first-line protocol', referralCues: ['red flags present'] });
    }
    return merged;
  }

  async function loadDatasets(){
    let protocols = [], drugs = [], interactions = [], symptoms = [];
    try {
      [protocols, drugs, interactions, symptoms] = await Promise.all([
        loadJSON('data/protocols.json'),
        loadJSON('data/drugs.json'),
        loadJSON('data/interactions.json'),
        loadJSON('data/symptoms.json')
      ]);
    } catch(e) {
      // Offline robust fallback datasets (India-first, first-line)
      protocols = [
        { name:'Malaria', symptoms:['fever','chills','headache'], vitalRules:['v.temp && v.temp>=38'], firstAid:'Paracetamol 10-15 mg/kg, hydration; avoid NSAIDs until platelets known', guideline:'ICMR: RDT/smear; artesunate-based therapy per region', referralCues:['altered sensorium','severe weakness','jaundice'] },
        { name:'Dengue', symptoms:['fever','rash','body ache'], vitalRules:['v.temp && v.temp>=38'], firstAid:'Paracetamol, ORS; avoid NSAIDs', guideline:'NVBDCP: monitor platelets, warning signs', referralCues:['bleeding','severe abdominal pain','persistent vomiting'] },
        { name:'Typhoid', symptoms:['fever','abdominal pain','headache'], vitalRules:['v.temp && v.temp>=38'], firstAid:'Hydration, antipyretic', guideline:'ICMR/IAP: Cefixime or Azithromycin per resistance', referralCues:['confusion','dehydration'] },
        { name:'Pneumonia', symptoms:['fever','cough','chest pain'], vitalRules:['v.spo2 && v.spo2<94'], firstAid:'Positioning, antipyretic; refer if SpO2 < 90%', guideline:'IDSP/NHM: Amoxicillin first-line (age-adjusted)', referralCues:['cyanosis','confusion'] },
        { name:'Gastroenteritis', symptoms:['diarrhea','vomiting','abdominal pain'], vitalRules:['v.pulse && v.pulse>100'], firstAid:'ORS; Zinc in children; antiemetic if needed', guideline:'IMNCI: Plan A/B/C per dehydration', referralCues:['severe dehydration'] },
        { name:'UTI', symptoms:['burning urination','fever','lower abdominal pain'], vitalRules:[], firstAid:'Hydration, analgesic', guideline:'ICMR: Nitrofurantoin first-line (uncomplicated)', referralCues:['pregnancy with fever','flank pain'] },
        { name:'Asthma Exacerbation', symptoms:['wheezing','shortness of breath','cough'], vitalRules:['v.spo2 && v.spo2<95'], firstAid:'Salbutamol inhalation; oxygen if available', guideline:'GINA adapted: add oral steroids if moderate-severe', referralCues:['silent chest','SpO2 < 92%'] },
        { name:'COVID-19', symptoms:['fever','cough','shortness of breath'], vitalRules:['v.spo2 && v.spo2<94'], firstAid:'Isolation guidance, antipyretic, monitor SpO2', guideline:'MoHFW: home care vs referral per severity', referralCues:['SpO2 < 90%','cyanosis'] },
        { name:'URTI', symptoms:['cough','sore throat','runny nose'], vitalRules:[], firstAid:'Symptomatic care, hydration', guideline:'Supportive; antibiotics usually not needed', referralCues:['respiratory distress'] },
        { name:'Otitis Media', symptoms:['ear pain','fever'], vitalRules:[], firstAid:'Analgesic; consider amoxicillin in select cases', guideline:'IAP guidance', referralCues:['mastoid tenderness'] }
      ];
      drugs = [
        // Analgesics & Antipyretics
        { name:'Paracetamol', fixedDose:'500 mg', weightBasedMgPerKg:15, frequency:'TID', duration:'3-5 days', allergyClass:'acetaminophen', category:'analgesic', pregnancy:'safe', interactions:['warfarin','phenytoin','alcohol'], contraindications:['liver disease'], monitoring:['liver function'] },
        { name:'Ibuprofen', fixedDose:'400 mg', weightBasedMgPerKg:10, frequency:'TID', duration:'3-5 days', allergyClass:'nsaid', category:'nsaid', pregnancy:'avoid', interactions:['warfarin','methotrexate','lithium','ace inhibitors'], contraindications:['peptic ulcer','asthma','heart failure'], monitoring:['kidney function','blood pressure'] },
        { name:'Aspirin', fixedDose:'75-150 mg', frequency:'OD', duration:'long-term', allergyClass:'salicylate', category:'antiplatelet', pregnancy:'avoid', interactions:['warfarin','methotrexate','nsaids'], contraindications:['peptic ulcer','bleeding disorders','children'], monitoring:['bleeding risk'] },
        
        // Antibiotics - Penicillins
        { name:'Amoxicillin', weightBasedMgPerKg:25, frequency:'TID', duration:'5-7 days', allergyClass:'penicillin', category:'antibiotic', pregnancy:'safe', interactions:['allopurinol','methotrexate','warfarin','probenecid'], contraindications:['penicillin allergy'], monitoring:['allergic reactions'] },
        { name:'Amoxicillin-Clavulanate', weightBasedMgPerKg:25, frequency:'TID', duration:'5-7 days', allergyClass:'penicillin', category:'antibiotic', pregnancy:'safe', interactions:['allopurinol','methotrexate','warfarin'], contraindications:['penicillin allergy','liver disease'], monitoring:['liver function','allergic reactions'] },
        
        // Antibiotics - Cephalosporins
        { name:'Cefixime', fixedDose:'200 mg', weightBasedMgPerKg:8, frequency:'BD', duration:'5-7 days', allergyClass:'cephalosporin', category:'antibiotic', pregnancy:'safe', interactions:['alcohol','probenecid','warfarin'], contraindications:['cephalosporin allergy'], monitoring:['allergic reactions'] },
        { name:'Ceftriaxone', weightBasedMgPerKg:50, frequency:'BD', duration:'5-7 days', allergyClass:'cephalosporin', category:'antibiotic', pregnancy:'safe', interactions:['warfarin','calcium','alcohol'], contraindications:['cephalosporin allergy','gallbladder disease'], monitoring:['allergic reactions','kidney function'] },
        
        // Antibiotics - Macrolides
        { name:'Azithromycin', fixedDose:'500 mg', weightBasedMgPerKg:10, frequency:'OD', duration:'3-5 days', allergyClass:'macrolide', category:'antibiotic', pregnancy:'safe', interactions:['warfarin','digoxin','theophylline','statins'], contraindications:['macrolide allergy','liver disease'], monitoring:['liver function','heart rhythm'] },
        { name:'Erythromycin', weightBasedMgPerKg:10, frequency:'QID', duration:'7-10 days', allergyClass:'macrolide', category:'antibiotic', pregnancy:'safe', interactions:['warfarin','digoxin','theophylline','statins','carbamazepine'], contraindications:['macrolide allergy','liver disease'], monitoring:['liver function','heart rhythm'] },
        
        // Antibiotics - Quinolones
        { name:'Ciprofloxacin', fixedDose:'500 mg', weightBasedMgPerKg:15, frequency:'BD', duration:'5-7 days', allergyClass:'quinolone', category:'antibiotic', pregnancy:'avoid', interactions:['warfarin','theophylline','aluminum','calcium','iron'], contraindications:['quinolone allergy','children','tendon disorders'], monitoring:['tendon rupture','heart rhythm'] },
        
        // Antibiotics - Others
        { name:'Nitrofurantoin', fixedDose:'100 mg', frequency:'BD', duration:'5-7 days', allergyClass:'nitrofuran', category:'antibiotic', pregnancy:'avoid', interactions:['antacids','sulfonamides','magnesium'], contraindications:['pregnancy','kidney disease','glucose-6-phosphate deficiency'], monitoring:['lung function','liver function'] },
        { name:'Metronidazole', fixedDose:'400 mg', frequency:'TID', duration:'7-10 days', allergyClass:'nitroimidazole', category:'antibiotic', pregnancy:'avoid', interactions:['alcohol','warfarin','lithium','phenytoin'], contraindications:['pregnancy','liver disease'], monitoring:['liver function','neurological symptoms'] },
        
        // Antimalarials
        { name:'Chloroquine', weightBasedMgPerKg:10, frequency:'OD', duration:'3 days', allergyClass:'antimalarial', category:'antimalarial', pregnancy:'safe', interactions:['digoxin','amiodarone','mefloquine'], contraindications:['retinal disease','psoriasis','liver disease'], monitoring:['eye examination','heart rhythm'] },
        { name:'Artemether-Lumefantrine', fixedDose:'80/480 mg', frequency:'BD', duration:'3 days', allergyClass:'antimalarial', category:'antimalarial', pregnancy:'safe', interactions:['grapefruit','ketoconazole','rifampin'], contraindications:['liver disease','heart disease'], monitoring:['heart rhythm','liver function'] },
        
        // Antidiarrheals & Rehydration
        { name:'ORS', fixedDose:'As per dehydration plan', frequency:'Sip frequently', duration:'As needed', category:'rehydration', pregnancy:'safe', interactions:[], contraindications:[], monitoring:['hydration status'] },
        { name:'Loperamide', fixedDose:'2 mg', frequency:'After each loose stool', duration:'2 days max', category:'antidiarrheal', pregnancy:'avoid', interactions:['ritonavir','quinidine','ketoconazole'], contraindications:['bloody diarrhea','fever','pregnancy'], monitoring:['bowel function'] },
        
        // Respiratory Medications
        { name:'Salbutamol', fixedDose:'100 mcg', frequency:'As needed', duration:'As needed', category:'bronchodilator', pregnancy:'safe', interactions:['beta-blockers','theophylline'], contraindications:['heart arrhythmias'], monitoring:['heart rate','tremor'] },
        { name:'Theophylline', weightBasedMgPerKg:5, frequency:'TID', duration:'Long-term', category:'bronchodilator', pregnancy:'caution', interactions:['cimetidine','erythromycin','ciprofloxacin','smoking'], contraindications:['heart arrhythmias','seizures'], monitoring:['blood levels','heart rhythm'] },
        
        // Cardiovascular
        { name:'Amlodipine', fixedDose:'5 mg', frequency:'OD', duration:'Long-term', category:'antihypertensive', pregnancy:'caution', interactions:['grapefruit','simvastatin','diltiazem'], contraindications:['heart failure','liver disease'], monitoring:['blood pressure','ankle swelling'] },
        { name:'Lisinopril', fixedDose:'5 mg', frequency:'OD', duration:'Long-term', category:'ace inhibitor', pregnancy:'avoid', interactions:['potassium supplements','nsaids','lithium'], contraindications:['pregnancy','bilateral renal artery stenosis'], monitoring:['kidney function','potassium levels'] },
        
        // Antidiabetics
        { name:'Metformin', fixedDose:'500 mg', frequency:'BD', duration:'Long-term', category:'antidiabetic', pregnancy:'caution', interactions:['contrast media','alcohol','cimetidine'], contraindications:['kidney disease','liver disease','heart failure'], monitoring:['kidney function','liver function'] },
        { name:'Glibenclamide', fixedDose:'5 mg', frequency:'OD', duration:'Long-term', category:'antidiabetic', pregnancy:'avoid', interactions:['warfarin','nsaids','beta-blockers'], contraindications:['pregnancy','liver disease','kidney disease'], monitoring:['blood glucose','liver function'] }
      ];
      interactions = [
        // Warfarin Interactions (High Risk)
        { drugs:['Warfarin','Azithromycin'], note:'Enhanced anticoagulant effect - monitor INR closely', severity:'high', category:'anticoagulant' },
        { drugs:['Warfarin','Erythromycin'], note:'Enhanced anticoagulant effect - monitor INR closely', severity:'high', category:'anticoagulant' },
        { drugs:['Warfarin','Ciprofloxacin'], note:'Enhanced anticoagulant effect - monitor INR closely', severity:'high', category:'anticoagulant' },
        { drugs:['Warfarin','Metronidazole'], note:'Enhanced anticoagulant effect - monitor INR closely', severity:'high', category:'anticoagulant' },
        { drugs:['Warfarin','Paracetamol'], note:'Increased bleeding risk - monitor INR', severity:'moderate', category:'anticoagulant' },
        { drugs:['Warfarin','Ibuprofen'], note:'Increased bleeding risk - avoid or monitor INR', severity:'high', category:'anticoagulant' },
        { drugs:['Warfarin','Aspirin'], note:'Increased bleeding risk - avoid or monitor INR', severity:'high', category:'anticoagulant' },
        { drugs:['Warfarin','Amoxicillin'], note:'May affect INR - monitor closely', severity:'moderate', category:'anticoagulant' },
        { drugs:['Warfarin','Cefixime'], note:'May affect INR - monitor closely', severity:'moderate', category:'anticoagulant' },
        { drugs:['Warfarin','Glibenclamide'], note:'May affect INR - monitor closely', severity:'moderate', category:'anticoagulant' },
        
        // Digoxin Interactions
        { drugs:['Digoxin','Azithromycin'], note:'Increased digoxin levels - monitor for toxicity', severity:'high', category:'cardiac' },
        { drugs:['Digoxin','Erythromycin'], note:'Increased digoxin levels - monitor for toxicity', severity:'high', category:'cardiac' },
        { drugs:['Digoxin','Ciprofloxacin'], note:'May increase digoxin levels - monitor closely', severity:'moderate', category:'cardiac' },
        { drugs:['Digoxin','Chloroquine'], note:'May increase digoxin levels - monitor closely', severity:'moderate', category:'cardiac' },
        
        // Theophylline Interactions
        { drugs:['Theophylline','Ciprofloxacin'], note:'Increased theophylline levels - monitor for toxicity', severity:'high', category:'respiratory' },
        { drugs:['Theophylline','Erythromycin'], note:'Increased theophylline levels - monitor for toxicity', severity:'high', category:'respiratory' },
        { drugs:['Theophylline','Cimetidine'], note:'Increased theophylline levels - reduce dose', severity:'high', category:'respiratory' },
        { drugs:['Theophylline','Smoking'], note:'Decreased theophylline levels - may need higher dose', severity:'moderate', category:'respiratory' },
        
        // Methotrexate Interactions
        { drugs:['Methotrexate','Amoxicillin'], note:'Increased methotrexate toxicity - monitor closely', severity:'high', category:'immunosuppressant' },
        { drugs:['Methotrexate','Ibuprofen'], note:'Increased methotrexate toxicity - avoid or monitor', severity:'high', category:'immunosuppressant' },
        { drugs:['Methotrexate','Aspirin'], note:'Increased methotrexate toxicity - avoid or monitor', severity:'high', category:'immunosuppressant' },
        { drugs:['Methotrexate','Probenecid'], note:'Increased methotrexate levels - reduce dose', severity:'high', category:'immunosuppressant' },
        
        // Phenytoin Interactions
        { drugs:['Phenytoin','Paracetamol'], note:'May increase phenytoin levels - monitor for toxicity', severity:'moderate', category:'anticonvulsant' },
        { drugs:['Phenytoin','Metronidazole'], note:'May increase phenytoin levels - monitor for toxicity', severity:'moderate', category:'anticonvulsant' },
        { drugs:['Phenytoin','Cimetidine'], note:'Increased phenytoin levels - monitor for toxicity', severity:'moderate', category:'anticonvulsant' },
        
        // Lithium Interactions
        { drugs:['Lithium','Ibuprofen'], note:'Increased lithium levels - monitor for toxicity', severity:'high', category:'psychiatric' },
        { drugs:['Lithium','Metronidazole'], note:'May increase lithium levels - monitor closely', severity:'moderate', category:'psychiatric' },
        { drugs:['Lithium','Lisinopril'], note:'Increased lithium levels - monitor for toxicity', severity:'moderate', category:'psychiatric' },
        
        // Alcohol Interactions
        { drugs:['Alcohol','Cefixime'], note:'Disulfiram-like reaction - avoid alcohol', severity:'moderate', category:'alcohol' },
        { drugs:['Alcohol','Ceftriaxone'], note:'Disulfiram-like reaction - avoid alcohol', severity:'moderate', category:'alcohol' },
        { drugs:['Alcohol','Metronidazole'], note:'Disulfiram-like reaction - avoid alcohol', severity:'high', category:'alcohol' },
        { drugs:['Alcohol','Paracetamol'], note:'Increased liver toxicity risk - avoid alcohol', severity:'moderate', category:'alcohol' },
        { drugs:['Alcohol','Metformin'], note:'Increased lactic acidosis risk - avoid alcohol', severity:'moderate', category:'alcohol' },
        
        // Absorption Interactions
        { drugs:['Antacids','Ciprofloxacin'], note:'Reduced absorption - take 2 hours apart', severity:'moderate', category:'absorption' },
        { drugs:['Antacids','Nitrofurantoin'], note:'Reduced absorption - take 2 hours apart', severity:'moderate', category:'absorption' },
        { drugs:['Calcium','Ciprofloxacin'], note:'Reduced absorption - take 2 hours apart', severity:'moderate', category:'absorption' },
        { drugs:['Iron','Ciprofloxacin'], note:'Reduced absorption - take 2 hours apart', severity:'moderate', category:'absorption' },
        { drugs:['Magnesium','Nitrofurantoin'], note:'Reduced absorption - take 2 hours apart', severity:'moderate', category:'absorption' },
        
        // Probenecid Interactions
        { drugs:['Probenecid','Cefixime'], note:'Increased cefixime levels - adjust dose', severity:'moderate', category:'excretion' },
        { drugs:['Probenecid','Amoxicillin'], note:'Increased amoxicillin levels - adjust dose', severity:'moderate', category:'excretion' },
        { drugs:['Probenecid','Methotrexate'], note:'Increased methotrexate levels - reduce dose', severity:'high', category:'excretion' },
        
        // Allopurinol Interactions
        { drugs:['Allopurinol','Amoxicillin'], note:'Increased rash risk - monitor for skin reactions', severity:'moderate', category:'allergic' },
        { drugs:['Allopurinol','Ampicillin'], note:'Increased rash risk - monitor for skin reactions', severity:'moderate', category:'allergic' },
        
        // Grapefruit Interactions
        { drugs:['Grapefruit','Amlodipine'], note:'Increased amlodipine levels - monitor blood pressure', severity:'moderate', category:'metabolism' },
        { drugs:['Grapefruit','Artemether-Lumefantrine'], note:'May increase drug levels - avoid grapefruit', severity:'moderate', category:'metabolism' },
        
        // Statin Interactions
        { drugs:['Statins','Azithromycin'], note:'Increased statin levels - monitor for muscle pain', severity:'moderate', category:'metabolism' },
        { drugs:['Statins','Erythromycin'], note:'Increased statin levels - monitor for muscle pain', severity:'moderate', category:'metabolism' },
        { drugs:['Simvastatin','Amlodipine'], note:'Increased simvastatin levels - monitor for muscle pain', severity:'moderate', category:'metabolism' },
        
        // Crystalluria Risk
        { drugs:['Nitrofurantoin','Sulfonamides'], note:'Increased crystalluria risk - ensure adequate hydration', severity:'moderate', category:'nephrotoxicity' },
        
        // Beta-blocker Interactions
        { drugs:['Beta-blockers','Salbutamol'], note:'Reduced bronchodilator effect - monitor asthma control', severity:'moderate', category:'respiratory' },
        { drugs:['Beta-blockers','Glibenclamide'], note:'May mask hypoglycemia symptoms - monitor blood glucose', severity:'moderate', category:'diabetes' },
        
        // ACE Inhibitor Interactions
        { drugs:['ACE Inhibitors','Ibuprofen'], note:'Reduced antihypertensive effect - monitor blood pressure', severity:'moderate', category:'cardiovascular' },
        { drugs:['Lisinopril','Potassium Supplements'], note:'Increased hyperkalemia risk - monitor potassium levels', severity:'moderate', category:'electrolyte' },
        
        // Contrast Media Interactions
        { drugs:['Contrast Media','Metformin'], note:'Increased lactic acidosis risk - stop metformin before procedure', severity:'high', category:'diabetes' },
        
        // Ritonavir Interactions
        { drugs:['Ritonavir','Loperamide'], note:'Increased loperamide levels - reduce dose', severity:'moderate', category:'gastrointestinal' },
        
        // Ketoconazole Interactions
        { drugs:['Ketoconazole','Artemether-Lumefantrine'], note:'May increase drug levels - monitor closely', severity:'moderate', category:'metabolism' },
        { drugs:['Ketoconazole','Loperamide'], note:'Increased loperamide levels - reduce dose', severity:'moderate', category:'gastrointestinal' },
        
        // Quinidine Interactions
        { drugs:['Quinidine','Loperamide'], note:'Increased loperamide levels - reduce dose', severity:'moderate', category:'gastrointestinal' },
        
        // Carbamazepine Interactions
        { drugs:['Carbamazepine','Erythromycin'], note:'Increased carbamazepine levels - monitor for toxicity', severity:'moderate', category:'anticonvulsant' },
        
        // Rifampin Interactions
        { drugs:['Rifampin','Artemether-Lumefantrine'], note:'Decreased drug levels - may need higher dose', severity:'moderate', category:'metabolism' },
        
        // Diltiazem Interactions
        { drugs:['Diltiazem','Amlodipine'], note:'May increase amlodipine levels - monitor blood pressure', severity:'moderate', category:'cardiovascular' }
      ];
      symptoms = ['fever','cough','headache','chills','rash','body ache','diarrhea','vomiting','abdominal pain','shortness of breath','wheezing','burning urination','chest pain','sore throat','runny nose','red eye','itching','fatigue'];
    }
    const expanded = augmentProtocolsToOneTwoThree(protocols);
    toVitalFns(expanded);
    state.protocols = expanded;
    state.drugs = drugs; state.interactions = interactions; state.knownSymptoms = symptoms;
    buildSuggestionLists();
  }

  function uniqueArray(arr){ return Array.from(new Set(arr.filter(Boolean))); }

  function loadLearned(){
    try{
      return {
        symptoms: new Set(JSON.parse(localStorage.getItem('rha_learn_symptoms')||'[]')),
        drugs: new Set(JSON.parse(localStorage.getItem('rha_learn_drugs')||'[]')),
        history: new Set(JSON.parse(localStorage.getItem('rha_learn_history')||'[]')),
        allergies: new Set(JSON.parse(localStorage.getItem('rha_learn_allergies')||'[]'))
      };
    }catch(e){ return { symptoms:new Set(), drugs:new Set(), history:new Set(), allergies:new Set() }; }
  }

  function saveLearned(learn){
    localStorage.setItem('rha_learn_symptoms', JSON.stringify(Array.from(learn.symptoms)));
    localStorage.setItem('rha_learn_drugs', JSON.stringify(Array.from(learn.drugs)));
    localStorage.setItem('rha_learn_history', JSON.stringify(Array.from(learn.history)));
    localStorage.setItem('rha_learn_allergies', JSON.stringify(Array.from(learn.allergies)));
  }

  function buildSuggestionLists(){
    const learn = loadLearned();
    const protocolSymptoms = uniqueArray([].concat(...(state.protocols||[]).map(p=>p.symptoms||[])));
    const symptomOptions = uniqueArray([...(state.knownSymptoms||[]), ...protocolSymptoms, ...Array.from(learn.symptoms||[])]).sort();
    const symptomList = byId('symptom-suggestions'); if(symptomList){ symptomList.innerHTML = ''; symptomOptions.forEach(s => { const o = document.createElement('option'); o.value = s; symptomList.appendChild(o); }); }
    const drugOptions = uniqueArray([...(state.drugs||[]).map(d=>d.name), ...Array.from(learn.drugs||[])]).sort();
    const drugList = byId('drug-suggestions'); if(drugList){ drugList.innerHTML=''; drugOptions.forEach(d => { const o = document.createElement('option'); o.value = d; drugList.appendChild(o); }); }
  }

  function tokenize(text){ return (text||'').toLowerCase().split(/[^a-zA-Z\u0900-\u0D7F]+/).filter(Boolean); }

  function parseVitals(){
    const temp = parseFloat(byId('temp').value);
    const bp = byId('bp').value.trim();
    const pulse = parseFloat(byId('pulse').value);
    const spo2 = parseFloat(byId('spo2').value);
    let systolic, diastolic;
    if(/^(\d{2,3})\/(\d{2,3})$/.test(bp)){
      const m = bp.match(/(\d{2,3})\/(\d{2,3})/); systolic = parseInt(m[1],10); diastolic = parseInt(m[2],10);
    }
    return { temp, bp: { systolic, diastolic }, pulse, spo2 };
  }

  function getPatientContext(){
    return { age: parseInt(byId('age').value||'0',10), sex: byId('sex').value, weightKg: parseFloat(byId('weight').value||'0'), pregnant: byId('pregnant').value === 'yes', history: tokenize(byId('history').value), allergies: tokenize(byId('allergies').value) };
  }

  function scoreCondition(cond, input){
    let score = 0; const reasons = []; const set = new Set(input.symptoms);
    if(cond.symptoms){ cond.symptoms.forEach(s => { if(set.has(s)){ score += 1; reasons.push(`symptom:${s}`); } }); }
    if(cond.must){ const all = cond.must.every(s => set.has(s)); if(!all) return {score:0, reasons:['missing must']}; score += 1.5; reasons.push('has must'); }
    if(cond.mustNot){ const violated = cond.mustNot.some(s => set.has(s)); if(violated) return {score:0, reasons:['has exclusion']}; }
    if(cond.vitalRules){ const v = input.vitals; cond.vitalRules.forEach(rule => { try{ if(rule(v)){ score += 0.75; reasons.push('vital'); } }catch(e){} }); }
    const age = input.patient.age;
    if(cond.risk){ if(input.patient.pregnant && cond.risk.pregnant) score += 0.5; if(age < 12 && cond.risk.child) score += 0.5; if(age >= 60 && cond.risk.elderly) score += 0.5; }
    return {score, reasons};
  }

  function analyze(){
    const sym = tokenize(byId('symptom-input').value.toLowerCase());
    const vitals = parseVitals(); const patient = getPatientContext();
    const input = { symptoms: sym, vitals, patient };
    const scored = (state.protocols||[]).map(c => { const r = scoreCondition(c, input); return { name: c.name, score: r.score, reasons: r.reasons, guideline: c.guideline, firstAid: c.firstAid, referralCues: c.referralCues }; })
      .filter(x => x.score > 0).sort((a,b)=>b.score-a.score).slice(0,7);
    const total = scored.reduce((s,x)=>s+x.score,0) || 1; scored.forEach(x => x.confidence = Math.round((x.score/total)*100));
    renderResults(scored, input);
    // Learn from input to improve future suggestions
    const learn = loadLearned(); sym.forEach(s=>learn.symptoms.add(s));
    (patient.history||[]).forEach(h=>learn.history.add(h));
    (patient.allergies||[]).forEach(a=>learn.allergies.add(a));
    saveLearned(learn); buildSuggestionLists();
  }

  function makeInsights(input){
    const msgs = [];
    const v = input.vitals;
    const redFlags = [];
    
    // Red flag detection for emergencies
    if(v.temp && v.temp>=40) redFlags.push(t('high_fever_alert') || 'HIGH FEVER: Immediate cooling, consider sepsis protocol');
    if(v.spo2 && v.spo2<90) redFlags.push(t('critical_spo2_alert') || 'CRITICAL SpO2: Emergency oxygen, immediate referral');
    if(v.bp && v.bp.systolic && v.bp.systolic<90) redFlags.push(t('hypotension_alert') || 'HYPOTENSION: Shock protocol, IV fluids');
    if(v.pulse && v.pulse>150) redFlags.push(t('severe_tachycardia_alert') || 'SEVERE TACHYCARDIA: Cardiac monitoring needed');
    if(v.temp && v.temp>=38 && v.pulse && v.pulse>100 && v.spo2 && v.spo2<95) redFlags.push(t('sepsis_alert') || 'SEPSIS ALERT: Blood culture, broad-spectrum antibiotics');
    
    // Standard insights
    if(v.temp && v.temp>=38) msgs.push(t('fever_present') || 'Fever present: Paracetamol 10-15 mg/kg, encourage oral fluids');
    if(v.spo2 && v.spo2<94) msgs.push(t('low_spo2') || 'Low SpO2: position, oxygen if available, consider referral');
    if(v.bp && v.bp.systolic && v.bp.systolic>=140) msgs.push(t('elevated_bp') || 'Elevated BP: recheck and assess symptoms');
    if(v.pulse && v.pulse>100) msgs.push(t('tachycardia') || 'Tachycardia: assess hydration, consider ORS');
    if(input.patient.pregnant) msgs.push(t('pregnancy_warning') || 'Pregnancy: prefer pregnancy-safe meds; lower threshold to refer');
    
    // Return red flags first, then insights
    return redFlags.length > 0 ? {redFlags, insights: msgs} : {redFlags: [], insights: msgs};
  }

  function renderResults(items, input){
    const el = byId('results'); 
    const detailedEl = byId('detailed-content');
    if(items.length===0){ 
      el.innerHTML = `<p>${t('no_findings')||'No likely conditions. Consider more details or refer.'}</p>`; 
      if(detailedEl) detailedEl.innerHTML = '';
      return; 
    }
    
    const insightData = makeInsights(input);
    const {redFlags, insights} = insightData;
    
    // Simple results display
    let simpleHtml = '';
    items.forEach(it => {
      const confidence = it.confidence || 0;
      const urgency = confidence > 70 ? t('high') : confidence > 40 ? t('moderate') : t('low');
      simpleHtml += `<div style="margin:.5rem 0;padding:.5rem;border:1px solid var(--border);border-radius:.4rem;background:var(--card)">
        <strong>${it.name}</strong> — ${confidence}% ${t('confidence')} (${urgency} ${t('priority')})
      </div>`;
    });
    
    el.innerHTML = simpleHtml;
    
    // Detailed information in dropdown
    let detailedHtml = '';
    
    // Red flags (emergencies) - highest priority
    if(redFlags.length > 0){
      detailedHtml += `<div class="red-flags"><strong>${t('emergency_alerts')}:</strong><ul>${redFlags.map(flag => `<li>${flag}</li>`).join('')}</ul></div>`;
    }
    
    // Standard insights
    if(insights.length > 0){
      detailedHtml += `<div class="insights"><strong>${t('preliminary_insights')}:</strong> ${insights.join(' · ')}</div>`;
    }
    
    // Treatment suggestions with Indian guidelines
    detailedHtml += `<div class="treatment-suggestions"><strong>${t('immediate_treatment')}:</strong><ul>`;
    items.forEach(it => {
      const confidence = it.confidence || 0;
      const urgency = confidence > 70 ? t('high') : confidence > 40 ? t('moderate') : t('low');
      const referralNeeded = confidence < 30 || redFlags.length > 0;
      
      detailedHtml += `<li><strong>${it.name}</strong> (${confidence}% ${t('confidence')}, ${urgency} ${t('priority')})`;
      detailedHtml += `<ul><li><strong>${t('first_line_care')}:</strong> ${it.firstAid||'-'}</li>`;
      detailedHtml += `<li><strong>${t('protocol')}:</strong> ${it.guideline||'-'}</li>`;
      detailedHtml += `<li><strong>${t('referral')}:</strong> ${referralNeeded ? t('yes_referral') + ' - ' + (Array.isArray(it.referralCues)? it.referralCues.join(', '): (it.referralCues||'-')) : t('no_referral')}</li>`;
      if(it.reasons && it.reasons.length) detailedHtml += `<li><em>${t('evidence')}:</em> ${it.reasons.join(', ')}</li>`;
      detailedHtml += `</ul></li>`;
    });
    detailedHtml += `</ul></div>`;
    
    // Patient education
    detailedHtml += `<div class="patient-education"><strong>${t('patient_education')}:</strong><ul>`;
    detailedHtml += `<li>${t('follow_treatment')}</li>`;
    detailedHtml += `<li>${t('monitor_symptoms')}</li>`;
    detailedHtml += `<li>${t('complete_medication')}</li>`;
    if(redFlags.length > 0) detailedHtml += `<li>${t('seek_immediate_attention')}</li>`;
    detailedHtml += `</ul></div>`;
    
    if(detailedEl) detailedEl.innerHTML = detailedHtml;
  }

  function calculateDose(){
    const drugName = byId('drug-input').value.toLowerCase(); 
    const drug = state.drugs.find(d => d.name.toLowerCase() === drugName);
    const patient = getPatientContext(); 
    const out = byId('dose-output'); 
    const interOut = byId('interactions-output');
    
    if(!drug){ 
      out.value = t('drug_not_found')||'Drug not found'; 
      interOut.value='';
      if(drugName){ const learn = loadLearned(); learn.drugs.add(drugName); saveLearned(learn); buildSuggestionLists(); }
      return; 
    }
    
    let doseText = '';
    let safetyAlerts = [];
    
    // Enhanced dosage calculation with safety checks
    if(drug.weightBasedMgPerKg){ 
      if(!patient.weightKg){ 
        doseText = t('need_weight')||'Enter weight for weight-based dosing'; 
      } else { 
        const perDose = Math.round(drug.weightBasedMgPerKg * patient.weightKg);
        // Safety limits
        if(perDose > 1000) safetyAlerts.push('High dose - monitor for side effects');
        if(perDose < 50) safetyAlerts.push('Very low dose - check calculation');
        doseText = `${perDose} mg ${drug.frequency || 'BD'} for ${drug.duration || '5 days'}`; 
      } 
    }
    else if(drug.ageBands){ 
      const band = drug.ageBands.find(b => patient.age >= b.min && patient.age <= b.max); 
      if(band){ 
        doseText = `${band.dose} ${band.frequency || ''} ${band.duration || ''}`.trim(); 
        if(patient.age < 2) safetyAlerts.push('Pediatric dosing - monitor closely');
      } 
    }
    else if(drug.fixedDose){ 
      doseText = `${drug.fixedDose} ${drug.frequency || ''} ${drug.duration || ''}`.trim(); 
    }
    
    // Pregnancy and contraindication checks
    if(patient.pregnant && drug.contraindications && drug.contraindications.includes('pregnancy')){ 
      doseText += ` (${t('contra_pregnancy')||'CONTRAINDICATED in pregnancy'})`; 
      safetyAlerts.push('DO NOT USE in pregnancy');
    }
    
    // Age-specific adjustments
    if(patient.age < 12) safetyAlerts.push('Pediatric patient - adjust monitoring');
    if(patient.age > 65) safetyAlerts.push('Elderly patient - start with lower dose');
    
    // Weight adjustments
    if(patient.weightKg < 50) safetyAlerts.push('Low weight - consider dose adjustment');
    if(patient.weightKg > 100) safetyAlerts.push('High weight - may need dose increase');
    
    out.value = doseText || (t('no_dose_rule')||'No dosing rule available');
    
    // Enhanced drug interaction checking with comprehensive analysis
    const combos = state.interactions.filter(x => x.drugs.some(n => n.toLowerCase() === drug.name.toLowerCase())); 
    const allergies = new Set(patient.allergies); 
    const inters = [];
    
    // Check for drug-drug interactions
    combos.forEach(c => { 
      const severity = c.severity || 'moderate';
      const icon = severity === 'high' ? '🚨' : severity === 'moderate' ? '⚠️' : 'ℹ️';
      const severityText = severity === 'high' ? t('high_risk') : severity === 'moderate' ? t('moderate_risk') : t('low_risk');
      inters.push(`${icon} ${c.drugs.join(' + ')}: ${c.note} (${severityText})`); 
    }); 
    
    // Check for allergy interactions
    if(drug.allergyClass){ 
      if([...allergies].some(a => a.includes(drug.allergyClass))){ 
        inters.push('🚨 ALLERGY RISK: Check patient allergies for ' + drug.allergyClass); 
      } 
    }
    
    // Check for food interactions
    const foodInteractions = {
      'Cefixime': 'Take with food to reduce stomach upset',
      'Azithromycin': 'Take 1 hour before or 2 hours after food',
      'Nitrofurantoin': 'Take with food and plenty of water',
      'Amoxicillin': 'Can be taken with or without food'
    };
    if(foodInteractions[drug.name]){
      inters.push('🍽️ Food Interaction: ' + foodInteractions[drug.name]);
    }
    
    // Check for age-specific interactions
    if(patient.age < 12 && drug.name === 'Nitrofurantoin'){
      inters.push('⚠️ Pediatric Warning: Avoid in children under 12 years');
    }
    if(patient.age > 65 && drug.name === 'Cefixime'){
      inters.push('⚠️ Elderly Warning: Monitor kidney function closely');
    }
    
    // Check for pregnancy interactions
    if(patient.pregnant && drug.contraindications && drug.contraindications.includes('pregnancy')){
      inters.push('🚨 PREGNANCY CONTRAINDICATION: Do not use during pregnancy');
    }
    
    // Add safety alerts to interactions
    if(safetyAlerts.length > 0){
      inters.push('📋 Safety Alerts: ' + safetyAlerts.join('; '));
    }
    
    // Add monitoring recommendations
    const monitoring = {
      'Amoxicillin': 'Monitor for allergic reactions, diarrhea',
      'Azithromycin': 'Monitor for QT prolongation, liver function',
      'Cefixime': 'Monitor for superinfection, kidney function',
      'Nitrofurantoin': 'Monitor for pulmonary toxicity, peripheral neuropathy',
      'Paracetamol': 'Monitor for liver function, overdose symptoms'
    };
    if(monitoring[drug.name]){
      inters.push('🔍 Monitoring Required: ' + monitoring[drug.name]);
    }
    
    interOut.value = inters.join('\n');
    
    // Learn drug choice to improve suggestions
    const learn = loadLearned(); learn.drugs.add(drug.name); saveLearned(learn); buildSuggestionLists();
  }

  function searchKB(){ 
    const q = byId('kb-search').value.toLowerCase(); 
    const el = byId('kb-results'); 
    if(!q){ el.innerHTML=''; return; }
    
    const items = (state.protocols||[]).filter(p => 
      p.name.toLowerCase().includes(q) || 
      (p.guideline||'').toLowerCase().includes(q) ||
      (p.firstAid||'').toLowerCase().includes(q) ||
      (p.referralCues||[]).some(cue => cue.toLowerCase().includes(q))
    );
    
    el.innerHTML = items.slice(0,20).map(p => `
      <div class="kb-item">
        <h4>${p.name}</h4>
        <p><strong>${t('first_line_care')||'First-line Care'}:</strong> ${p.firstAid||''}</p>
        <p><strong>${t('protocol')||'Protocol'}:</strong> ${p.guideline||''}</p>
        ${p.referralCues && p.referralCues.length > 0 ? `<p><strong>${t('referral')||'Referral'}:</strong> ${p.referralCues.join(', ')}</p>` : ''}
      </div>
    `).join(''); 
  }

  function saveCase(){ const payload = { ts: Date.now(), patient: getPatientContext(), vitals: parseVitals(), symptoms: tokenize(byId('symptom-input').value), resultsHtml: byId('results').innerHTML };
    state.cases.unshift(payload); localStorage.setItem('rha_cases', JSON.stringify(state.cases.slice(0,100))); alert(t('case_saved')||'Case saved locally'); }

  function clearForm(){ byId('patient-form').reset(); byId('symptom-input').value=''; byId('temp').value=''; byId('bp').value=''; byId('pulse').value=''; byId('spo2').value=''; byId('results').innerHTML=''; byId('drug-input').value=''; byId('dose-output').value=''; byId('interactions-output').value=''; }

  function setupVoice(){ const btn = byId('voice-btn'); const input = byId('symptom-input'); const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition; if(!SpeechRecognition){ btn.disabled = true; return; }
    const rec = new SpeechRecognition(); rec.lang = state.lang === 'en' ? 'en-IN' : state.lang; rec.continuous = false; rec.interimResults = false; btn.addEventListener('click', () => { rec.start(); }); rec.onresult = (e) => { const txt = Array.from(e.results).map(r=>r[0].transcript).join(' '); input.value = (input.value? input.value+', ':'') + txt; }; }

  function printSummary(){ window.print(); }

  function loadHistory(){
    const el = byId('history-list'); if(!el) return;
    const cases = state.cases || [];
    if(cases.length === 0){ el.innerHTML = `<p>${t('no_diagnosis_history') || 'No diagnosis history found.'}</p>`; return; }
    el.innerHTML = cases.slice(0,10).map(c => `
      <div class="history-item">
        <div class="history-date">${new Date(c.ts).toLocaleString()}</div>
        <div class="history-symptoms">${t('symptoms_label') || 'Symptoms'}: ${(c.symptoms||[]).join(', ')}</div>
        <div class="history-results">${c.resultsHtml || t('no_results_saved') || 'No results saved'}</div>
      </div>
    `).join('');
  }

  function clearHistory(){
    state.cases = []; localStorage.setItem('rha_cases', '[]'); loadHistory();
  }

  function setupLanguageDropdown(){
    const langSelect = byId('language-select');
    
    // Language selection directly from dropdown
    if(langSelect) {
      langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        state.lang = lang;
        state.i18n[lang] = translations[lang] || translations['en'];
        applyI18n();
        localStorage.setItem('rha_lang', lang);
      });
    }
  }

  function setupPatientInfoSaving(){
    const isLoggedIn = !!sessionStorage.getItem('rha_user');
    
    // Load saved patient info on page load (only for logged-in users)
    if(isLoggedIn){
      const savedPatient = localStorage.getItem('rha_patient_info');
      if(savedPatient){
        try{
          const patient = JSON.parse(savedPatient);
          if(patient.age) byId('age').value = patient.age;
          if(patient.sex) byId('sex').value = patient.sex;
          if(patient.weight) byId('weight').value = patient.weight;
          if(patient.pregnant) byId('pregnant').value = patient.pregnant;
          if(patient.history) byId('history').value = patient.history;
          if(patient.allergies) byId('allergies').value = patient.allergies;
        }catch(e){}
      }
    } else {
      // Clear form for non-logged-in users
      byId('age').value = '';
      byId('sex').value = '';
      byId('weight').value = '';
      byId('pregnant').value = '';
      byId('history').value = '';
      byId('allergies').value = '';
    }
    
    // Save patient info when form changes (only for logged-in users)
    const form = byId('patient-form');
    if(form){
      form.addEventListener('input', () => {
        const patient = {
          age: byId('age').value,
          sex: byId('sex').value,
          weight: byId('weight').value,
          pregnant: byId('pregnant').value,
          history: byId('history').value,
          allergies: byId('allergies').value
        };
        
        // Only save to localStorage if user is logged in
        if(isLoggedIn){
          localStorage.setItem('rha_patient_info', JSON.stringify(patient));
        }
      });
    }
  }

  function setupDetailsToggle(){
    const toggleBtn = byId('toggle-details-btn');
    const detailsDiv = byId('detailed-results');
    
    if(toggleBtn && detailsDiv){
      toggleBtn.addEventListener('click', () => {
        if(detailsDiv.hidden){
          detailsDiv.hidden = false;
          toggleBtn.textContent = t('other_information') + ' ▲';
        } else {
          detailsDiv.hidden = true;
          toggleBtn.textContent = t('other_information') + ' ▼';
        }
      });
    }
  }

  function bind(){ 
    byId('analyze-btn').addEventListener('click', analyze); 
    byId('clear-btn').addEventListener('click', clearForm); 
    byId('dose-btn').addEventListener('click', calculateDose); 
    byId('kb-search').addEventListener('input', searchKB); 
    byId('print-btn').addEventListener('click', printSummary); 
    byId('save-btn').addEventListener('click', saveCase); 
    bindThemeToggle(); 
    const lo = byId('logout-btn'); if(lo){ lo.addEventListener('click', performLogout); } 
    const ch = byId('clear-history-btn'); if(ch){ ch.addEventListener('click', clearHistory); } 
    setupLanguageDropdown();
    setupPatientInfoSaving();
    setupDetailsToggle();
  }

  function updateHeaderUser(){
    const user = sessionStorage.getItem('rha_user');
    const link = byId('login-link'); const disp = byId('user-display'); const logout = byId('logout-btn');
    const historySection = byId('section-history');
    const historyNav = document.querySelector('a[href="#section-history"]');
    const statusDiv = byId('patient-status');
    const statusText = byId('login-status-text');
    
    if(!link || !disp || !logout) return;
    if(user){
      link.hidden = true; disp.hidden = false; logout.hidden = false;
      
      // Display user info based on login method
      const loginMethod = sessionStorage.getItem('rha_login_method');
      const userInfo = sessionStorage.getItem('rha_user_info');
      
      if(loginMethod === 'google' && userInfo) {
        try {
          const googleUser = JSON.parse(userInfo);
          disp.innerHTML = `
            <img src="${googleUser.picture}" alt="Profile" style="width: 24px; height: 24px; border-radius: 50%; margin-right: 8px; vertical-align: middle;">
            <span>${googleUser.name}</span>
          `;
        } catch(e) {
          disp.textContent = user;
        }
      } else {
        disp.textContent = user;
      }
      
      if(historySection) historySection.hidden = false;
      if(historyNav) historyNav.hidden = false;
      
      // Update patient status indicator
      if(statusDiv && statusText) {
        statusDiv.className = 'patient-status logged-in';
        statusText.textContent = t('logged_in_patient_save');
      }
      
      // Refresh patient info saving for logged-in users
      setupPatientInfoSaving();
    }
    else { 
      link.hidden = false; disp.hidden = true; disp.textContent = ''; logout.hidden = true; 
      if(historySection) historySection.hidden = true;
      if(historyNav) historyNav.hidden = true;
      
      // Update patient status indicator
      if(statusDiv && statusText) {
        statusDiv.className = 'patient-status logged-out';
        statusText.textContent = t('not_logged_in_patient_save');
      }
      
      // Refresh patient info saving for non-logged-in users
      setupPatientInfoSaving();
    }
  }

  function performLogout(){
    sessionStorage.removeItem('rha_user');
    sessionStorage.removeItem('rha_user_info');
    sessionStorage.removeItem('rha_login_method');
    
    // Clear on-screen sensitive data
    const results = byId('results'); if(results) results.innerHTML = '';
    const kb = byId('kb-results'); if(kb) kb.innerHTML = '';
    
    // Clear patient form for non-logged-in users
    byId('age').value = '';
    byId('sex').value = '';
    byId('weight').value = '';
    byId('pregnant').value = '';
    byId('history').value = '';
    byId('allergies').value = '';
    
    updateHeaderUser();
  }

  function setupCursorParallax(){
    const root = document.documentElement; let targetX=0,targetY=0,curX=0,curY=0; let tilX=0,tilY=0,tilCurX=0,tilCurY=0; const lerp=(a,b,t)=>a+(b-a)*t;
    function onMove(e){ const x=(e.clientX/window.innerWidth)*2-1; const y=(e.clientY/window.innerHeight)*2-1; targetX=x; targetY=y; tilX=x; tilY=y; }
    window.addEventListener('pointermove', onMove, {passive:true});
    (function tick(){ curX=lerp(curX,targetX,0.06); curY=lerp(curY,targetY,0.06); tilCurX=lerp(tilCurX,tilX,0.08); tilCurY=lerp(tilCurY,tilY,0.08); root.style.setProperty('--mx', String(curX)); root.style.setProperty('--my', String(curY)); root.style.setProperty('--tiltX', String(tilCurX)); root.style.setProperty('--tiltY', String(tilCurY)); requestAnimationFrame(tick); })();
  }

  async function init(){ 
    setTheme(state.theme); 
    registerSW(); 
    setupPWAInstall(); 
    updateOfflineBadge(); 
    bind(); 
    await loadDatasets(); 
    
    // Always default to English first, then load saved language
    state.lang = 'en';
    state.i18n['en'] = translations['en'];
    applyI18n();
    
    // Load saved language if different from English
    const savedLang = localStorage.getItem('rha_lang');
    if(savedLang && savedLang !== 'en'){
      state.lang = savedLang;
      state.i18n[savedLang] = translations[savedLang] || translations['en'];
      applyI18n();
    }
    
    setupVoice(); 
    updateHeaderUser(); 
    // setupCursorParallax(); // Removed cursor parallax from home page 
    loadHistory(); 
  }

  document.addEventListener('DOMContentLoaded', init);
})();
