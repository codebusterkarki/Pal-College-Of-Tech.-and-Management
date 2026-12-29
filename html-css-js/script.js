const ADMISSIONS_PHONE = "916395054442";
const LANG_KEY = "pal_lang";

// Collapse whitespace so HTML line breaks don't break matching
const norm = (s) => s.replace(/\s+/g, " ").trim();

/*
  English text (as it appears in index.html) -> Hindi.
  If you change English wording in the HTML, update the matching key here.
*/
const HI = {
  // Popup
  "Choose your language": "अपनी भाषा चुनें",
  "English": "English",
  "What are you interested in?": "आप किसमें रुचि रखते हैं?",
  "Course": "कोर्स",
  "Fee / Finance option": "फीस / वित्तीय विकल्प",
  "Skip": "छोड़ें",
  "Continue": "आगे बढ़ें",

  // Header and mobile nav
  "Admissions": "प्रवेश",
  "Courses": "कोर्स",
  "Campus Life": "कैंपस जीवन",
  "FAQ": "सामान्य प्रश्न",
  "Gallery": "गैलरी",
  "Enquire for 2027 →": "2027 के लिए पूछताछ करें →",
  "Toggle Navigation Menu": "नेविगेशन मेनू खोलें",
  "Close Chat": "चैट बंद करें",
  "Open Admissions WhatsApp Chat": "प्रवेश व्हाट्सएप चैट खोलें",
  "Play video": "वीडियो चलाएं",

  // Hero
  "PAL COLLEGE, HALDWANI": "पाल कॉलेज, हल्द्वानी",
  "2027 ENQUIRIES": "2027 के लिए पूछताछ",
  "Your next step starts": "आपका अगला कदम",
  "right here.": "यहीं से शुरू होता है।",
  "Thinking about college? Tell us what you're interested in. We'll help you understand the courses, scholarships, and what to do next.":
    "कॉलेज के बारे में सोच रहे हैं? हमें बताएं कि आपकी रुचि किसमें है। हम आपको कोर्स, छात्रवृत्ति और आगे क्या करना है, यह समझने में मदद करेंगे।",
  "Affiliated with": "से संबद्ध",
  "Kumaun University": "कुमाऊं विश्वविद्यालय",
  ", Nainital & Approved by Government Boards": ", नैनीताल और सरकारी बोर्डों द्वारा अनुमोदित",
  "Talk to admissions": "प्रवेश टीम से बात करें",
  "Or call admissions": "या प्रवेश के लिए कॉल करें",

  // Enquiry form
  "ADMISSIONS 2027": "प्रवेश 2027",
  "Request a Callback": "कॉलबैक का अनुरोध करें",
  "Share a few details and our admissions team will guide you.":
    "कुछ जानकारी साझा करें, हमारी प्रवेश टीम आपका मार्गदर्शन करेगी।",
  "Full Name": "पूरा नाम",
  "Enter your name": "अपना नाम लिखें",
  "Mobile Number": "मोबाइल नंबर",
  "Email": "ईमेल",
  "(Optional)": "(वैकल्पिक)",
  "Course Interested In": "किस कोर्स में रुचि है",
  "Select a course": "कोर्स चुनें",
  "BCA - Computer Applications": "BCA - कंप्यूटर एप्लीकेशन",
  "BBA - Business Administration": "BBA - बिज़नेस एडमिनिस्ट्रेशन",
  "B.Com (Hons) - Commerce": "B.Com (ऑनर्स) - कॉमर्स",
  "B.Sc - Biotechnology": "B.Sc - बायोटेक्नोलॉजी",
  "B.Ed - Education": "B.Ed - शिक्षा",
  "BHM - Hotel Management": "BHM - होटल मैनेजमेंट",
  "Fee / Finance Option": "फीस / भुगतान विकल्प",
  "Choose an option": "विकल्प चुनें",
  "Full payment": "एकमुश्त भुगतान",
  "Instalments": "किस्तों में भुगतान",
  "Scholarship / concession": "छात्रवृत्ति / रियायत",
  "Education loan": "शिक्षा ऋण",
  "Not sure yet": "अभी तय नहीं",
  "Your Question": "आपका प्रश्न",
  "What would you like to know?": "आप क्या जानना चाहेंगे?",
  "Send enquiry": "पूछताछ भेजें",
  "Your details will be shared securely with the PAL College admissions team.":
    "आपकी जानकारी पाल कॉलेज की प्रवेश टीम के साथ सुरक्षित रूप से साझा की जाएगी।",

  // Reassurance banner
  "Choosing a college is a big decision.": "कॉलेज चुनना एक बड़ा फैसला है।",
  "We're happy to help you talk it through.": "इस पर बात करने में हमें खुशी होगी।",
  "How admission works →": "प्रवेश कैसे होता है →",

  // Admission process
  "ADMISSION PROCESS": "प्रवेश प्रक्रिया",
  "From enquiry to enrolment in four simple steps.": "पूछताछ से दाखिले तक, चार आसान चरण।",
  "Chat with Admissions": "प्रवेश टीम से चैट करें",
  "Start with a question. Our admissions team can help with course choice, eligibility, fees, and your visit to campus.":
    "एक सवाल से शुरुआत करें। हमारी प्रवेश टीम कोर्स चुनने, पात्रता, फीस और कैंपस विज़िट में मदद कर सकती है।",
  "Enquire or Apply": "पूछताछ करें या आवेदन करें",
  "Fill the enquiry form or call our admission helpline — it takes under a minute.":
    "पूछताछ फॉर्म भरें या प्रवेश हेल्पलाइन पर कॉल करें — इसमें एक मिनट से भी कम समय लगता है।",
  "Free Counselling Call": "निःशुल्क काउंसलिंग कॉल",
  "A counsellor helps you pick the right course and explains fees, eligibility, and scholarships.":
    "एक काउंसलर आपको सही कोर्स चुनने में मदद करेगा और फीस, पात्रता और छात्रवृत्ति की जानकारी देगा।",
  "Campus Visit & Documents": "कैंपस विज़िट और दस्तावेज़",
  "Visit the campus in Haldwani, meet faculty, and complete document verification.":
    "हल्द्वानी में कैंपस आएं, शिक्षकों से मिलें और दस्तावेज़ सत्यापन पूरा करें।",
  "Confirm Your Seat": "अपनी सीट की पुष्टि करें",
  "Complete admission formalities and begin your journey at PAL College.":
    "प्रवेश की औपचारिकताएं पूरी करें और पाल कॉलेज में अपनी यात्रा शुरू करें।",

  // Courses
  "COURSES AT PAL COLLEGE": "पाल कॉलेज के कोर्स",
  "Find a subject you want to follow.": "वह विषय चुनें जिसे आप पढ़ना चाहते हैं।",
  "Take a look at programmes offered at PAL College, then ask us for current details about the course that interests you.":
    "पाल कॉलेज में उपलब्ध कार्यक्रम देखें, फिर अपनी रुचि के कोर्स की ताज़ा जानकारी हमसे पूछें।",
  "Computing & Technology": "कंप्यूटिंग और टेक्नोलॉजी",
  "Business & Management": "बिज़नेस और मैनेजमेंट",
  "Commerce & Finance": "कॉमर्स और फाइनेंस",
  "Science & Research": "विज्ञान और शोध",
  "Education & Teaching": "शिक्षा और अध्यापन",
  "Hospitality & Service": "हॉस्पिटैलिटी और सेवा",
  "Computer Applications": "कंप्यूटर एप्लीकेशन",
  "Programming, databases, web technologies and the ideas behind useful software.":
    "प्रोग्रामिंग, डेटाबेस, वेब टेक्नोलॉजी और उपयोगी सॉफ़्टवेयर के पीछे के विचार।",
  "Business Administration": "बिज़नेस एडमिनिस्ट्रेशन",
  "A grounding in business, marketing, finance and working with people.":
    "बिज़नेस, मार्केटिंग, फाइनेंस और लोगों के साथ काम करने की बुनियादी समझ।",
  "Commerce": "कॉमर्स",
  "Build your understanding of accounting, taxation, business and finance.":
    "अकाउंटिंग, टैक्सेशन, बिज़नेस और फाइनेंस की समझ विकसित करें।",
  "Biotechnology": "बायोटेक्नोलॉजी",
  "Explore biology, microbiology and the sciences of living systems.":
    "जीव विज्ञान, सूक्ष्म जीव विज्ञान और जीवित प्रणालियों के विज्ञान को समझें।",
  "Education": "शिक्षा",
  "Prepare for the work of teaching and supporting learners in the classroom.":
    "कक्षा में पढ़ाने और छात्रों की सहायता करने के काम के लिए तैयारी करें।",
  "Hotel Management": "होटल मैनेजमेंट",
  "Learn about food, guest service and the day-to-day work of hospitality.":
    "भोजन, अतिथि सेवा और हॉस्पिटैलिटी के रोज़मर्रा के काम के बारे में जानें।",
  "ENTRY GUIDANCE:": "प्रवेश मार्गदर्शन:",
  "10+2 with minimum 45% marks; any stream.": "10+2 में न्यूनतम 45% अंक; कोई भी स्ट्रीम।",
  "10+2 with minimum 45% marks (English as a subject).": "10+2 में न्यूनतम 45% अंक (अंग्रेज़ी विषय के साथ)।",
  "10+2 with PCB, minimum 45% marks.": "10+2 में PCB के साथ, न्यूनतम 45% अंक।",
  "Bachelor's degree with minimum 50% marks; confirm current criteria.":
    "न्यूनतम 50% अंकों के साथ स्नातक डिग्री; मौजूदा मानदंड की पुष्टि करें।",
  "Course details →": "कोर्स विवरण →",
  "Ask about it": "इसके बारे में पूछें",
  "* Eligibility shown here is a guide. Please confirm the latest criteria with the college counsellors.":
    "* यहां दी गई पात्रता केवल मार्गदर्शन के लिए है। नवीनतम मानदंड की पुष्टि कॉलेज काउंसलर से करें।",

  // Why PAL College
  "WHY PAL COLLEGE": "पाल कॉलेज क्यों",
  "A college for the next part of your story.": "आपकी कहानी के अगले पड़ाव के लिए एक कॉलेज।",
  "Study in Haldwani, meet people from different places and work towards the career you have in mind. PAL College brings teaching, campus life and career support together.":
    "हल्द्वानी में पढ़ें, अलग-अलग जगहों के लोगों से मिलें और अपने सपनों के करियर की ओर बढ़ें। पाल कॉलेज पढ़ाई, कैंपस जीवन और करियर सहायता को एक साथ लाता है।",
  "PAL COLLEGE | HALDWANI": "पाल कॉलेज | हल्द्वानी",
  "Get to know PAL College": "पाल कॉलेज के बारे में जानें",

  // Stats
  "PAL COLLEGE, AT A GLANCE": "पाल कॉलेज एक झलक में",
  "People, place and possibility.": "लोग, जगह और संभावनाएं।",
  "Figures listed on the admissions website.": "प्रवेश वेबसाइट पर दिए गए आंकड़े।",
  "Professors & Mentors": "प्रोफेसर और मेंटर",
  "Graduates Placed": "प्लेसमेंट पाने वाले स्नातक",
  "Acre Campus": "एकड़ का कैंपस",
  "Years of Legacy": "वर्षों की विरासत",
  "Placement Assistance": "प्लेसमेंट सहायता",
  "Strong Alumni Network": "मज़बूत पूर्व छात्र नेटवर्क",

  // Campus video
  "A CAMPUS FILM": "कैंपस फिल्म",
  "Take a closer look": "करीब से देखें",
  "at PAL College.": "पाल कॉलेज को।",
  "A short campus film from the PAL College YouTube channel. Press play when you're ready to experience student life firsthand.":
    "पाल कॉलेज के YouTube चैनल की एक छोटी कैंपस फिल्म। जब आप तैयार हों, तो प्ले दबाकर छात्र जीवन का अनुभव करें।",

  // Campus galleries
  "A LOOK AROUND CAMPUS": "कैंपस की एक झलक",
  "Classrooms, labs and life in between.": "कक्षाएं, लैब और उनके बीच का जीवन।",
  "Some of the places and activities that make up a student's day at PAL College.":
    "पाल कॉलेज में एक छात्र के दिन की कुछ जगहें और गतिविधियां।",
  "The PAL College campus": "पाल कॉलेज परिसर",
  "Study time in the library": "लाइब्रेरी में पढ़ाई का समय",
  "The college canteen": "कॉलेज कैंटीन",
  "Biotechnology practicals": "बायोटेक्नोलॉजी प्रैक्टिकल",
  "Sports and time outdoors": "खेल और खुली हवा में समय",

  // Placements
  "CAREER SUPPORT": "करियर सहायता",
  "Support for the step after college.": "कॉलेज के बाद के कदम के लिए सहायता।",
  "PAL College provides placement assistance and links recruitment partners across several industries.":
    "पाल कॉलेज प्लेसमेंट सहायता देता है और कई उद्योगों के भर्ती साझेदारों से जोड़ता है।",
  "Recruitment partners": "भर्ती साझेदार",
  "Industry domains": "उद्योग क्षेत्र",

  // Alumni
  "OUR PRIDE": "हमारा गौरव",
  "PAL College alumni out in the world.": "दुनिया भर में पाल कॉलेज के पूर्व छात्र।",
  "Profiles featured by the college, alongside a community of more than 12,000 alumni.":
    "कॉलेज द्वारा प्रस्तुत प्रोफाइल, जिनके साथ 12,000 से अधिक पूर्व छात्रों का समुदाय है।",
  "Front Office Executive": "फ्रंट ऑफिस एग्जीक्यूटिव",
  "Finance Analyst": "फाइनेंस एनालिस्ट",
  "Software Developer": "सॉफ़्टवेयर डेवलपर",
  "HR Specialist": "एचआर स्पेशलिस्ट",

  // Location
  "COME AND SEE FOR YOURSELF": "खुद आकर देखें",
  "Meet us in Haldwani.": "हल्द्वानी में हमसे मिलें।",
  "Visit campus, meet faculty and bring your questions. Call ahead so the admissions team can help plan your visit.":
    "कैंपस आएं, शिक्षकों से मिलें और अपने सवाल लेकर आएं। पहले से कॉल करें, ताकि प्रवेश टीम आपकी विज़िट की योजना बनाने में मदद कर सके।",
  "Ask about a campus visit": "कैंपस विज़िट के बारे में पूछें",
  "ADDRESS": "पता",
  "ADMISSIONS CONTACT": "प्रवेश संपर्क",
  "Helpline:": "हेल्पलाइन:",
  "College bus routes available across Haldwani, Kathgodam, Rudrapur and Lalkuan.":
    "हल्द्वानी, काठगोदाम, रुद्रपुर और लालकुआं में कॉलेज बस सेवा उपलब्ध है।",

  // FAQ
  "QUESTIONS, ANSWERED": "सवाल और जवाब",
  "Frequently Asked Questions": "अक्सर पूछे जाने वाले प्रश्न",
  "Quick answers to help you take the next step with confidence.":
    "आत्मविश्वास के साथ अगला कदम उठाने में मदद के लिए त्वरित जवाब।",
  "Which university is PAL College affiliated with?": "पाल कॉलेज किस विश्वविद्यालय से संबद्ध है?",
  "PAL College of Technology & Management is affiliated with Kumaun University, Nainital, and approved by government regulatory councils for professional education in Uttarakhand.":
    "पाल कॉलेज ऑफ टेक्नोलॉजी एंड मैनेजमेंट नैनीताल के कुमाऊं विश्वविद्यालय से संबद्ध है और उत्तराखंड में व्यावसायिक शिक्षा के लिए सरकारी नियामक परिषदों से अनुमोदित है।",
  "What is the eligibility for 2027 admission?": "2027 प्रवेश के लिए पात्रता क्या है?",
  "For undergraduate programmes like BCA, BBA, B.Com, and BHM, candidates must have passed 10+2 with a minimum of 45% marks from a recognized board. B.Sc Biotech requires 10+2 with PCB (45%). B.Ed requires a graduation degree with 50%.":
    "BCA, BBA, B.Com और BHM जैसे स्नातक कार्यक्रमों के लिए, उम्मीदवार की 10+2 मान्यता प्राप्त बोर्ड से न्यूनतम 45% अंकों के साथ उत्तीर्ण होनी चाहिए। B.Sc बायोटेक के लिए PCB के साथ 10+2 (45%) आवश्यक है। B.Ed के लिए 50% के साथ स्नातक डिग्री आवश्यक है।",
  "How do I apply for admission?": "प्रवेश के लिए आवेदन कैसे करें?",
  "You can fill out the callback request form on this page, connect via WhatsApp helpline (+91 63950 54442), or visit the college campus in Kusumkhera, Haldwani directly with academic credentials.":
    "आप इस पेज पर कॉलबैक अनुरोध फॉर्म भर सकते हैं, व्हाट्सएप हेल्पलाइन (+91 63950 54442) से जुड़ सकते हैं, या शैक्षणिक प्रमाण-पत्रों के साथ सीधे कुसुमखेड़ा, हल्द्वानी स्थित कॉलेज कैंपस आ सकते हैं।",
  "Are scholarships available for students?": "क्या छात्रों के लिए छात्रवृत्ति उपलब्ध है?",
  "Yes, PAL College provides merit-based scholarships according to 12th board marks, as well as concessions for Uttarakhand domicile and special category candidates.":
    "हां, पाल कॉलेज 12वीं बोर्ड के अंकों के आधार पर मेधा छात्रवृत्ति देता है, साथ ही उत्तराखंड के निवासियों और विशेष श्रेणी के उम्मीदवारों को रियायत भी देता है।",
  "Does the college provide placement support?": "क्या कॉलेज प्लेसमेंट सहायता देता है?",
  "Yes, our dedicated Corporate Relations and Training & Placement Cell provides 100% placement support, mock interviews, industry internships, and campus interviews with leading companies.":
    "हां, हमारा समर्पित कॉर्पोरेट रिलेशन्स और ट्रेनिंग एंड प्लेसमेंट सेल 100% प्लेसमेंट सहायता, मॉक इंटरव्यू, उद्योग इंटर्नशिप और प्रमुख कंपनियों के कैंपस इंटरव्यू उपलब्ध कराता है।",

  // Footer
  "Explore": "एक्सप्लोर करें",
  "EXPLORE": "एक्सप्लोर करें",
  "Admission process": "प्रवेश प्रक्रिया",
  "Courses & Eligibility": "कोर्स और पात्रता",
  "Campus life": "कैंपस जीवन",
  "Request a callback": "कॉलबैक का अनुरोध करें",
  "Careers": "करियर",
  "CONTACT ADMISSIONS": "प्रवेश संपर्क",
  "CAMPUS MAP": "कैंपस मैप",
  "Interactive Map View": "इंटरैक्टिव मैप व्यू",
  "Learn, grow and take your next step at PAL College in Haldwani. Quality education, modern labs, and career-first curriculum.":
    "हल्द्वानी में पाल कॉलेज के साथ सीखें, आगे बढ़ें और अपना अगला कदम उठाएं। गुणवत्तापूर्ण शिक्षा, आधुनिक लैब और करियर-केंद्रित पाठ्यक्रम।",
  "Affiliated with Kumaun University, Nainital": "कुमाऊं विश्वविद्यालय, नैनीताल से संबद्ध",
  "© 2027 PAL College of Technology & Management. All rights reserved.":
    "© 2027 पाल कॉलेज ऑफ टेक्नोलॉजी एंड मैनेजमेंट। सर्वाधिकार सुरक्षित।",

  // WhatsApp chatbot
  "PAL Admissions Team": "पाल प्रवेश टीम",
  "Typically replies instantly": "आमतौर पर तुरंत जवाब मिलता है",
  "Counselor Megha": "काउंसलर मेघा",
  "👋 Hello! Welcome to": "👋 नमस्ते! आपका स्वागत है",
  "PAL College of Technology & Management": "पाल कॉलेज ऑफ टेक्नोलॉजी एंड मैनेजमेंट",
  ", Haldwani.": ", हल्द्वानी।",
  "Just now": "अभी",
  "Looking for 2027 Admissions, Course fee details, or Eligibility for BCA, BBA, B.Sc Biotech, B.Ed, or BHM?":
    "2027 प्रवेश, कोर्स फीस या BCA, BBA, B.Sc बायोटेक, B.Ed या BHM की पात्रता की जानकारी चाहिए?",
  "QUICK QUESTIONS:": "त्वरित प्रश्न:",
  "👉 Course Fee & Eligibility": "👉 कोर्स फीस और पात्रता",
  "👉 Direct Admission 2027": "👉 सीधा प्रवेश 2027",
  "👉 Schedule Campus Visit": "👉 कैंपस विज़िट तय करें",
  "Start Chat on WhatsApp ↗": "व्हाट्सएप पर चैट शुरू करें ↗",

  // Events and sports gallery
  "EVENTS AND SPORTS": "कार्यक्रम और खेल",
  "Celebrations, competitions and team spirit.": "उत्सव, प्रतियोगिताएं और टीम की भावना।",
  "Moments from annual functions, cultural programmes and sports events at PCTM.": "वार्षिक समारोह, सांस्कृतिक कार्यक्रम और PCTM के खेल आयोजनों के पल।",
  "Annual function": "वार्षिक समारोह",
  "Cultural programme": "सांस्कृतिक कार्यक्रम",
  "Sports day": "खेल दिवस",
  "Football match": "फुटबॉल मैच",
  "Athletics meet": "एथलेटिक्स मीट",
  "Prize distribution": "पुरस्कार वितरण",
};

const originals = { text: new Map(), attrs: new Map() };
let currentLang = "en";

/* ---------- Collect original English text once ---------- */

function collectTextNodes() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest("script, style, #lang-toggle")) continue;
    if (!norm(node.nodeValue)) continue;
    originals.text.set(node, node.nodeValue);
  }
}

function collectAttributes() {
  document.querySelectorAll("[placeholder], [aria-label]").forEach((el) => {
    if (el.id === "lang-toggle") return;
    const map = {};
    ["placeholder", "aria-label"].forEach((attr) => {
      if (el.hasAttribute(attr)) map[attr] = el.getAttribute(attr);
    });
    originals.attrs.set(el, map);
  });
}

/* ---------- Apply language ---------- */

function translateText(original, lang) {
  if (lang === "en") return original;
  const hindi = HI[norm(original)];
  if (!hindi) return original;
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  return leading + hindi + trailing;
}

function applyLanguage(lang) {
  currentLang = lang === "hi" ? "hi" : "en";
  document.documentElement.lang = currentLang;

  originals.text.forEach((original, node) => {
    node.nodeValue = translateText(original, currentLang);
  });

  originals.attrs.forEach((map, el) => {
    Object.entries(map).forEach(([attr, original]) => {
      const value = currentLang === "en" ? original : HI[norm(original)] || original;
      el.setAttribute(attr, value);
    });
  });

  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.textContent = currentLang === "en" ? "हिन्दी" : "English";
}

function setLanguage(lang) {
  localStorage.setItem(LANG_KEY, lang);
  applyLanguage(lang);
}

/* ---------- Popup ---------- */

function closeLangModal() {
  document.getElementById("lang-modal")?.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function openLangModal() {
  document.getElementById("lang-modal")?.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

/* ---------- WhatsApp helpers ---------- */

function openWhatsAppWithTopic(topic) {
  const message = encodeURIComponent(
    `Hi PAL College Admissions team, I would like to enquire about: ${topic}. Please guide me.`
  );
  window.open(`https://wa.me/${ADMISSIONS_PHONE}?text=${message}`, "_blank", "noopener,noreferrer");
}

function toggleWhatsAppChatbox() {
  const chatbox = document.getElementById("whatsapp-chatbox");
  const toggleBtn = document.getElementById("whatsapp-toggle-btn");
  if (!chatbox || !toggleBtn) return;

  const isHidden = chatbox.classList.toggle("hidden");
  toggleBtn.setAttribute("aria-expanded", String(!isHidden));
}

/* ---------- Enquiry form ---------- */

function handleAdmissionsForm(event) {
  event.preventDefault();

  const name = document.getElementById("student_name")?.value.trim() || "";
  const phone = document.getElementById("student_phone")?.value.trim() || "";
  const email = document.getElementById("student_email")?.value.trim() || "";
  const course = document.getElementById("student_course")?.value || "";
  const finance = document.getElementById("student_finance")?.value || "";
  const query = document.getElementById("student_query")?.value.trim() || "";

  const emailPart = email ? `, Email: ${email}` : "";
  const financePart = finance ? ` Fee/Finance preference: ${finance}.` : "";

  // The WhatsApp message stays in English so the admissions team reads it consistently
  const summaryMessage = encodeURIComponent(
    `Hello Admissions Team, my name is ${name} (Phone: ${phone}${emailPart}). I am interested in ${course}.${financePart} Query: ${
      query || "Admissions 2027 guidance"
    }`
  );

  const alertMessage =
    currentLang === "hi"
      ? `धन्यवाद ${name}! आपका कॉलबैक अनुरोध दर्ज हो गया है। हम आपको व्हाट्सएप पर हमारे प्रवेश अधिकारी से जोड़ रहे हैं।`
      : `Thank you ${name}! We have recorded your callback request. Opening WhatsApp to connect with our admissions officer directly.`;

  alert(alertMessage);
  window.open(`https://wa.me/${ADMISSIONS_PHONE}?text=${summaryMessage}`, "_blank", "noopener,noreferrer");
}

/* ---------- Init ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const admissionsForm = document.getElementById("admissions-form");
  const toggleBtn = document.getElementById("whatsapp-toggle-btn");
  const closeBtn = document.getElementById("whatsapp-close-btn");
  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const formCourse = document.getElementById("student_course");
  const formFinance = document.getElementById("student_finance");
  const popupCourse = document.getElementById("popup_course");
  const popupFinance = document.getElementById("popup_finance");

  // Copy the form dropdowns into the popup first, so the copies get translated too
  if (popupCourse && formCourse) popupCourse.innerHTML = formCourse.innerHTML;
  if (popupFinance && formFinance) popupFinance.innerHTML = formFinance.innerHTML;

    // Record the English originals, then always show the language popup on load
    collectTextNodes();
    collectAttributes();
  
    applyLanguage(localStorage.getItem(LANG_KEY) || "en");
    openLangModal();

  // Popup step 1: language
  document.querySelectorAll(".lang-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
      document.getElementById("lang-step-1")?.classList.add("hidden");
      document.getElementById("lang-step-2")?.classList.remove("hidden");
    });
  });

  // Popup step 2: continue or skip
  document.getElementById("popup-continue")?.addEventListener("click", () => {
    if (formCourse && popupCourse) formCourse.value = popupCourse.value;
    if (formFinance && popupFinance) formFinance.value = popupFinance.value;
    closeLangModal();
  });

  document.getElementById("popup-skip")?.addEventListener("click", () => {
    if (!localStorage.getItem(LANG_KEY)) setLanguage("en");
    closeLangModal();
  });

  // Header language toggle
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    setLanguage(currentLang === "en" ? "hi" : "en");
  });

  admissionsForm?.addEventListener("submit", handleAdmissionsForm);
  toggleBtn?.addEventListener("click", toggleWhatsAppChatbox);
  closeBtn?.addEventListener("click", toggleWhatsAppChatbox);

  if (mobileNavToggle && mobileNav) {
    const closeMobileNav = () => {
      mobileNav.classList.add("hidden");
      mobileNavToggle.setAttribute("aria-expanded", "false");
    };

    mobileNavToggle.addEventListener("click", () => {
      const isHidden = mobileNav.classList.toggle("hidden");
      mobileNavToggle.setAttribute("aria-expanded", String(!isHidden));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && !mobileNav.classList.contains("hidden")) {
        closeMobileNav();
      }
    });
  }

  document.querySelectorAll("[data-whatsapp-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      const topic = button.getAttribute("data-whatsapp-topic");
      if (topic) openWhatsAppWithTopic(topic);
    });
  });

  document.querySelectorAll("[data-course]").forEach((link) => {
    link.addEventListener("click", () => {
      const courseValue = link.getAttribute("data-course");
      if (courseValue && formCourse) formCourse.value = courseValue;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const chatbox = document.getElementById("whatsapp-chatbox");
    if (chatbox && !chatbox.classList.contains("hidden")) {
      toggleWhatsAppChatbox();
    }

    if (mobileNav && mobileNavToggle && !mobileNav.classList.contains("hidden")) {
      mobileNav.classList.add("hidden");
      mobileNavToggle.setAttribute("aria-expanded", "false");
    }
  });
});


(function () {
  var box = document.getElementById("campus-yt-player");
  if (!box) return;

  box.addEventListener("click", function () {
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube.com/embed/" + box.dataset.videoId +
      "?autoplay=1&rel=0&playsinline=1";
    frame.title = "PAL College campus film";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    box.replaceChildren(frame);
  }, { once: true });
})();
/* ---------- Seamless achiever and recruiter marquees ----------
   Each marquee track is animated by translateX(-50%), so it needs two
   identical copies of its group to loop without a gap. The HTML has one
   copy, so duplicate it here. */
(function () {
  document.querySelectorAll(".ach-track").forEach(function (track) {
    var groups = track.querySelectorAll(":scope > .ach-group");
    if (groups.length !== 1) return;
    var copy = groups[0].cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
  });
})();