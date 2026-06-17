// ==========================================
// CONFIGURATION: ADD YOUR WEB3FORMS KEY HERE
// ==========================================
//const WEB3FORMS_ACCESS_KEY = "4acf1b0d-07da-45d2-ba58-2bf9be2940bb"; 
// Get your free key instantly at https://web3forms.com/

const translations = {
    en: {
        disclaimer: "<strong>Medical Disclaimer:</strong> This is a preliminary screening tool only.",
        title: "Dengue Risk Detection",
        subtitle: "Answer a few questions to assess dengue risk",
        nameLabel: "Enter Patient Name:",
        namePlaceholder: "e.g., John Doe",
        nameAlert: "Please enter a name before starting the assessment.",
        btn: "Start Assessment →",
        questionLabel: "Question",
        sendingEmail: "Sending assessment report to admin...",
        emailSent: "Report securely sent.",
        emailFailed: "Could not send data email. Check connection.",
        questions: [
            "Do you have high fever (102°F–104°F)?",
            "Do you have pain behind the eyes or joint pain?",
            "Do you have nausea or vomiting?",
            "Do you feel extreme fatigue or weakness?"
        ],
        result: {
            high: "Hi {name}, your dengue risk is high. Please consult a doctor immediately.",
            medium: "Hi {name}, your dengue risk is moderate. Monitor symptoms closely.",
            low: "Hi {name}, your dengue risk is low. Stay safe and prevent mosquito bites."
        }
    },
    bn: {
        disclaimer: "<strong>চিকিৎসা সংক্রান্ত বিজ্ঞপ্তি:</strong> এটি একটি প্রাথমিক পরীক্ষা কেবল।",
        title: "ডেঙ্গু বিপদ শনাক্ত পরীক্ষা",
        subtitle: "কিছু প্রশ্নের মাধ্যমে ঝুঁকি যাচাই করুন",
        nameLabel: "রোগীর নাম লিখুন:",
        namePlaceholder: "যেমন: করিম রহমান",
        nameAlert: "দয়া করে পরীক্ষা শুরু করার আগে একটি নাম লিখুন।",
        btn: "পরীক্ষা শুরু করুন →",
        questionLabel: "প্রশ্ন",
        sendingEmail: "অ্যাডমিনের কাছে রিপোর্ট পাঠানো হচ্ছে...",
        emailSent: "রিপোর্টটি সফলভাবে পাঠানো হয়েছে।",
        emailFailed: "ইমেইল পাঠানো যায়নি। ইন্টারনেট কানেকশন চেক করুন।",
        questions: [
            "আপনার কি খুব তীব্র জ্বর (১০২°F–১০৪°F) আছে?",
            "আপনার কি চোখের পেছনে বা জয়েন্টে/গাঁটে তীব্র ব্যথা?",
            "আপনার কি বমি ভাব বা বমি হচ্ছে?",
            "আপনি কি অতিরিক্ত দুর্বলতা বা ক্লান্তি বোধ করছেন?"
        ],
        result: {
            high: "প্রিয় {name}, আপনার ডেঙ্গুর ঝুঁকি বেশি। দ্রুত ডাক্তারের পরামর্শ নিন।",
            medium: "প্রিয় {name}, আপনার ডেঙ্গুর ঝুঁকি মাঝারি। উপসর্গগুলো লক্ষ্য রাখুন।",
            low: "প্রিয় {name}, আপনার ডেঙ্গুর ঝুঁকি কম। সতর্ক থাকুন ও মশার কামড় থেকে বাঁচুন।"
        }
    },
    hi: {
        disclaimer: "<strong>चिकित्सा सूचना:</strong> यह सिर्फ एक प्रारंभिक जांच है।",
        title: "डेंगू जोखिम जांच",
        subtitle: "कुछ सवालों के जवाब दें",
        nameLabel: "मरीज का नाम दर्ज करें:",
        namePlaceholder: "जैसे: राहुल कुमार",
        nameAlert: "कृपया जांच शुरू करने से पहले नाम दर्ज करें।",
        btn: "जांच शुरू करें →",
        questionLabel: "प्रश्न",
        sendingEmail: "एडमिन को रिपोर्ट भेजी जा रही है...",
        emailSent: "रिपोर्ट सुरक्षित रूप से भेज दी गई है।",
        emailFailed: "ईमेल नहीं भेजा जा सका। इंटरनेट कनेक्शन की जांच करें।",
        questions: [
            "क्या आपको तेज बुखार (102°F–104°F) है?",
            "क्या आपकी आंखों के पीछे या जोड़ों में तेज दर्द है?",
            "क्या आपको मतली या उल्टी महसूस हो रही है?",
            "क्या आपको अत्यधिक कमजोरी या थकान महसूस हो रही है?"
        ],
        result: {
            high: "नमस्ते {name}, आपके डेंगू का खतरा अधिक है। तुरंत डॉक्टर से मिलें।",
            medium: "नमस्ते {name}, आपके डेंगू का खतरा मध्यम है। लक्षणों पर नज़र रखें।",
            low: "नमस्ते {name}, आपके डेंगू का खतरा कम है। सुरक्षित रहें और मच्छरों से बचें।"
        }
    }
};

let currentLang = "en";
let currentQuestion = 0;
let answers = [];
let patientName = "";

const thresholds = { high: 70, medium: 40 };

function loadHome() {
    const t = translations[currentLang];
    document.getElementById("txt-disclaimer").innerHTML = t.disclaimer;
    document.getElementById("txt-title").innerText = t.title;
    document.getElementById("txt-subtitle").innerText = t.subtitle;
    document.getElementById("lbl-name").innerText = t.nameLabel;
    document.getElementById("username").placeholder = t.namePlaceholder;
    document.getElementById("txt-btn").innerText = t.btn;
}

function changeLanguage(lang, el) {
    currentLang = lang;
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    el.classList.add("active");
    loadHome();

    if (document.getElementById("assessment").style.display === "block") {
        if (document.getElementById("result").style.display === "block") {
            showResult(); 
        } else {
            updateQuestion(); 
        }
    }
}

function startAssessment() {
    const inputName = document.getElementById("username").value.trim();
    if (!inputName) {
        alert(translations[currentLang].nameAlert);
        return;
    }
    patientName = inputName;
    document.getElementById("home").style.display = "none";
    document.getElementById("assessment").style.display = "block";
    restart();
}

function updateQuestion() {
    const total = translations[currentLang].questions.length;
    document.getElementById("q-counter").innerText =
        `${translations[currentLang].questionLabel} ${currentQuestion + 1} of ${total}`;
    document.getElementById("question").innerText =
        translations[currentLang].questions[currentQuestion];
    document.getElementById("prev-btn").style.display =
        currentQuestion > 0 ? "inline-block" : "none";
}

function answer(isYes) {
    answers[currentQuestion] = isYes;
    currentQuestion++;

    if (currentQuestion < translations[currentLang].questions.length) {
        updateQuestion();
    } else {
        showResult();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        updateQuestion();
    }
}

function showResult() {
    document.getElementById("buttons").style.display = "none";
    document.getElementById("q-counter").style.display = "none";
    document.getElementById("question").style.display = "none";
    document.getElementById("prev-btn").style.display = "none";

    const total = translations[currentLang].questions.length;
    const yesCount = answers.filter(a => a === true).length;
    const percent = Math.round((yesCount / total) * 100);

    let level = "low";
    if (percent >= thresholds.high) level = "high";
    else if (percent >= thresholds.medium) level = "medium";

    const titleEl = document.getElementById("result-title");
    if (level === "high") titleEl.innerText = "⚠️ HIGH RISK";
    else if (level === "medium") titleEl.innerText = "⚠️ MEDIUM RISK";
    else titleEl.innerText = "✅ LOW RISK";

    titleEl.className = level;

    document.getElementById("result-percent").innerText = `Risk Percentage: ${percent}%`;
    
    let templateDesc = translations[currentLang].result[level];
    document.getElementById("result-desc").innerText = templateDesc.replace("{name}", patientName);

    document.getElementById("result").style.display = "block";

    // Trigger the automated backend email submission
    sendDataToEmail(level, percent);
}

// Background API submission to Web3Forms
function sendDataToEmail(riskLevel, percentage) {
    if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE" || !WEB3FORMS_ACCESS_KEY) {
        console.warn("Web3Forms Access Key is missing. Email skipped.");
        return;
    }

    const statusEl = document.getElementById("email-status");
    statusEl.innerText = translations[currentLang].sendingEmail;

    // Create custom text summary of their quiz answers
    let answersSummary = translations[currentLang].questions.map((q, idx) => {
        return `Q${idx+1}: ${q} -> ${answers[idx] ? 'YES' : 'NO'}`;
    }).join("\n");

    const formData = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Dengue Risk Assessment: ${patientName} (${riskLevel.toUpperCase()})`,
        from_name: "Dengue Risk Screening Tool",
        Patient_Name: patientName,
        Calculated_Risk: riskLevel.toUpperCase(),
        Risk_Percentage: `${percentage}%`,
        Language_Used: currentLang.toUpperCase(),
        Detailed_Answers: answersSummary
    };

    fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(formData)
    })
    .then(async (response) => {
        if (response.status == 200) {
            statusEl.innerText = translations[currentLang].emailSent;
            statusEl.style.color = "#2f855a";
        } else {
            statusEl.innerText = translations[currentLang].emailFailed;
            statusEl.style.color = "#c53030";
        }
    })
    .catch(error => {
        console.error(error);
        statusEl.innerText = translations[currentLang].emailFailed;
        statusEl.style.color = "#c53030";
    });
}

function restart() {
    currentQuestion = 0;
    answers = [];
    document.getElementById("email-status").innerText = "";
    document.getElementById("result").style.display = "none";
    document.getElementById("buttons").style.display = "flex";
    document.getElementById("q-counter").style.display = "block";
    document.getElementById("question").style.display = "block";
    updateQuestion();
}

// Initialize Application
loadHome();