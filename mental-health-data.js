// Mental Health Data Loader and Processor
class MentalHealthData {
    constructor() {
        this.data = [];
        this.loaded = false;
    }

    async loadData() {
        try {
            const response = await fetch('mentalhealth.csv');
            const csvText = await response.text();
            this.data = this.parseCSV(csvText);
            this.loaded = true;
            console.log('Mental health data loaded successfully:', this.data.length, 'conditions');
            return true;
        } catch (error) {
            console.error('Error loading mental health data:', error);
            // Fallback to hardcoded data
            this.data = this.getFallbackData();
            this.loaded = true;
            return false;
        }
    }

    parseCSV(csvText) {
        const lines = csvText.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        const data = [];

        for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim()) {
                const values = this.parseCSVLine(lines[i]);
                if (values.length === headers.length) {
                    const row = {};
                    headers.forEach((header, index) => {
                        row[header] = values[index];
                    });
                    data.push(row);
                }
            }
        }
        return data;
    }

    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                result.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        
        result.push(current.trim());
        return result;
    }

    getFallbackData() {
        return [
            {
                condition: "Anxiety",
                symptoms: "Restlessness, excessive worry, panic attacks, difficulty concentrating, sleep problems",
                treatment: "Cognitive Behavioral Therapy (CBT), medication (SSRIs), relaxation techniques",
                self_care: "Deep breathing exercises, regular exercise, mindfulness meditation, adequate sleep",
                emergency_signs: "Severe panic attacks, suicidal thoughts, inability to function daily",
                resources: "National Suicide Prevention Lifeline: 988"
            },
            {
                condition: "Depression",
                symptoms: "Persistent sadness, loss of interest, fatigue, changes in appetite, sleep disturbances",
                treatment: "Antidepressants, psychotherapy, light therapy",
                self_care: "Regular exercise, social connections, healthy diet, maintaining routine",
                emergency_signs: "Suicidal ideation, self-harm, complete social isolation",
                resources: "Crisis Text Line: Text HOME to 741741"
            },
            {
                condition: "Bipolar Disorder",
                symptoms: "Mood swings, manic episodes, depressive episodes, racing thoughts",
                treatment: "Mood stabilizers, antipsychotics, psychotherapy",
                self_care: "Regular sleep schedule, avoiding triggers, mood tracking",
                emergency_signs: "Severe manic episodes, suicidal thoughts, psychosis",
                resources: "National Alliance on Mental Illness (NAMI): 1-800-950-6264"
            },
            {
                condition: "PTSD",
                symptoms: "Flashbacks, nightmares, hypervigilance, avoidance behaviors",
                treatment: "Trauma-focused therapy, EMDR, medication",
                self_care: "Grounding techniques, gradual exposure, support groups",
                emergency_signs: "Severe dissociation, self-harm, substance abuse",
                resources: "Veterans Crisis Line: 1-800-273-8255"
            },
            {
                condition: "OCD",
                symptoms: "Obsessive thoughts, compulsive behaviors, anxiety",
                treatment: "Exposure and Response Prevention (ERP), SSRIs",
                self_care: "Mindfulness, gradual exposure, routine maintenance",
                emergency_signs: "Severe compulsions affecting daily life, self-harm",
                resources: "International OCD Foundation: 617-973-5801"
            }
        ];
    }

    findCondition(query) {
        if (!this.loaded) return null;
        
        const lowerQuery = query.toLowerCase();
        
        // Direct condition match
        for (const condition of this.data) {
            if (condition.condition.toLowerCase().includes(lowerQuery)) {
                return condition;
            }
        }
        
        // Symptom-based search
        for (const condition of this.data) {
            const symptoms = condition.symptoms.toLowerCase();
            if (symptoms.includes(lowerQuery)) {
                return condition;
            }
        }
        
        // Keyword-based search
        const keywords = {
            'anxiety': 'Anxiety',
            'worry': 'Anxiety',
            'panic': 'Anxiety',
            'depression': 'Depression',
            'sad': 'Depression',
            'bipolar': 'Bipolar Disorder',
            'manic': 'Bipolar Disorder',
            'ptsd': 'PTSD',
            'trauma': 'PTSD',
            'flashback': 'PTSD',
            'ocd': 'OCD',
            'obsessive': 'OCD',
            'compulsive': 'OCD',
            'eating disorder': 'Eating Disorders',
            'anorexia': 'Eating Disorders',
            'bulimia': 'Eating Disorders',
            'adhd': 'ADHD',
            'attention': 'ADHD',
            'hyperactive': 'ADHD',
            'schizophrenia': 'Schizophrenia',
            'psychosis': 'Schizophrenia',
            'hallucination': 'Schizophrenia',
            'substance abuse': 'Substance Use Disorder',
            'addiction': 'Substance Use Disorder',
            'alcohol': 'Substance Use Disorder',
            'drug': 'Substance Use Disorder',
            'sleep disorder': 'Sleep Disorders',
            'insomnia': 'Sleep Disorders',
            'sleep': 'Sleep Disorders'
        };
        
        for (const [keyword, conditionName] of Object.entries(keywords)) {
            if (lowerQuery.includes(keyword)) {
                return this.data.find(c => c.condition === conditionName);
            }
        }
        
        return null;
    }

    getMentalHealthResponse(query) {
        const condition = this.findCondition(query);
        
        if (condition) {
            return {
                type: 'condition_info',
                condition: condition.condition,
                symptoms: condition.symptoms,
                treatment: condition.treatment,
                self_care: condition.self_care,
                emergency_signs: condition.emergency_signs,
                resources: condition.resources
            };
        }
        
        return null;
    }

    getGeneralMentalHealthAdvice() {
        return {
            type: 'general_advice',
            message: "Mental health is important for overall well-being. Here are some general tips:\n\n• Practice self-care regularly\n• Maintain social connections\n• Get adequate sleep\n• Exercise regularly\n• Practice mindfulness or meditation\n• Seek professional help when needed\n• Don't hesitate to reach out for support",
            resources: "If you're in crisis, please contact:\n• National Suicide Prevention Lifeline: 988\n• Crisis Text Line: Text HOME to 741741\n• Emergency Services: 911"
        };
    }
}

// Global instance
window.mentalHealthData = new MentalHealthData();
