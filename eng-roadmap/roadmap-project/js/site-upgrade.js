(function () {
    const root = document.documentElement;

    function read(key) {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            return null;
        }
    }

    function save(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {}
    }

    const params = new URLSearchParams(location.search);
    let lang = params.get("lang") || read("engLanguage") || "en";
    let theme = params.get("theme") || read("engTheme") || "dark";

    // Arabic translations

    const dict = {
        "Home": "الرئيسية",
        "Departments": "الأقسام",
        "Roadmap": "المسار التعليمي",
        "About": "عن المنصة",
        "How It Works": "كيف تعمل المنصة",
        "Connect": "تواصل معنا",
        "Student Profile": "ملف الطالب",

        "THE NEXT GENERATION OF ENGINEERS":
            "الجيل القادم من المهندسين",

        "Don't just study engineering.":
            "لا تكتفِ بدراسة الهندسة.",

        "Engineer your future.":
            "اصنع مستقبلك الهندسي.",

        "Five engineering departments. Five unique roadmaps. One platform designed to guide Al-Khwarizmi engineering students toward their professional future.":
            "خمسة أقسام هندسية وخمسة مسارات تعليمية في منصة واحدة ترشد طلبة هندسة الخوارزمي نحو مستقبلهم المهني.",

        "Start Your Journey ↗": "ابدأ رحلتك ↗",
        "Start Your Journey": "ابدأ رحلتك",
        "Find your department": "اكتشف قسمك",
        "Master your skills": "أتقن مهاراتك",
        "Build your future": "ابنِ مستقبلك",

        "DISCOVER": "اكتشف",
        "LEARN": "تعلم",
        "BUILD": "ابتكر",
        "ACHIEVE": "أنجز",

        "From ambition to": "من الطموح إلى",
        "achievement.": "الإنجاز.",
        "Find your direction.": "حدد اتجاهك.",
        "Build your expertise.": "طور خبراتك.",
        "See your growth.": "تابع تطورك.",

        "Choose": "اختر",
        "Explore": "استكشف",
        "Learn": "تعلم",
        "Achieve": "أنجز",

        "Your journey,": "رحلتك،",
        "decoded.": "بخطوات واضحة.",
        "Four steps. One clear direction.":
            "أربع خطوات واتجاه واضح.",

        "Choose one of our five engineering departments.":
            "اختر أحد أقسامنا الهندسية الخمسة.",

        "Explore your department's dedicated roadmap.":
            "استكشف المسار التعليمي لقسمك.",

        "Develop essential technical skills.":
            "طور المهارات التقنية الأساسية.",

        "Track your progress and milestones.":
            "تابع تقدمك وإنجازاتك.",

        "Frequently asked": "الأسئلة",
        "questions.": "الشائعة.",

        "Everything you need to get started.":
            "كل ما تحتاجه للبدء.",

        "Ready to": "هل أنت مستعد",
        "engineer your future?":
            "لبناء مستقبلك الهندسي؟",

        "Every great engineer starts somewhere.":
            "لكل مهندس متميز نقطة بداية.",

        "Explore Roadmaps ↗": "استكشف المسارات ↗",

        "with us.": "معنا.",
        "Email Us": "راسلنا",
        "Send an Email": "إرسال بريد إلكتروني",
        "QUICK LINKS": "روابط سريعة",
        "OUR MISSION": "رسالتنا",

        // Student Profile

        "Nickname": "الاسم المستعار",
        "Engineering department": "القسم الهندسي",
        "Save Profile": "حفظ الملف",
        "Remove Local Profile": "حذف الملف المحلي",
        "Create an optional local profile.":
            "أنشئ ملفاً محلياً اختيارياً.",

        // Departments Page

        "Choose Your Engineering Major":
            "اختر تخصصك الهندسي",

        "Select your specialization to start exploring your learning roadmap.":
            "اختر تخصصك لاستكشاف مسارك التعليمي.",

        "Information & Communication Engineering":
            "هندسة المعلومات والاتصالات",

        "Information and Communications Engineering":
            "هندسة المعلومات والاتصالات",

        "Biomedical Engineering":
            "هندسة الطب الحياتي",

        "Mechatronics Engineering":
            "هندسة الميكاترونكس",

        "Automated Manufacturing Engineering":
            "هندسة التصنيع المؤتمت",

        "Biochemical Engineering":
            "هندسة الكيمياء الحياتية",

        "Start Roadmap →": "ابدأ المسار ←",

        // Roadmap Page

        "Engineering Learning Roadmap":
            "المسار التعليمي الهندسي",

        "Follow your learning journey step by step.":
            "تابع رحلتك التعليمية خطوة بخطوة.",

        "Beginner": "مبتدئ",
        "Intermediate": "متوسط",
        "Advanced": "متقدم",

        "Mark as Completed": "تحديد كمكتمل",
        "Completed ✓": "مكتمل ✓",
        "Not completed": "غير مكتمل",

        // Skill Details

        "Overview": "نظرة عامة",
        "Resources": "المصادر",
        "Practice": "التدريب",
        "Review": "المراجعة",

        "About this skill": "عن المهارة",
        "Engineering application": "التطبيق الهندسي",
        "Learning topics": "موضوعات التعلم",
        "Prerequisites": "المتطلبات السابقة",
        "None": "لا يوجد",

        "Worked example": "مثال محلول",
        "Practice exercise": "تمرين تدريبي",
        "Review questions": "أسئلة المراجعة",

        "🎬 Video Courses": "🎬 الكورسات المصورة",
        "🌐 Courses and Tutorials": "🌐 الدورات التعليمية",
        "📚 Books, Notes and References":
            "📚 الكتب والملازم والمراجع",

        // ICE Skills

        "Programming Basics": "أساسيات البرمجة",
        "HTML & CSS": "HTML و CSS",
        "Networking Basics": "أساسيات الشبكات",
        "Wireless Communication": "الاتصالات اللاسلكية",
        "Internet of Things (IoT)": "إنترنت الأشياء",

        // Mechatronics Skills

        "Engineering Mechanics Basics":
            "أساسيات الميكانيك الهندسي",

        "Electrical Circuits Basics":
            "أساسيات الدوائر الكهربائية",

        "Programming for Engineers":
            "البرمجة للمهندسين",

        "Sensors & Actuators":
            "الحساسات والمشغلات",

        "Control Systems": "أنظمة التحكم",
        "Robotics Fundamentals": "أساسيات الروبوتات",

        // Biomedical Skills

        "Human Anatomy & Physiology":
            "التشريح ووظائف الأعضاء",

        "Medical Terminology":
            "المصطلحات الطبية",

        "Electronics Fundamentals":
            "أساسيات الإلكترونيات",

        "Biomedical Instrumentation":
            "الأجهزة الطبية الحيوية",

        "Biomedical Signal Processing":
            "معالجة الإشارات الطبية الحيوية",

        "Medical Imaging Systems":
            "أنظمة التصوير الطبي",

        // Biochemical Skills

        "General Chemistry": "الكيمياء العامة",
        "Biology Fundamentals": "أساسيات الأحياء",
        "Engineering Mathematics": "الرياضيات الهندسية",
        "Microbiology": "الأحياء المجهرية",
        "Heat & Mass Transfer": "انتقال الحرارة والكتلة",
        "Bioreactor Design": "تصميم المفاعلات الحيوية",

        // Manufacturing Skills

        "Engineering Drawing": "الرسم الهندسي",
        "Manufacturing Basics": "أساسيات التصنيع",
        "CAD Fundamentals": "أساسيات التصميم بالحاسوب",
        "CNC Machining": "التشغيل بالتحكم الرقمي",
        "PLC Programming": "برمجة المتحكم المنطقي",
        "Industrial Robotics": "الروبوتات الصناعية"
    };
Object.assign(dict, {

    "INITIALIZING YOUR JOURNEY":
        "جارٍ إعداد رحلتك التعليمية",

    "AL-KHWARIZMI COLLEGE OF ENGINEERING | UNIVERSITY OF BAGHDAD":
        "كلية الهندسة الخوارزمي | جامعة بغداد",

    "SYSTEM ONLINE": "النظام متصل",
    "NETWORK / ACTIVE": "الشبكة نشطة",
    "MODULE 01 — 04": "الوحدات 01 — 04",

    "01 / DISCOVER": "01 / اكتشف",
    "02 / DEVELOP": "02 / طوّر",
    "03 / ACHIEVE": "03 / أنجز",

    "01 — THE PLATFORM": "01 — المنصة",

    "From ambition to": "من الطموح إلى",
    "achievement.": "الإنجاز.",

    "An interactive learning platform dedicated to the five departments of Al-Khwarizmi College of Engineering, bridging academic knowledge and practical engineering skills.":
        "منصة تعليمية تفاعلية مخصصة للأقسام الخمسة في كلية الهندسة الخوارزمي، تربط المعرفة الأكاديمية بالمهارات الهندسية التطبيقية.",

    "01 / EXPLORE": "01 / استكشف",
    "02 / DEVELOP": "02 / طوّر",
    "03 / PROGRESS": "03 / تقدّم",

    "Discover your engineering department and choose your learning path.":
        "اكتشف تخصصك الهندسي واختر المسار التعليمي المناسب لك.",

    "Follow structured roadmaps and develop essential technical skills.":
        "اتبع مسارات تعليمية منظمة وطوّر مهاراتك التقنية الأساسية.",

    "Track your progress and celebrate every learning milestone.":
        "تابع تقدمك واحتفِ بكل إنجاز تحققه في رحلتك التعليمية.",

    "02 — THE PROCESS": "02 — آلية التعلم",

    "YOUR FUTURE IS A PROCESS":
        "مستقبلك يبدأ بخطوة",

    "03 — NEED TO KNOW":
        "03 — معلومات تهمك",

    "What is Engineering Roadmap?":
        "ما هي منصة المسار الهندسي؟",

    "An interactive platform designed for students of Al-Khwarizmi College of Engineering, providing dedicated learning roadmaps for all five departments.":
        "منصة تفاعلية صُممت لطلبة كلية الهندسة الخوارزمي، وتوفر مسارات تعليمية متخصصة لجميع أقسام الكلية الخمسة.",

    "Who can use this platform?":
        "من يمكنه استخدام المنصة؟",

    "Students from all five engineering departments at Al-Khwarizmi College of Engineering.":
        "طلبة الأقسام الهندسية الخمسة في كلية الهندسة الخوارزمي.",

    "How do I start my journey?":
        "كيف أبدأ رحلتي التعليمية؟",

    "Select your department and explore its dedicated learning roadmap.":
        "اختر قسمك الهندسي واستكشف المسار التعليمي المخصص له.",

    "Can I track my learning progress?":
        "هل يمكنني متابعة تقدمي التعليمي؟",

    "Yes! Mark completed skills and follow your learning milestones.":
        "نعم، يمكنك تحديد المهارات التي أنجزتها ومتابعة تقدمك التعليمي.",

    "04 — YOUR NEXT STEP":
        "04 — خطوتك القادمة",

    "05 — STAY CONNECTED":
        "05 — ابقَ على تواصل",

    "Have a question about your engineering roadmap?":
        "هل لديك استفسار حول مسارك الهندسي؟",

    "Get in touch with our team.":
        "تواصل مع فريقنا.",

    "Ask a question about the platform.":
        "أرسل استفسارك حول المنصة.",

    "Share Feedback": "شاركنا رأيك",

    "Suggest improvements to our roadmaps.":
        "اقترح تحسينات على مساراتنا التعليمية.",

    "Give Feedback": "إرسال المقترحات",

    "Engineer": "اصنع",
    "what's next.": "مستقبلك.",

    "Connecting academic knowledge with practical engineering skills across the five departments of Al-Khwarizmi College of Engineering, University of Baghdad.":
        "ربط المعرفة الأكاديمية بالمهارات الهندسية التطبيقية في الأقسام الخمسة لكلية الهندسة الخوارزمي، جامعة بغداد.",

    "About the platform": "عن المنصة",
    "How it works": "آلية عمل المنصة",
    "FAQ": "الأسئلة الشائعة",
    "Connect With Us": "تواصل معنا",
    "Explore departments": "استكشف الأقسام",

    "Discover your direction. Develop your skills. Build your future.":
        "حدد اتجاهك، وطوّر مهاراتك، وابنِ مستقبلك.",

    "© 2026 ENG.ROADMAP | Student Project":
        "© 2026 ENG.ROADMAP | مشروع طلابي",

    "BUILT FOR STUDENTS":
        "صُمم من أجل الطلبة",

    "STUDENT PORTAL": "بوابة الطالب",

    "Your": "رحلتك",
    "engineering journey.": "الهندسية.",

    "Information and Communications":
        "هندسة المعلومات والاتصالات",

    "Mechatronics": "هندسة الميكاترونكس",
    "Biomedical": "هندسة الطب الحياتي",
    "Biochemical": "هندسة الكيمياء الحياتية",

    "Automated Manufacturing":
        "هندسة التصنيع المؤتمت",

    "Open My Roadmap ↗":
        "فتح مساري التعليمي ↗",

    "Stored on this browser only. No account or password. Learning progress is separate and shared within this browser.":
        "يُحفظ الملف في هذا المتصفح فقط، دون حساب أو كلمة مرور. ويُحفظ التقدم التعليمي بصورة منفصلة داخل المتصفح."

});
Object.assign(dict, {

    "Connect": "تواصل",

    "Connect with us.": "تواصل معنا.",

    "with us.": "معنا.",

    "Have a question about your engineering roadmap? Get in touch with our team.":
        "هل لديك استفسار حول مسارك الهندسي؟ تواصل مع فريقنا.",

    "Have a question about your engineering roadmap? Get in touch with our team":
        "هل لديك استفسار حول مسارك الهندسي؟ تواصل مع فريقنا."

});
    Object.assign(dict, {
        "SYS / ENG-01": "النظام / ENG-01",
        "Back to Home": "العودة إلى الرئيسية",
"← Back to Home": "العودة إلى الرئيسية →",
"← Back to Departments": "العودة إلى الأقسام →",
        "CCNA": "أساسيات شبكات سيسكو (CCNA)",
        "Engineering Roadmap": "المسار الهندسي",
        "Choose Your Major": "اختر تخصصك"
    });
    const originals = new WeakMap();
    function translate() {
        root.lang = lang;
        root.dir = lang === 'ar' ? 'rtl' : 'ltr';
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while (node = walker.nextNode()) {
            if (!node.parentElement || node.parentElement.closest('script,style,svg,#site-language,#site-theme,.brand-name')) continue;
            const raw = node.nodeValue;
            const old = originals.get(node);
            if (old && raw === old.ar) {
                if (lang === 'en') node.nodeValue = old.en;
                continue;
            }
            if (lang !== 'ar') continue;
            const key = raw.replace(/\s+/g, ' ').trim();
            if (!key) continue;
            let ar = Object.prototype.hasOwnProperty.call(dict,key) ? dict[key] : null;
            if (!ar && /^Hi, /.test(key)) ar = key.replace('Hi, ', 'مرحباً، ');
            if (!ar && /skills completed/.test(key)) ar = key.replace('skills completed','مهارات مكتملة');
            if (!ar) continue;
            const result = raw.match(/^\s*/)[0] + ar + raw.match(/\s*$/)[0];
            if (result !== raw) { originals.set(node,{en:raw,ar:result}); node.nodeValue = result; }
        }
        const b = document.getElementById('site-language');
        if (b && b.textContent !== (lang === 'ar' ? 'EN' : 'AR')) b.textContent = lang === 'ar' ? 'EN' : 'AR';
    }
    function settings() {
        save('engLanguage',lang); save('engTheme',theme);
        root.dataset.theme = theme;
        const b = document.getElementById('site-theme');
        if (b) b.textContent = theme === 'dark' ? '☀' : '☾';
        try { const u = new URL(location.href); u.searchParams.set('lang',lang); u.searchParams.set('theme',theme); history.replaceState(null,'',u.href); } catch(e) {}
        translate();
    }
    root.dataset.theme = theme;
    document.addEventListener('DOMContentLoaded',function(){
        const menu = document.getElementById('menu-toggle'), nav = document.getElementById('nav-links');
        const page = location.pathname.split('/').pop() || 'index.html';
        if (menu && nav && page !== 'index.html') menu.addEventListener('click',function(){ menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))); });
        if (nav) nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===page)a.setAttribute('aria-current','page');});
        document.getElementById('site-language')?.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';settings();});
        document.getElementById('site-theme')?.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';settings();});
        document.addEventListener('click',function(e){const a=e.target.closest('a[href]');if(!a)return;const u=new URL(a.href,location.href);if(!/\/(index|majors|roadmap)\.html$/.test(u.pathname)||u.origin!==location.origin)return;u.searchParams.set('lang',lang);u.searchParams.set('theme',theme);a.href=u.href;},true);
        settings();
        let pending=false;
        new MutationObserver(()=>{if(pending||lang!=='ar')return;pending=true;requestAnimationFrame(()=>{pending=false;translate();});}).observe(document.body,{childList:true,subtree:true,characterData:true});
        if(params.has('profile'))document.getElementById('profile-open')?.click();
    });
})();
