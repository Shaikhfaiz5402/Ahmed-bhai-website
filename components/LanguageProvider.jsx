'use client'
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const translations = {
  en: {
    Home: 'Home',
    AboutMe: 'About me',
    Services: 'Services',
    MyWork: 'My Work',
    ContactMe: 'Contact me',
    Contact: 'Contact',

    // Header
    'Header.Greeting': "Hi! I'm Ahmed Mohammed",
    'Header.Headline': "I'm travel agent  based in Dubai.",
    'Header.Description': 'I am a travel agent from Dubai, UAE with certain years of experience in multiple companies like MakeMyTrip, AkbarTravels and AliExpress.',
    'Header.ContactMeButton': 'contact me',
    'Header.MyResume': 'my resume',

    // About
    'About.Introduction': 'Introduction',
    'About.Title': 'About me',
    'About.Paragraph': 'I am an experienced Travel Agent with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.',
    'About.ToolsTitle': 'Tools I use',
    'Info.Languages.Title': 'Languages',
    'Info.Languages.Desc': 'HTML, CSS, JavaScript React Js, Next Js',
    'Info.Education.Title': 'Education',
    'Info.Education.Desc': 'B.Tech in Computer Science',
    'Info.Projects.Title': 'Projects',
    'Info.Projects.Desc': 'Built more than 5 projects',

    // Services
    'Services.Subtitle': 'What I offer',
    'Services.Title': 'My Services',
    'Services.Description': 'I am a travel agent from Dubai, UAE with certain years of experience in multiple companies like MakeMyTrip, AkbarTravels and AliExpress.',
    'Services.ReadMore': 'Read more',
    'Service.WebDesign.Title': 'Visa and services',
    'Service.WebDesign.Desc': 'Web development is the process of building, programming...',
    'Service.MobileApp.Title': 'Ticketing',
    'Service.MobileApp.Desc': 'Mobile app development involves creating software for mobile devices...',
    'Service.UIUX.Title': 'Hotel packages',
    'Service.UIUX.Desc': 'UI/UX design focuses on creating a seamless user experience...',
    'Service.Graphics.Title': 'Accomodation Management',
    'Service.Graphics.Desc': 'Creative design solutions to enhance visual communication...',

    // Work
    'Work.Subtitle': 'My portfolio',
    'Work.Title': 'My latest work',
    'Work.Description': 'Welcome to my web development portfolio! Explore a collection of projects showcasing my expertise in front-end development.',
    'Work.Item1.Title': 'Visa Service',
    'Work.Item1.Desc': 'Web Design',
    'Work.Item2.Title': 'Geo based app',
    'Work.Item2.Desc': 'Mobile App',
    'Work.Item3.Title': 'Photography site',
    'Work.Item3.Desc': 'Web Design',
    'Work.Item4.Title': 'UI/UX designing',
    'Work.Item4.Desc': 'UI/UX Design',
    'Work.ShowMore': 'Show more',

    // Contact
    'Contact.Subtitle': 'Connect with me',
    'Contact.Title': 'Get in touch',
    'Contact.Description': "I'd love to hear from you! If you have any questions, comments, or feedback, please use the form below.",
    'Contact.NamePlaceholder': 'Enter your name',
    'Contact.EmailPlaceholder': 'Enter your email',
    'Contact.MessagePlaceholder': 'Enter your message',
    'Contact.SubmitNow': 'Submit now',
    'Contact.Sending': 'Sending....',
    'Contact.FormSuccess': 'Form Submitted Successfully',

    // Footer
    'Footer.Copyright': 'All rights reserved.',
  },
  ar: {
    Home: 'الرئيسية',
    AboutMe: 'نبذة عني',
    Services: 'الخدمات',
    MyWork: 'أعمالي',
    ContactMe: 'اتصل بي',
    Contact: 'اتصال',

    // Header
    'Header.Greeting': 'مرحباً! أنا أحمد محمد',
    'Header.Headline': 'أنا وكيل سفر مقيم في دبي.',
    'Header.Description': 'أنا وكيل سفر من دبي، الإمارات العربية المتحدة لدي سنوات من الخبرة في عدة شركات مثل ميك ماي تريب وأكبار ترافلز وعلي إكسبريس.',
    'Header.ContactMeButton': 'تواصل معي',
    'Header.MyResume': 'السيرة الذاتية',

    // About
    'About.Introduction': 'مقدمة',
    'About.Title': 'نبذة عني',
    'About.Paragraph': 'أنا وكيل سفر ذو خبرة تزيد عن عشر سنوات. خلال مسيرتي المهنية، تشرفت بالعمل مع مؤسسات مرموقة والمساهمة في نجاحها ونموها.',
    'About.ToolsTitle': 'الأدوات التي أستخدمها',
    'Info.Languages.Title': 'اللغات',
    'Info.Languages.Desc': 'HTML, CSS, JavaScript React Js, Next Js',
    'Info.Education.Title': 'التعليم',
    'Info.Education.Desc': 'بكالوريوس تقنية معلومات - علوم الحاسب',
    'Info.Projects.Title': 'المشاريع',
    'Info.Projects.Desc': 'بنيت أكثر من 5 مشاريع',

    // Services
    'Services.Subtitle': 'ماذا أقدم',
    'Services.Title': 'خدماتي',
    'Services.Description': 'أنا وكيل سفر من دبي، الإمارات العربية المتحدة لدي سنوات من الخبرة في عدة شركات مثل ميك ماي تريب وأكبار ترافلز وعلي إكسبريس.',
    'Services.ReadMore': 'اقرأ المزيد',
    'Service.WebDesign.Title': 'التأشيرات والخدمات',
    'Service.WebDesign.Desc': 'خدمات التأشيرات والدعم المرتبط بالسفر...',
    'Service.MobileApp.Title': 'حجز التذاكر',
    'Service.MobileApp.Desc': 'حجز تذاكر الطيران وإدارة الحجوزات...',
    'Service.UIUX.Title': 'باقات الفنادق',
    'Service.UIUX.Desc': 'باقات فنادق مخصّصة تناسب احتياجاتك...',
    'Service.Graphics.Title': 'إدارة الإقامة',
    'Service.Graphics.Desc': 'إدارة الإقامة والحلول السكنية للمسافرين...',

    // Work
    'Work.Subtitle': 'أعمالي',
    'Work.Title': 'أحدث أعمالي',
    'Work.Description': 'مرحبًا بكم في معرض أعمال تطوير الويب الخاص بي! استكشفوا مجموعة من المشاريع التي تعرض خبرتي في تطوير الواجهات الأمامية.',
    'Work.Item1.Title': 'خدمة التأشيرات',
    'Work.Item1.Desc': 'تصميم ويب',
    'Work.Item2.Title': 'تطبيق قائم على الموقع',
    'Work.Item2.Desc': 'تطبيق جوال',
    'Work.Item3.Title': 'موقع تصوير فوتوغرافي',
    'Work.Item3.Desc': 'تصميم ويب',
    'Work.Item4.Title': 'تصميم UI/UX',
    'Work.Item4.Desc': 'تصميم UI/UX',
    'Work.ShowMore': 'عرض المزيد',

    // Contact
    'Contact.Subtitle': 'تواصل معي',
    'Contact.Title': 'ابقَ على تواصل',
    'Contact.Description': 'يسعدني سماعكم! إذا كانت لديكم أي أسئلة أو تعليقات أو ملاحظات، يرجى استخدام النموذج أدناه.',
    'Contact.NamePlaceholder': 'اكتب اسمك',
    'Contact.EmailPlaceholder': 'اكتب بريدك الإلكتروني',
    'Contact.MessagePlaceholder': 'اكتب رسالتك',
    'Contact.SubmitNow': 'أرسل الآن',
    'Contact.Sending': 'جاري الإرسال....',
    'Contact.FormSuccess': 'تم إرسال النموذج بنجاح',

    // Footer
    'Footer.Copyright': 'جميع الحقوق محفوظة.',
  },
  hi: {
    Home: 'होम',
    AboutMe: 'मेरे बारे में',
    Services: 'सेवाएँ',
    MyWork: 'मेरा कार्य',
    ContactMe: 'संपर्क करें',
    Contact: 'संपर्क',

    // Header
    'Header.Greeting': 'नमस्ते! मैं अहमद मोहम्मद हूँ',
    'Header.Headline': 'मैं दुबई में स्थित एक ट्रैवल एजेंट हूँ।',
    'Header.Description': 'मैं दुबई, यूएई से एक ट्रैवल एजेंट हूँ और MakeMyTrip, AkbarTravels और AliExpress जैसी कई कंपनियों में वर्षों का अनुभव रखता हूँ।',
    'Header.ContactMeButton': 'मुझसे संपर्क करें',
    'Header.MyResume': 'मेरा रेज़्यूमे',

    // About
    'About.Introduction': 'परिचय',
    'About.Title': 'मेरे बारे में',
    'About.Paragraph': 'मैं यात्रा उद्योग में दस से अधिक वर्षों के पेशेवर अनुभव वाला अनुभवी ट्रैवल एजेंट हूँ। अपने करियर के दौरान, मुझे प्रतिष्ठित संगठनों के साथ काम करने का सौभाग्य मिला है।',
    'About.ToolsTitle': 'मेरे द्वारा उपयोग किए जाने वाले टूल',
    'Info.Languages.Title': 'भाषाएँ',
    'Info.Languages.Desc': 'HTML, CSS, JavaScript React Js, Next Js',
    'Info.Education.Title': 'शिक्षा',
    'Info.Education.Desc': 'कंप्यूटर साइंस में बी.टेक',
    'Info.Projects.Title': 'प्रोजेक्ट्स',
    'Info.Projects.Desc': '5 से अधिक प्रोजेक्ट्स बनाए',

    // Services
    'Services.Subtitle': 'मैं क्या पेश करता हूँ',
    'Services.Title': 'मेरी सेवाएँ',
    'Services.Description': 'मैं दुबई, यूएई से एक ट्रैवल एजेंट हूँ और MakeMyTrip, AkbarTravels और AliExpress जैसी कई कंपनियों में वर्षों का अनुभव रखता हूँ।',
    'Services.ReadMore': 'और पढ़ें',
    'Service.WebDesign.Title': 'वीजा और सेवाएँ',
    'Service.WebDesign.Desc': 'वीजा सेवाएँ और यात्रा से जुड़ा सहयोग...',
    'Service.MobileApp.Title': 'टिकट बुकिंग',
    'Service.MobileApp.Desc': 'फ्लाइट टिकट बुकिंग और आरक्षण प्रबंधन...',
    'Service.UIUX.Title': 'होटल पैकेज',
    'Service.UIUX.Desc': 'आपकी ज़रूरतों के अनुसार कस्टम होटल पैकेज...',
    'Service.Graphics.Title': 'आवास प्रबंधन',
    'Service.Graphics.Desc': 'यात्रियों के लिए आवास प्रबंधन और समाधान...',

    // Work
    'Work.Subtitle': 'मेरा पोर्टफोलियो',
    'Work.Title': 'मेरा नवीनतम कार्य',
    'Work.Description': 'मेरे वेब डेवलपमेंट पोर्टफोलियो में आपका स्वागत है! फ्रंट-एंड डेवलपमेंट में मेरी विशेषज्ञता दिखाने वाले प्रोजेक्ट्स देखें।',
    'Work.Item1.Title': 'वीज़ा सेवा',
    'Work.Item1.Desc': 'वेब डिज़ाइन',
    'Work.Item2.Title': 'जियो आधारित ऐप',
    'Work.Item2.Desc': 'मोबाइल ऐप',
    'Work.Item3.Title': 'फोटोग्राफी साइट',
    'Work.Item3.Desc': 'वेब डिज़ाइन',
    'Work.Item4.Title': 'UI/UX डिज़ाइनिंग',
    'Work.Item4.Desc': 'UI/UX डिज़ाइन',
    'Work.ShowMore': 'और दिखाएँ',

    // Contact
    'Contact.Subtitle': 'मुझसे जुड़ें',
    'Contact.Title': 'संपर्क में रहें',
    'Contact.Description': 'मैं आपसे सुनना पसंद करूँगा! यदि आपके पास कोई प्रश्न, टिप्पणी, या प्रतिक्रिया है, तो कृपया नीचे दिए गए फॉर्म का उपयोग करें।',
    'Contact.NamePlaceholder': 'अपना नाम दर्ज करें',
    'Contact.EmailPlaceholder': 'अपना ईमेल दर्ज करें',
    'Contact.MessagePlaceholder': 'अपना संदेश दर्ज करें',
    'Contact.SubmitNow': 'अब सबमिट करें',
    'Contact.Sending': 'भेजा जा रहा है....',
    'Contact.FormSuccess': 'फॉर्म सफलतापूर्वक सबमिट किया गया',

    // Footer
    'Footer.Copyright': 'सर्वाधिकार सुरक्षित.',
  },
}

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
})

export const useLanguage = () => useContext(LanguageContext)

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('lang') : null
    if (saved && ['en', 'ar', 'hi'].includes(saved)) {
      setLang(saved)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const t = useMemo(() => {
    const dict = translations[lang] || translations.en
    return (key) => dict[key] ?? key
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
