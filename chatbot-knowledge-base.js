// Comprehensive Chatbot Knowledge Base
class ChatbotKnowledgeBase {
    constructor() {
        this.knowledgeBase = this.initializeKnowledgeBase();
    }

    initializeKnowledgeBase() {
        return {
            // MedTech Information
            medtech: {
                en: {
                    what_is_medtech: "MedTech is a revolutionary AI-powered healthcare platform designed to transform medical diagnosis and patient care through cutting-edge technology and evidence-based medicine. It provides comprehensive diagnostic tools, treatment protocols, and medical knowledge to healthcare professionals worldwide.",
                    features: "Key features include:\n• AI-powered symptom analysis\n• Comprehensive treatment protocols\n• Real-time drug interaction checking\n• Multilingual support (Hindi, Tamil, Telugu, Bengali)\n• Offline functionality\n• Patient data management\n• Emergency care protocols",
                    mission: "Our mission is to democratize healthcare by providing accessible, accurate, and comprehensive diagnostic tools that empower healthcare professionals and improve patient outcomes worldwide.",
                    technology: "Built with modern web technologies including advanced JavaScript, machine learning algorithms, and responsive design principles. Integrates with Google OAuth for secure authentication and uses PWA technology for offline functionality."
                },
                hi: {
                    what_is_medtech: "MedTech एक क्रांतिकारी AI-संचालित स्वास्थ्य सेवा प्लेटफॉर्म है जो अत्याधुनिक तकनीक और साक्ष्य-आधारित चिकित्सा के माध्यम से चिकित्सा निदान और रोगी देखभाल को बदलने के लिए डिज़ाइन किया गया है।",
                    features: "मुख्य विशेषताएं:\n• AI-संचालित लक्षण विश्लेषण\n• व्यापक उपचार प्रोटोकॉल\n• रियल-टाइम दवा इंटरैक्शन जांच\n• बहुभाषी समर्थन\n• ऑफलाइन कार्यक्षमता",
                    mission: "हमारा मिशन सुलभ, सटीक और व्यापक नैदानिक उपकरण प्रदान करके स्वास्थ्य सेवा को लोकतांत्रिक बनाना है।"
                },
                ta: {
                    what_is_medtech: "MedTech என்பது மேம்பட்ட தொழில்நுட்பம் மற்றும் ஆதார அடிப்படையிலான மருத்துவம் மூலம் மருத்துவ நோயறிதல் மற்றும் நோயாளி பராமரிப்பை மாற்றுவதற்காக வடிவமைக்கப்பட்ட ஒரு புரட்சிகர AI-இயங்கும் சுகாதார தளம் ஆகும்.",
                    features: "முக்கிய அம்சங்கள்:\n• AI-இயங்கும் அறிகுறி பகுப்பாய்வு\n• விரிவான சிகிச்சை நெறிமுறைகள்\n• நிகழ்நேர மருந்து தொடர்பு சரிபார்ப்பு\n• பலமொழி ஆதரவு",
                    mission: "எங்கள் பணி அணுகக்கூடிய, துல்லியமான மற்றும் விரிவான நோயறிதல் கருவிகளை வழங்குவதன் மூலம் சுகாதாரத்தை ஜனநாயகமயமாக்குவது."
                },
                te: {
                    what_is_medtech: "MedTech అధునాతన సాంకేతికత మరియు సాక్ష్య-ఆధారిత వైద్యం ద్వారా వైద్య నిర్ధారణ మరియు రోగి సంరక్షణను మార్చడానికి రూపొందించబడిన విప్లవాత్మక AI-నడిచే ఆరోగ్య సంరక్షణ ప్లాట్‌ఫారమ్.",
                    features: "ముఖ్య లక్షణాలు:\n• AI-నడిచే లక్షణ విశ్లేషణ\n• సమగ్ర చికిత్స ప్రోటోకాల్‌లు\n• రియల్-టైమ్ మందుల పరస్పర చర్య తనిఖీ\n• బహుభాషా మద్దతు",
                    mission: "అందుబాటులో ఉన్న, ఖచ్చితమైన మరియు సమగ్ర రోగనిర్ధారణ సాధనాలను అందించడం ద్వారా ఆరోగ్య సంరక్షణను ప్రజాస్వామ్యీకరించడం."
                },
                bn: {
                    what_is_medtech: "MedTech হল একটি বিপ্লবী AI-চালিত স্বাস্থ্যসেবা প্ল্যাটফর্ম যা অত্যাধুনিক প্রযুক্তি এবং প্রমাণ-ভিত্তিক চিকিৎসার মাধ্যমে চিকিৎসা রোগ নির্ণয় এবং রোগীর যত্নকে রূপান্তর করার জন্য ডিজাইন করা হয়েছে।",
                    features: "মূল বৈশিষ্ট্য:\n• AI-চালিত লক্ষণ বিশ্লেষণ\n• বিস্তৃত চিকিৎসা প্রোটোকল\n• রিয়েল-টাইম ওষুধের ইন্টারঅ্যাকশন চেকিং\n• বহুভাষিক সমর্থন",
                    mission: "অ্যাক্সেসযোগ্য, সঠিক এবং বিস্তৃত রোগ নির্ণয় সরঞ্জাম প্রদানের মাধ্যমে স্বাস্থ্যসেবাকে গণতান্ত্রিক করা।"
                }
            },

            // Fever and Temperature
            fever: {
                en: {
                    symptoms: "Fever symptoms include:\n• Elevated body temperature (above 100.4°F/38°C)\n• Chills and shivering\n• Sweating\n• Headache\n• Muscle aches\n• Fatigue\n• Loss of appetite\n• Dehydration",
                    causes: "Common causes of fever:\n• Viral infections (flu, cold, COVID-19)\n• Bacterial infections\n• Heat exhaustion\n• Certain medications\n• Autoimmune disorders\n• Cancer (in some cases)",
                    treatment: "Fever treatment:\n• Rest and stay hydrated\n• Use fever-reducing medications (acetaminophen, ibuprofen)\n• Apply cool compresses\n• Take lukewarm baths\n• Wear light clothing\n• Monitor temperature regularly",
                    when_to_seek_help: "Seek medical attention if:\n• Fever is above 103°F (39.4°C)\n• Fever lasts more than 3 days\n• Severe headache or neck stiffness\n• Difficulty breathing\n• Rash\n• Signs of dehydration\n• In infants under 3 months with any fever"
                },
                hi: {
                    symptoms: "बुखार के लक्षण:\n• शरीर का तापमान बढ़ना (100.4°F/38°C से अधिक)\n• ठंड लगना और कंपकंपी\n• पसीना आना\n• सिरदर्द\n• मांसपेशियों में दर्द\n• थकान\n• भूख न लगना",
                    causes: "बुखार के सामान्य कारण:\n• वायरल संक्रमण (फ्लू, सर्दी, COVID-19)\n• बैक्टीरियल संक्रमण\n• गर्मी की थकावट\n• कुछ दवाएं",
                    treatment: "बुखार का उपचार:\n• आराम करें और हाइड्रेटेड रहें\n• बुखार कम करने वाली दवाएं लें\n• ठंडे कपड़े पहनें\n• तापमान की नियमित निगरानी करें"
                },
                ta: {
                    symptoms: "காய்ச்சல் அறிகுறிகள்:\n• உடல் வெப்பநிலை அதிகரிப்பு (100.4°F/38°C க்கு மேல்)\n• குளிர் மற்றும் நடுக்கம்\n• வியர்வை\n• தலைவலி\n• தசை வலி\n• சோர்வு",
                    causes: "காய்ச்சலின் பொதுவான காரணங்கள்:\n• வைரஸ் தொற்று (காய்ச்சல், சளி, COVID-19)\n• பாக்டீரியா தொற்று\n• வெப்ப களைப்பு",
                    treatment: "காய்ச்சல் சிகிச்சை:\n• ஓய்வு எடுத்து நீரேற்றம் செய்யுங்கள்\n• காய்ச்சல் குறைக்கும் மருந்துகள் எடுக்கவும்\n• குளிர்ந்த துணிகளை அணியுங்கள்"
                },
                te: {
                    symptoms: "జ్వరం లక్షణాలు:\n• శరీర ఉష్ణోగ్రత పెరగడం (100.4°F/38°C కంటే ఎక్కువ)\n• చలి మరియు వణుకు\n• చెమట\n• తలనొప్పి\n• కండరాల నొప్పి\n• అలసట",
                    causes: "జ్వరం యొక్క సాధారణ కారణాలు:\n• వైరల్ ఇన్ఫెక్షన్ (ఫ్లూ, కోల్డ్, COVID-19)\n• బ్యాక్టీరియా ఇన్ఫెక్షన్\n• వేడి అలసట",
                    treatment: "జ్వరం చికిత్స:\n• విశ్రాంతి తీసుకోండి మరియు హైడ్రేటెడ్‌గా ఉండండి\n• జ్వరం తగ్గించే మందులు తీసుకోండి\n• చల్లని బట్టలు ధరించండి"
                },
                bn: {
                    symptoms: "জ্বরের লক্ষণ:\n• শরীরের তাপমাত্রা বৃদ্ধি (100.4°F/38°C এর উপরে)\n• ঠান্ডা লাগা এবং কাঁপুনি\n• ঘাম\n• মাথাব্যথা\n• পেশী ব্যথা\n• ক্লান্তি",
                    causes: "জ্বরের সাধারণ কারণ:\n• ভাইরাল সংক্রমণ (ফ্লু, সর্দি, COVID-19)\n• ব্যাকটেরিয়াল সংক্রমণ\n• তাপ ক্লান্তি",
                    treatment: "জ্বরের চিকিৎসা:\n• বিশ্রাম নিন এবং হাইড্রেটেড থাকুন\n• জ্বর কমানোর ওষুধ নিন\n• হালকা পোশাক পরুন"
                }
            },

            // Headache
            headache: {
                en: {
                    types: "Types of headaches:\n• Tension headaches (most common)\n• Migraine headaches\n• Cluster headaches\n• Sinus headaches\n• Hormone headaches\n• Caffeine withdrawal headaches",
                    symptoms: "Headache symptoms:\n• Throbbing or pulsing pain\n• Pressure or tightness\n• Sensitivity to light/sound\n• Nausea\n• Dizziness\n• Visual disturbances (in migraine)",
                    causes: "Common causes:\n• Stress and tension\n• Dehydration\n• Lack of sleep\n• Caffeine withdrawal\n• Hormonal changes\n• Weather changes\n• Certain foods\n• Eye strain",
                    treatment: "Treatment options:\n• Over-the-counter pain relievers\n• Rest in a dark, quiet room\n• Apply cold or warm compress\n• Stay hydrated\n• Gentle neck massage\n• Relaxation techniques\n• Regular sleep schedule"
                },
                hi: {
                    types: "सिरदर्द के प्रकार:\n• तनाव सिरदर्द (सबसे आम)\n• माइग्रेन\n• क्लस्टर सिरदर्द\n• साइनस सिरदर्द",
                    symptoms: "सिरदर्द के लक्षण:\n• धड़कन या स्पंदन दर्द\n• दबाव या जकड़न\n• प्रकाश/ध्वनि के प्रति संवेदनशीलता\n• मतली",
                    causes: "सामान्य कारण:\n• तनाव\n• निर्जलीकरण\n• नींद की कमी\n• कैफीन की वापसी",
                    treatment: "उपचार विकल्प:\n• दर्द निवारक दवाएं\n• अंधेरे, शांत कमरे में आराम\n• ठंडा या गर्म सेक\n• हाइड्रेटेड रहना"
                }
            },

            // Cough
            cough: {
                en: {
                    types: "Types of cough:\n• Dry cough (non-productive)\n• Wet cough (productive with phlegm)\n• Acute cough (short-term)\n• Chronic cough (long-term)\n• Whooping cough\n• Croup cough",
                    causes: "Common causes:\n• Viral infections (cold, flu)\n• Bacterial infections\n• Allergies\n• Asthma\n• GERD (acid reflux)\n• Smoking\n• Air pollution\n• Post-nasal drip",
                    symptoms: "Cough symptoms:\n• Persistent coughing\n• Sore throat\n• Chest congestion\n• Difficulty breathing\n• Wheezing\n• Fever (if infection present)\n• Fatigue",
                    treatment: "Treatment:\n• Stay hydrated\n• Use honey for soothing\n• Steam inhalation\n• Over-the-counter cough medicines\n• Avoid irritants\n• Rest\n• Humidifier use"
                },
                hi: {
                    types: "खांसी के प्रकार:\n• सूखी खांसी\n• गीली खांसी (बलगम के साथ)\n• तीव्र खांसी\n• पुरानी खांसी",
                    causes: "सामान्य कारण:\n• वायरल संक्रमण\n• एलर्जी\n• अस्थमा\n• धूम्रपान\n• वायु प्रदूषण",
                    symptoms: "खांसी के लक्षण:\n• लगातार खांसी\n• गले में खराश\n• छाती में जमाव\n• सांस लेने में कठिनाई",
                    treatment: "उपचार:\n• हाइड्रेटेड रहना\n• शहद का उपयोग\n• भाप लेना\n• आराम करना"
                }
            },

            // Pain Management
            pain: {
                en: {
                    types: "Types of pain:\n• Acute pain (short-term)\n• Chronic pain (long-term)\n• Neuropathic pain (nerve pain)\n• Nociceptive pain (tissue damage)\n• Referred pain\n• Phantom pain",
                    causes: "Common causes:\n• Injury or trauma\n• Inflammation\n• Arthritis\n• Nerve damage\n• Muscle strain\n• Headaches\n• Back problems\n• Surgery",
                    management: "Pain management:\n• Rest and immobilization\n• Ice/heat therapy\n• Over-the-counter pain relievers\n• Physical therapy\n• Massage\n• Relaxation techniques\n• Proper posture\n• Regular exercise"
                },
                hi: {
                    types: "दर्द के प्रकार:\n• तीव्र दर्द (अल्पकालिक)\n• पुराना दर्द (दीर्घकालिक)\n• न्यूरोपैथिक दर्द\n• नोसिसेप्टिव दर्द",
                    causes: "सामान्य कारण:\n• चोट या आघात\n• सूजन\n• गठिया\n• तंत्रिका क्षति\n• मांसपेशियों में खिंचाव",
                    management: "दर्द प्रबंधन:\n• आराम और स्थिरीकरण\n• बर्फ/गर्मी चिकित्सा\n• दर्द निवारक दवाएं\n• मालिश\n• आराम तकनीक"
                }
            },

            // Emergency Situations
            emergency: {
                en: {
                    signs: "Emergency warning signs:\n• Severe chest pain\n• Difficulty breathing\n• Severe bleeding\n• Loss of consciousness\n• Severe allergic reaction\n• Signs of stroke\n• Severe burns\n• Poisoning",
                    response: "Emergency response:\n• Call emergency services (911/108)\n• Stay calm and assess the situation\n• Provide first aid if trained\n• Keep the person comfortable\n• Don't move injured person unless necessary\n• Gather important medical information",
                    first_aid: "Basic first aid:\n• Check for responsiveness\n• Clear airway if needed\n• Control bleeding with pressure\n• Treat for shock\n• Perform CPR if trained\n• Use AED if available"
                },
                hi: {
                    signs: "आपातकालीन चेतावनी संकेत:\n• गंभीर छाती दर्द\n• सांस लेने में कठिनाई\n• गंभीर रक्तस्राव\n• चेतना की हानि\n• गंभीर एलर्जी प्रतिक्रिया",
                    response: "आपातकालीन प्रतिक्रिया:\n• आपातकालीन सेवाओं को कॉल करें (108)\n• शांत रहें और स्थिति का आकलन करें\n• प्राथमिक चिकित्सा प्रदान करें\n• व्यक्ति को आरामदायक रखें"
                }
            },

            // Diabetes
            diabetes: {
                en: {
                    types: "Types of diabetes:\n• Type 1 diabetes (insulin-dependent)\n• Type 2 diabetes (most common)\n• Gestational diabetes\n• Prediabetes",
                    symptoms: "Diabetes symptoms:\n• Increased thirst\n• Frequent urination\n• Extreme hunger\n• Unexplained weight loss\n• Fatigue\n• Blurred vision\n• Slow-healing sores\n• Frequent infections",
                    management: "Diabetes management:\n• Blood sugar monitoring\n• Healthy diet (low carb, high fiber)\n• Regular exercise\n• Medication adherence\n• Regular check-ups\n• Foot care\n• Stress management\n• Weight management"
                },
                hi: {
                    types: "मधुमेह के प्रकार:\n• टाइप 1 मधुमेह\n• टाइप 2 मधुमेह (सबसे आम)\n• गर्भावधि मधुमेह\n• प्रीडायबिटीज",
                    symptoms: "मधुमेह के लक्षण:\n• अत्यधिक प्यास\n• बार-बार पेशाब आना\n• अत्यधिक भूख\n• अस्पष्टीकृत वजन घटना\n• थकान",
                    management: "मधुमेह प्रबंधन:\n• रक्त शर्करा की निगरानी\n• स्वस्थ आहार\n• नियमित व्यायाम\n• दवा का पालन\n• नियमित जांच"
                }
            },

            // Blood Pressure
            blood_pressure: {
                en: {
                    levels: "Blood pressure levels:\n• Normal: Less than 120/80 mmHg\n• Elevated: 120-129/<80 mmHg\n• Stage 1 Hypertension: 130-139/80-89 mmHg\n• Stage 2 Hypertension: 140/90 mmHg or higher\n• Hypertensive Crisis: >180/120 mmHg",
                    symptoms: "High blood pressure symptoms:\n• Often no symptoms (silent killer)\n• Headaches\n• Shortness of breath\n• Nosebleeds\n• Dizziness\n• Chest pain\n• Visual changes",
                    management: "Blood pressure management:\n• Low-sodium diet (DASH diet)\n• Regular exercise\n• Weight management\n• Stress reduction\n• Limit alcohol\n• Quit smoking\n• Medication adherence\n• Regular monitoring"
                },
                hi: {
                    levels: "रक्तचाप स्तर:\n• सामान्य: 120/80 mmHg से कम\n• उच्च: 120-129/<80 mmHg\n• चरण 1 उच्च रक्तचाप: 130-139/80-89 mmHg\n• चरण 2 उच्च रक्तचाप: 140/90 mmHg या अधिक",
                    symptoms: "उच्च रक्तचाप के लक्षण:\n• अक्सर कोई लक्षण नहीं\n• सिरदर्द\n• सांस की तकलीफ\n• नाक से खून बहना\n• चक्कर आना",
                    management: "रक्तचाप प्रबंधन:\n• कम सोडियम आहार\n• नियमित व्यायाम\n• वजन प्रबंधन\n• तनाव कम करना\n• धूम्रपान छोड़ना"
                }
            }
        };
    }

    getResponse(query, language = 'en') {
        const lowerQuery = query.toLowerCase();
        
        // MedTech queries
        if (lowerQuery.includes('medtech') || lowerQuery.includes('what is medtech') || 
            lowerQuery.includes('about medtech') || lowerQuery.includes('medtech features')) {
            return this.getMedTechResponse(language);
        }
        
        // Fever queries
        if (lowerQuery.includes('fever') || lowerQuery.includes('temperature') || 
            lowerQuery.includes('बुखार') || lowerQuery.includes('காய்ச்சல்') || 
            lowerQuery.includes('జ్వరం') || lowerQuery.includes('জ্বর')) {
            return this.getFeverResponse(lowerQuery, language);
        }
        
        // Headache queries
        if (lowerQuery.includes('headache') || lowerQuery.includes('head pain') || 
            lowerQuery.includes('सिरदर्द') || lowerQuery.includes('தலைவलி') || 
            lowerQuery.includes('తలనొప్పి') || lowerQuery.includes('মাথাব্যথা')) {
            return this.getHeadacheResponse(lowerQuery, language);
        }
        
        // Cough queries
        if (lowerQuery.includes('cough') || lowerQuery.includes('coughing') || 
            lowerQuery.includes('खांसी') || lowerQuery.includes('இருமல்') || 
            lowerQuery.includes('దగ్గు') || lowerQuery.includes('কাশি')) {
            return this.getCoughResponse(lowerQuery, language);
        }
        
        // Pain queries
        if (lowerQuery.includes('pain') || lowerQuery.includes('ache') || 
            lowerQuery.includes('दर्द') || lowerQuery.includes('வலி') || 
            lowerQuery.includes('నొప్పి') || lowerQuery.includes('ব্যথা')) {
            return this.getPainResponse(lowerQuery, language);
        }
        
        // Emergency queries
        if (lowerQuery.includes('emergency') || lowerQuery.includes('urgent') || 
            lowerQuery.includes('आपातकाल') || lowerQuery.includes('அவசரம்') || 
            lowerQuery.includes('అత్యవసర') || lowerQuery.includes('জরুরি')) {
            return this.getEmergencyResponse(lowerQuery, language);
        }
        
        // Diabetes queries
        if (lowerQuery.includes('diabetes') || lowerQuery.includes('blood sugar') || 
            lowerQuery.includes('मधुमेह') || lowerQuery.includes('நீரிழிவு') || 
            lowerQuery.includes('మధుమేహం') || lowerQuery.includes('ডায়াবেটিস')) {
            return this.getDiabetesResponse(lowerQuery, language);
        }
        
        // Blood pressure queries
        if (lowerQuery.includes('blood pressure') || lowerQuery.includes('hypertension') || 
            lowerQuery.includes('रक्तचाप') || lowerQuery.includes('இரத்த அழுத்தம்') || 
            lowerQuery.includes('రక్తపోటు') || lowerQuery.includes('রক্তচাপ')) {
            return this.getBloodPressureResponse(lowerQuery, language);
        }
        
        return null; // No specific response found
    }

    getMedTechResponse(language) {
        const data = this.knowledgeBase.medtech[language] || this.knowledgeBase.medtech.en;
        return `🏥 **MedTech Platform**

${data.what_is_medtech}

**🌟 Key Features:**
${data.features}

**🎯 Our Mission:**
${data.mission}

**💻 Technology:**
${data.technology}

*MedTech is committed to revolutionizing healthcare through AI-powered diagnostic tools and comprehensive medical knowledge.*`;
    }

    getFeverResponse(query, language) {
        const data = this.knowledgeBase.fever[language] || this.knowledgeBase.fever.en;
        
        if (query.includes('symptom')) {
            return `🌡️ **Fever Symptoms**

${data.symptoms}

**📋 Additional Information:**
${data.causes}

**💊 Treatment:**
${data.treatment}

**⚠️ When to Seek Help:**
${data.when_to_seek_help}

*Always consult with a healthcare provider for proper diagnosis and treatment.*`;
        }
        
        return `🌡️ **Fever Information**

**📋 Symptoms:**
${data.symptoms}

**🔍 Common Causes:**
${data.causes}

**💊 Treatment Options:**
${data.treatment}

**⚠️ Emergency Signs:**
${data.when_to_seek_help}

*Monitor temperature regularly and seek medical attention if symptoms worsen.*`;
    }

    getHeadacheResponse(query, language) {
        const data = this.knowledgeBase.headache[language] || this.knowledgeBase.headache.en;
        
        return `🤕 **Headache Information**

**📋 Types:**
${data.types}

**🔍 Symptoms:**
${data.symptoms}

**🔍 Common Causes:**
${data.causes}

**💊 Treatment Options:**
${data.treatment}

*If headaches are severe, frequent, or accompanied by other symptoms, consult a healthcare provider.*`;
    }

    getCoughResponse(query, language) {
        const data = this.knowledgeBase.cough[language] || this.knowledgeBase.cough.en;
        
        return `🤧 **Cough Information**

**📋 Types:**
${data.types}

**🔍 Common Causes:**
${data.causes}

**📋 Symptoms:**
${data.symptoms}

**💊 Treatment:**
${data.treatment}

*If cough persists for more than 2-3 weeks or is accompanied by fever, seek medical attention.*`;
    }

    getPainResponse(query, language) {
        const data = this.knowledgeBase.pain[language] || this.knowledgeBase.pain.en;
        
        return `🩹 **Pain Management**

**📋 Types of Pain:**
${data.types}

**🔍 Common Causes:**
${data.causes}

**💊 Management Strategies:**
${data.management}

*For persistent or severe pain, consult with a healthcare provider for proper evaluation and treatment.*`;
    }

    getEmergencyResponse(query, language) {
        const data = this.knowledgeBase.emergency[language] || this.knowledgeBase.emergency.en;
        
        return `🚨 **Emergency Information**

**⚠️ Warning Signs:**
${data.signs}

**📞 Emergency Response:**
${data.response}

**🩹 Basic First Aid:**
${data.first_aid}

**🚑 Emergency Numbers:**
• India: 108
• USA: 911
• UK: 999
• Australia: 000

*In case of emergency, call emergency services immediately.*`;
    }

    getDiabetesResponse(query, language) {
        const data = this.knowledgeBase.diabetes[language] || this.knowledgeBase.diabetes.en;
        
        return `🩸 **Diabetes Information**

**📋 Types:**
${data.types}

**📋 Symptoms:**
${data.symptoms}

**💊 Management:**
${data.management}

*Regular monitoring and lifestyle management are crucial for diabetes control. Consult with a healthcare provider for personalized treatment.*`;
    }

    getBloodPressureResponse(query, language) {
        const data = this.knowledgeBase.blood_pressure[language] || this.knowledgeBase.blood_pressure.en;
        
        return `🩸 **Blood Pressure Information**

**📊 Blood Pressure Levels:**
${data.levels}

**📋 Symptoms:**
${data.symptoms}

**💊 Management:**
${data.management}

*Regular monitoring and lifestyle modifications are essential for blood pressure control. Consult with a healthcare provider for personalized treatment.*`;
    }
}

// Global instance
window.chatbotKnowledgeBase = new ChatbotKnowledgeBase();
