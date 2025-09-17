// Comprehensive Diagnostic Guide System
const diagnosticGuides = {
    // Infectious Diseases
    'malaria': {
        title: 'Malaria Diagnostic Protocol',
        category: 'Infectious Disease',
        severity: 'High',
        symptoms: [
            'High fever (38.5°C or above)',
            'Chills and rigors',
            'Profuse sweating',
            'Severe headache',
            'Nausea and vomiting',
            'Body aches and muscle pain',
            'Fatigue and weakness',
            'Anemia (pale skin, weakness)',
            'Jaundice (yellow skin/eyes)',
            'Confusion or altered consciousness'
        ],
        vitalSigns: {
            temperature: '>38.5°C',
            pulse: '>100 bpm',
            bp: 'May be low',
            spo2: 'Monitor for respiratory distress'
        },
        diagnosticTests: [
            'Blood smear for malaria parasites (Gold standard)',
            'Rapid Diagnostic Test (RDT)',
            'Complete Blood Count (CBC)',
            'Peripheral blood film',
            'Malaria antigen test',
            'PCR for species identification'
        ],
        dailyChecklist: [
            'Monitor temperature every 4 hours',
            'Check for signs of severe malaria',
            'Monitor urine output and color',
            'Check for jaundice progression',
            'Monitor consciousness level',
            'Ensure adequate hydration',
            'Take antimalarial medications as prescribed',
            'Check for signs of anemia',
            'Monitor for complications (cerebral malaria, renal failure)',
            'Follow up with healthcare provider'
        ],
        treatment: {
            uncomplicated: [
                'Artemisinin-based combination therapy (ACT)',
                'Chloroquine (if sensitive)',
                'Symptomatic treatment for fever',
                'Adequate hydration',
                'Bed rest'
            ],
            severe: [
                'Immediate hospitalization',
                'Intravenous artesunate',
                'Supportive care',
                'Blood transfusion if severe anemia',
                'Management of complications'
            ]
        },
        redFlags: [
            'Altered consciousness or coma',
            'Severe anemia (Hb <7 g/dL)',
            'Renal failure',
            'Pulmonary edema',
            'Hypoglycemia',
            'Acidosis',
            'Shock'
        ]
    },

    'dengue': {
        title: 'Dengue Fever Diagnostic Protocol',
        category: 'Viral Infection',
        severity: 'High',
        symptoms: [
            'Sudden high fever (39-40°C)',
            'Severe headache',
            'Pain behind the eyes',
            'Muscle and joint pain',
            'Nausea and vomiting',
            'Skin rash (after 3-4 days)',
            'Mild bleeding (nose, gums)',
            'Fatigue and weakness'
        ],
        vitalSigns: {
            temperature: '39-40°C',
            pulse: 'May be weak',
            bp: 'Monitor for hypotension',
            spo2: 'Normal unless complications'
        },
        diagnosticTests: [
            'Dengue NS1 antigen test',
            'Dengue IgM/IgG antibodies',
            'Complete Blood Count (CBC)',
            'Platelet count',
            'Hematocrit',
            'Liver function tests',
            'Coagulation profile'
        ],
        dailyChecklist: [
            'Monitor temperature every 4 hours',
            'Check platelet count daily',
            'Monitor for warning signs',
            'Ensure adequate hydration',
            'Check for bleeding manifestations',
            'Monitor blood pressure',
            'Check for abdominal pain',
            'Monitor urine output',
            'Avoid NSAIDs',
            'Follow up with healthcare provider'
        ],
        treatment: {
            mild: [
                'Symptomatic treatment',
                'Adequate hydration',
                'Paracetamol for fever',
                'Bed rest',
                'Avoid NSAIDs'
            ],
            severe: [
                'Immediate hospitalization',
                'Intravenous fluids',
                'Platelet transfusion if needed',
                'Supportive care',
                'Close monitoring'
            ]
        },
        redFlags: [
            'Severe abdominal pain',
            'Persistent vomiting',
            'Fluid accumulation',
            'Mucosal bleeding',
            'Lethargy or restlessness',
            'Liver enlargement',
            'Rapid drop in platelet count'
        ]
    },

    'typhoid': {
        title: 'Typhoid Fever Diagnostic Protocol',
        category: 'Bacterial Infection',
        severity: 'High',
        symptoms: [
            'Gradual onset of fever',
            'Headache and malaise',
            'Rose-colored spots on trunk',
            'Constipation or diarrhea',
            'Abdominal pain and tenderness',
            'Hepatosplenomegaly',
            'Relative bradycardia',
            'Dry cough',
            'Confusion (typhoid state)'
        ],
        vitalSigns: {
            temperature: 'Step-ladder pattern',
            pulse: 'Relative bradycardia',
            bp: 'May be low',
            spo2: 'Normal unless complications'
        },
        diagnosticTests: [
            'Blood culture (Gold standard)',
            'Widal test',
            'Typhoid IgM/IgG',
            'Stool culture',
            'Urine culture',
            'Complete Blood Count',
            'Liver function tests'
        ],
        dailyChecklist: [
            'Monitor temperature pattern',
            'Check for rose spots',
            'Monitor abdominal symptoms',
            'Check for signs of complications',
            'Ensure adequate nutrition',
            'Monitor hydration status',
            'Take prescribed antibiotics',
            'Check for signs of perforation',
            'Monitor consciousness level',
            'Follow up with healthcare provider'
        ],
        treatment: {
            uncomplicated: [
                'Ceftriaxone or Ciprofloxacin',
                'Adequate hydration',
                'Symptomatic treatment',
                'Bed rest',
                'Soft diet'
            ],
            severe: [
                'Immediate hospitalization',
                'Intravenous antibiotics',
                'Supportive care',
                'Surgical intervention if perforation',
                'Close monitoring'
            ]
        },
        redFlags: [
            'Intestinal perforation',
            'Gastrointestinal bleeding',
            'Typhoid encephalopathy',
            'Septic shock',
            'Hepatitis',
            'Myocarditis'
        ]
    },

    // Non-communicable Diseases
    'diabetes': {
        title: 'Diabetes Mellitus Diagnostic Protocol',
        category: 'Endocrine Disorder',
        severity: 'Medium',
        symptoms: [
            'Excessive thirst (polydipsia)',
            'Frequent urination (polyuria)',
            'Unexplained weight loss',
            'Increased hunger (polyphagia)',
            'Fatigue and weakness',
            'Blurred vision',
            'Slow-healing wounds',
            'Frequent infections',
            'Tingling in hands/feet'
        ],
        vitalSigns: {
            temperature: 'Normal',
            pulse: 'May be elevated',
            bp: 'Monitor for hypertension',
            spo2: 'Normal'
        },
        diagnosticTests: [
            'Fasting Blood Glucose (FBG)',
            'Random Blood Glucose (RBG)',
            'HbA1c (Glycated Hemoglobin)',
            'Oral Glucose Tolerance Test (OGTT)',
            'Urine glucose and ketones',
            'Lipid profile',
            'Kidney function tests'
        ],
        dailyChecklist: [
            'Check blood glucose levels (morning and evening)',
            'Monitor blood pressure',
            'Check feet for wounds or infections',
            'Take prescribed medications',
            'Follow diabetic diet',
            'Exercise for 30 minutes',
            'Check urine for ketones if glucose >250 mg/dL',
            'Monitor weight',
            'Check for signs of hypoglycemia',
            'Follow up with healthcare provider'
        ],
        treatment: {
            type1: [
                'Insulin therapy',
                'Blood glucose monitoring',
                'Carbohydrate counting',
                'Regular exercise',
                'Dietary management'
            ],
            type2: [
                'Metformin (first-line)',
                'Other oral medications',
                'Insulin if needed',
                'Lifestyle modifications',
                'Regular monitoring'
            ]
        },
        redFlags: [
            'Diabetic ketoacidosis (DKA)',
            'Hyperosmolar hyperglycemic state',
            'Severe hypoglycemia',
            'Diabetic foot ulcer',
            'Vision changes',
            'Chest pain or shortness of breath'
        ]
    },

    'hypertension': {
        title: 'Hypertension Diagnostic Protocol',
        category: 'Cardiovascular Disease',
        severity: 'Medium',
        symptoms: [
            'Often asymptomatic',
            'Headaches (especially morning)',
            'Shortness of breath',
            'Nosebleeds',
            'Dizziness',
            'Chest pain',
            'Visual changes',
            'Fatigue'
        ],
        vitalSigns: {
            temperature: 'Normal',
            pulse: 'May be elevated',
            bp: '>140/90 mmHg',
            spo2: 'Normal'
        },
        diagnosticTests: [
            'Blood pressure monitoring',
            'ECG (Electrocardiogram)',
            'Echocardiogram',
            'Blood tests (Creatinine, BUN, Electrolytes)',
            'Urinalysis',
            'Lipid profile',
            'Fundus examination'
        ],
        dailyChecklist: [
            'Measure blood pressure twice daily',
            'Take antihypertensive medications',
            'Monitor salt intake',
            'Check for swelling in legs',
            'Exercise regularly',
            'Avoid smoking and alcohol',
            'Monitor weight',
            'Check for side effects of medications',
            'Monitor for signs of complications',
            'Follow up with healthcare provider'
        ],
        treatment: {
            lifestyle: [
                'DASH diet',
                'Regular exercise',
                'Weight management',
                'Salt restriction',
                'Smoking cessation',
                'Alcohol moderation'
            ],
            medication: [
                'ACE inhibitors',
                'ARBs',
                'Diuretics',
                'Calcium channel blockers',
                'Beta-blockers'
            ]
        },
        redFlags: [
            'Hypertensive crisis (>180/120)',
            'Chest pain',
            'Shortness of breath',
            'Severe headache',
            'Visual changes',
            'Confusion',
            'Nausea and vomiting'
        ]
    },

    'pneumonia': {
        title: 'Pneumonia Diagnostic Protocol',
        category: 'Respiratory Infection',
        severity: 'High',
        symptoms: [
            'Cough with phlegm',
            'High fever',
            'Chest pain',
            'Shortness of breath',
            'Fatigue and weakness',
            'Sweating and chills',
            'Nausea and vomiting',
            'Confusion (especially in elderly)',
            'Bluish lips or nails'
        ],
        vitalSigns: {
            temperature: '>38°C',
            pulse: '>100 bpm',
            bp: 'May be low',
            spo2: '<95%'
        },
        diagnosticTests: [
            'Chest X-ray',
            'Blood tests (CBC, CRP, Procalcitonin)',
            'Sputum culture',
            'Blood culture',
            'Pulse oximetry',
            'Arterial blood gas',
            'Urine antigen tests'
        ],
        dailyChecklist: [
            'Monitor respiratory rate',
            'Check oxygen saturation',
            'Take prescribed antibiotics',
            'Ensure adequate rest',
            'Stay hydrated',
            'Monitor temperature',
            'Practice deep breathing exercises',
            'Check for signs of improvement',
            'Monitor for complications',
            'Follow up with healthcare provider'
        ],
        treatment: {
            community: [
                'Amoxicillin or Azithromycin',
                'Supportive care',
                'Adequate hydration',
                'Oxygen if needed',
                'Rest'
            ],
            hospital: [
                'Intravenous antibiotics',
                'Oxygen therapy',
                'Respiratory support',
                'Fluid management',
                'Close monitoring'
            ]
        },
        redFlags: [
            'Severe respiratory distress',
            'Oxygen saturation <90%',
            'Confusion or altered consciousness',
            'Septic shock',
            'Pleural effusion',
            'Respiratory failure'
        ]
    }
};

// Function to generate comprehensive diagnostic guide
function generateComprehensiveGuide(disease) {
    const diseaseLower = disease.toLowerCase();
    const guide = diagnosticGuides[diseaseLower];
    
    if (!guide) {
        return generateGenericGuide(disease);
    }

    return `
        <div class="comprehensive-guide">
            <div class="guide-header">
                <h2>${guide.title}</h2>
                <div class="guide-meta">
                    <span class="category">${guide.category}</span>
                    <span class="severity ${guide.severity.toLowerCase()}">${guide.severity} Priority</span>
                </div>
            </div>

            <div class="guide-section">
                <h3>🔍 Key Symptoms to Monitor</h3>
                <div class="checklist">
                    ${guide.symptoms.map((symptom, index) => `
                        <div class="checklist-item">
                            <input type="checkbox" id="symptom-${index}">
                            <label for="symptom-${index}">${symptom}</label>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="guide-section">
                <h3>📊 Vital Signs to Track</h3>
                <div class="vital-signs">
                    <div class="vital-item">
                        <strong>Temperature:</strong> ${guide.vitalSigns.temperature}
                    </div>
                    <div class="vital-item">
                        <strong>Pulse:</strong> ${guide.vitalSigns.pulse}
                    </div>
                    <div class="vital-item">
                        <strong>Blood Pressure:</strong> ${guide.vitalSigns.bp}
                    </div>
                    <div class="vital-item">
                        <strong>SpO2:</strong> ${guide.vitalSigns.spo2}
                    </div>
                </div>
            </div>

            <div class="guide-section">
                <h3>🧪 Diagnostic Tests Required</h3>
                <div class="checklist">
                    ${guide.diagnosticTests.map((test, index) => `
                        <div class="checklist-item">
                            <input type="checkbox" id="test-${index}">
                            <label for="test-${index}">${test}</label>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="guide-section">
                <h3>📋 Daily Monitoring Checklist</h3>
                <div class="checklist">
                    ${guide.dailyChecklist.map((item, index) => `
                        <div class="checklist-item">
                            <input type="checkbox" id="daily-${index}">
                            <label for="daily-${index}">${item}</label>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="guide-section">
                <h3>💊 Treatment Options</h3>
                <div class="treatment-options">
                    ${Object.entries(guide.treatment).map(([type, treatments]) => `
                        <div class="treatment-type">
                            <h4>${type.charAt(0).toUpperCase() + type.slice(1)} Treatment:</h4>
                            <ul>
                                ${treatments.map(treatment => `<li>${treatment}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="guide-section red-flags">
                <h3>🚨 Red Flags - Seek Immediate Medical Attention</h3>
                <div class="red-flag-list">
                    ${guide.redFlags.map(flag => `
                        <div class="red-flag-item">⚠️ ${flag}</div>
                    `).join('')}
                </div>
            </div>

            <div class="guide-footer">
                <div class="important-notes">
                    <h4>📝 Important Notes</h4>
                    <ul>
                        <li>This is a general diagnostic guide. Always consult with a qualified healthcare professional.</li>
                        <li>In case of emergency or red flags, seek immediate medical attention.</li>
                        <li>Follow prescribed medications and treatment plans exactly as directed.</li>
                        <li>Regular follow-up appointments are essential for proper management.</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

function generateGenericGuide(disease) {
    return `
        <div class="generic-guide">
            <h2>${disease} Diagnostic Protocol</h2>
            <div class="guide-section">
                <h3>General Diagnostic Approach</h3>
                <p>For ${disease}, please consult with a qualified healthcare professional for proper diagnosis and treatment. The following are general guidelines:</p>
                
                <div class="checklist">
                    <h4>Initial Assessment Checklist</h4>
                    <div class="checklist-item">
                        <input type="checkbox" id="assess-1">
                        <label for="assess-1">Complete medical history</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="assess-2">
                        <label for="assess-2">Physical examination</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="assess-3">
                        <label for="assess-3">Vital signs assessment</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="assess-4">
                        <label for="assess-4">Laboratory tests as indicated</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="assess-5">
                        <label for="assess-5">Imaging studies if needed</label>
                    </div>
                </div>

                <div class="checklist">
                    <h4>Daily Monitoring</h4>
                    <div class="checklist-item">
                        <input type="checkbox" id="monitor-1">
                        <label for="monitor-1">Monitor symptoms regularly</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="monitor-2">
                        <label for="monitor-2">Take prescribed medications</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="monitor-3">
                        <label for="monitor-3">Follow healthcare provider instructions</label>
                    </div>
                    <div class="checklist-item">
                        <input type="checkbox" id="monitor-4">
                        <label for="monitor-4">Maintain regular follow-up appointments</label>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { diagnosticGuides, generateComprehensiveGuide };
}
