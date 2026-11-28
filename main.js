/* ============================================================
   DANDARA - main.js
   Rebuilt v2: JavaScript moved out of index.html into this file.
   Handles: EN/AR translation, mobile menu, scroll reveal,
   contact form (mailto), and the footer year.
   ============================================================ */

/* ================================
       TRANSLATION DICTIONARY
    ================================= */

    const translations = {

      en: {

        page_title:
          "DANDARA (دندرة) | Web Design & Digital Design in Sudan",

        page_desc:
          "DANDARA (دندرة) is an independent design practice in Sudan offering web design, UI/UX, web development, brand identity and digital design.",

        page_title_home:
          "DANDARA (دندرة) | Web Design & Digital Design in Sudan",

        page_title_services:
          "Services | DANDARA (دندرة) | Web Design in Sudan",

        page_title_work:
          "Our Work | DANDARA (دندرة) | Web Design in Sudan",

        page_title_about:
          "About | DANDARA (دندرة) | Web Design in Sudan",

        page_title_contact:
          "Contact | DANDARA (دندرة) | Web Design in Sudan",

        page_desc_home:
          "DANDARA (دندرة) is an independent design practice in Sudan offering web design, UI/UX, web development, brand identity and digital design.",

        page_desc_services:
          "Services from DANDARA (دندرة): Website Design, UI/UX Design, Web Development and Brand Identity in Sudan.",

        page_desc_work:
          "Selected work from DANDARA (دندرة): Dandara Travels and digital design concepts focused on clarity, usability and strong visual identity.",

        page_desc_about:
          "About DANDARA (دندرة): a small independent design studio in Sudan. Clear ideas, fast performance, responsive design and personal attention.",

        page_desc_contact:
          "Contact DANDARA (دندرة) in Sudan about a website, UI/UX, branding or digital project. Usually replies within 24 hours.",


        nav_home:
          "Home",

        nav_services:
          "Services",

        nav_work:
          "Our Work",

        nav_about:
          "About",

        nav_contact:
          "Let's Talk",


        hero_eyebrow:
          "Independent Designer",

        hero_title:
          "Ideas into <span>Digital</span> Experiences.",

        hero_desc:
          "I create thoughtful digital and visual experiences across web design, UI/UX, branding and digital design — helping businesses communicate clearly, look better and build a stronger online presence.",

        hero_btn_work:
          "Explore My Work →",

        hero_btn_start:
          "Start a Project",


        browser_title:
          "Design for a Better <span>Digital Tomorrow.</span>",

        browser_desc:
          "Clear ideas. Thoughtful design. Digital experiences built with purpose.",

        browser_btn:
          "Let's Build Something",

        float_card_text:
          "Focused on clarity, design, performance and details.",


        services_eyebrow:
          "What I Do",

        services_title:
          "Design that gives your <span>ideas</span> direction.",

        services_desc:
          "From digital interfaces to visual identity, I create clear experiences designed around your goals.",


        srv1_title:
          "Website Design",

        srv1_desc:
          "Modern and responsive websites designed to look great and communicate clearly on every screen.",


        srv2_title:
          "UI / UX Design",

        srv2_desc:
          "Simple interfaces and intuitive experiences that make digital products easier and more enjoyable to use.",


        srv3_title:
          "Web Development",

        srv3_desc:
          "Clean, responsive and reliable development built with performance and usability in mind.",


        srv4_title:
          "Brand Identity",

        srv4_desc:
          "Visual identities that give projects a clear, recognizable and consistent presence.",


        work_eyebrow:
          "Selected Work",

        work_title:
          "Designed to <span>stand out.</span>",

        work_desc:
          "A selection of digital concepts focused on clarity, usability and strong visual identity.",


        p1_cat:
          "Travel & Transport Platform",

        p1_title:
          "Dandara Travels",

        visit_project:
          "Visit Live Site ↗",

        concept_badge:
          "Concept",


        p2_cat:
          "UI / UX",

        p2_title:
          "Digital Platform",


        p3_cat:
          "Brand Identity",

        p3_title:
          "Creative Studio",


        p4_cat:
          "Development",

        p4_title:
          "Startup Website",


        process_eyebrow:
          "My Process",

        process_title:
          "From idea to <span>reality.</span>",

        process_desc:
          "A simple process that keeps every project focused, transparent and moving forward.",


        pr1_num:
          "01 / DISCOVER",

        pr1_title:
          "Understand",

        pr1_desc:
          "We define your goals, audience, requirements and project direction.",


        pr2_num:
          "02 / DESIGN",

        pr2_title:
          "Design",

        pr2_desc:
          "I turn the strategy into a clear and memorable visual experience.",


        pr3_num:
          "03 / BUILD",

        pr3_title:
          "Develop",

        pr3_desc:
          "Your design becomes a fast, responsive and functional digital experience.",


        pr4_num:
          "04 / LAUNCH",

        pr4_title:
          "Launch",

        pr4_desc:
          "We test, refine and prepare your work for the real world.",


        about_eyebrow:
          "About Dandara",

        about_title:
          "Small studio. <span style='color:var(--green-light);'>Clear ideas.</span>",

        about_p1:
          "<strong>DANDARA (دندرة)</strong> is an independent design practice in Sudan focused on web design, UI/UX, web development, brand identity and digital design for businesses, brands and individuals.",

        about_p2:
          "Every project receives direct attention, thoughtful design and clean development — without unnecessary complexity.",


        val_1:
          "Clear Design",

        val_2:
          "Fast Performance",

        val_3:
          "Responsive",

        val_4:
          "Personal Attention",


        cta_title:
          "Have an idea? <span>Let's design it.</span>",

        cta_desc:
          "Tell me what you're imagining and let's turn it into something clear, useful and memorable.",

        cta_btn:
          "Start a Project →",


        contact_eyebrow:
          "Get In Touch",

        contact_title:
          "Let's create something great.",

        contact_desc:
          "Have a website idea, a new business, a brand, or a digital project that needs a clear direction? Send me a message.",


        lbl_email:
          "Email",

        lbl_location:
          "Location",

        val_location:
          "Sudan",

        lbl_response:
          "Response",

        val_response:
          "Usually within 24 hours",


        form_lbl_name:
          "Your Name",

        form_lbl_email:
          "Email Address",

        form_lbl_project:
          "Project Type",

        form_lbl_msg:
          "Tell me about your project",


        input_name_ph:
          "John Doe",

        input_email_ph:
          "you@example.com",

        input_project_ph:
          "Website, UI/UX, Branding...",

        input_msg_ph:
          "Tell me a little about your idea...",


        btn_send_email:
          "Send <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><rect x='2' y='4' width='20' height='16' rx='2'/><path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'/></svg>",

        btn_whatsapp:
          "Quick Inquiry <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'/></svg>",

        form_note:
          "This form opens your email app (no data is stored on a server).",

        form_status_sent:
          "Opening your email app - please send the message from there.",



        nav_live:
          "Live Work",

        page_title_live:
          "Live Work | DANDARA (دندرة) | Web Design in Sudan",

        page_desc_live:
          "Live work from DANDARA (دندرة): Dandara Travels, a travel and transport platform, live now at dandara-travels.vercel.app.",

        live_badge:
          "● Live",

        live_box_eyebrow:
          "Live Work",

        live_box_title:
          "See it live, <span>not as a mockup.</span>",

        live_box_desc:
          "Dandara Travels is online right now — a travel and transport platform. Open the real site and explore it.",

        live_box_btn_page:
          "View Live Work →",

        live_page_eyebrow:
          "Live Work",

        live_page_title:
          "Live projects, <span>not mockups.</span>",

        live_page_desc:
          "These projects are online right now. Open them and use the real site.",

        live_card_desc:
          "A travel and transport platform by DANDARA, live now.",

        live_btn_work:
          "See All Work",

        live_page_note:
          "More live projects will be added here as they launch.",

        footer_rights:
          "DANDARA. All rights reserved.",


        img_alt:
          "DANDARA (دندرة) Web Design and Digital Design Logo"

      },


      ar: {

        page_title:
          "DANDARA (دندرة) | تصميم مواقع وهوية رقمية في السودان",

        page_desc:
          "DANDARA (دندرة) استوديو تصميم مستقل في السودان يقدم تصميم المواقع، UI/UX، تطوير الويب، الهوية البصرية والتصميم الرقمي.",

        page_title_home:
          "DANDARA (دندرة) | تصميم مواقع وهوية رقمية في السودان",

        page_title_services:
          "الخدمات | DANDARA (دندرة) | تصميم مواقع في السودان",

        page_title_work:
          "أعمالنا | DANDARA (دندرة) | تصميم مواقع في السودان",

        page_title_about:
          "عن Dandara | DANDARA (دندرة) | تصميم مواقع في السودان",

        page_title_contact:
          "تواصل معنا | DANDARA (دندرة) | تصميم مواقع في السودان",

        page_desc_home:
          "DANDARA (دندرة) استوديو تصميم مستقل في السودان يقدم تصميم المواقع، UI/UX، تطوير الويب، الهوية البصرية والتصميم الرقمي.",

        page_desc_services:
          "خدمات DANDARA (دندرة): تصميم المواقع، UI/UX، تطوير الويب والهوية البصرية في السودان.",

        page_desc_work:
          "أعمال مختارة من DANDARA (دندرة): ترحيلات دندرة ومفاهيم تصميم رقمي تركز على الوضوح وسهولة الاستخدام والهوية البصرية القوية.",

        page_desc_about:
          "عن DANDARA (دندرة): استوديو تصميم مستقل صغير في السودان. أفكار واضحة، أداء سريع، تصميم متجاوب واهتمام شخصي.",

        page_desc_contact:
          "تواصل مع DANDARA (دندرة) في السودان حول موقع أو UI/UX أو هوية بصرية أو مشروع رقمي. الرد عادة خلال 24 ساعة.",


        nav_home:
          "الرئيسية",

        nav_services:
          "الخدمات",

        nav_work:
          "أعمالنا",

        nav_about:
          "عن Dandara",

        nav_contact:
          "تواصل معنا",


        hero_eyebrow:
          "مصمم مستقل",

        hero_title:
          "نحوّل الأفكار إلى تجارب <span>رقمية.</span>",

        hero_desc:
          "أصمم تجارب رقمية وبصرية مدروسة تشمل تصميم المواقع، UI/UX، الهوية البصرية والتصميم الرقمي — لمساعدة المشاريع على التواصل بوضوح والظهور بشكل أفضل وبناء حضور أقوى عبر الإنترنت.",

        hero_btn_work:
          "استكشف أعمالي ←",

        hero_btn_start:
          "ابدأ مشروعك",


        browser_title:
          "تصميم من أجل مستقبل <span>رقمي أفضل.</span>",

        browser_desc:
          "أفكار واضحة. تصميم مدروس. تجارب رقمية مبنية بهدف.",

        browser_btn:
          "لنصنع شيئاً معاً",

        float_card_text:
          "تركيز على الوضوح، التصميم، الأداء والتفاصيل.",


        services_eyebrow:
          "ماذا أقدم",

        services_title:
          "تصميم يعطي <span>أفكارك</span> اتجاهاً.",

        services_desc:
          "من الواجهات الرقمية إلى الهوية البصرية، أصمم تجارب واضحة مبنية حول أهدافك.",


        srv1_title:
          "تصميم المواقع",

        srv1_desc:
          "مواقع حديثة ومتجاوبة مصممة لتبدو رائعة وتوصل فكرتك بوضوح على جميع الشاشات.",


        srv2_title:
          "تصميم UI / UX",

        srv2_desc:
          "واجهات بسيطة وتجارب سهلة تجعل استخدام المنتجات الرقمية أكثر وضوحاً ومتعة.",


        srv3_title:
          "تطوير المواقع",

        srv3_desc:
          "تطوير نظيف ومتجاوب وموثوق مع التركيز على الأداء وسهولة الاستخدام.",


        srv4_title:
          "الهوية البصرية",

        srv4_desc:
          "هويات بصرية تمنح المشاريع حضوراً واضحاً ومتناسقاً وسهل التذكر.",


        work_eyebrow:
          "أعمال مختارة",

        work_title:
          "صُممت لكي <span>تبرز.</span>",

        work_desc:
          "مجموعة من المفاهيم الرقمية التي تركز على الوضوح، سهولة الاستخدام والهوية البصرية القوية.",


        p1_cat:
          "منصة سفر وترحيلات",

        p1_title:
          "ترحيلات دندرة (Dandara Travels)",

        visit_project:
          "زيارة الموقع الحي ↗",

        concept_badge:
          "تصميم تجريبي",


        p2_cat:
          "واجهات وتجربة المستخدم",

        p2_title:
          "منصة رقمية",


        p3_cat:
          "هوية بصرية",

        p3_title:
          "استوديو إبداعي",


        p4_cat:
          "تطوير",

        p4_title:
          "موقع شركة ناشئة",


        process_eyebrow:
          "خطوات العمل",

        process_title:
          "من الفكرة إلى <span>الواقع.</span>",

        process_desc:
          "منهجية عمل بسيطة تحافظ على وضوح المشروع وشفافيته وتقدمه.",


        pr1_num:
          "01 / الاستكشاف",

        pr1_title:
          "الفهم",

        pr1_desc:
          "نحدد أهدافك، جمهورك، متطلباتك واتجاه المشروع.",


        pr2_num:
          "02 / التصميم",

        pr2_title:
          "التصميم",

        pr2_desc:
          "أحوّل الاستراتيجية إلى تجربة بصرية واضحة وسهلة التذكر.",


        pr3_num:
          "03 / البناء",

        pr3_title:
          "التطوير",

        pr3_desc:
          "يتحول التصميم إلى تجربة رقمية سريعة، متجاوبة وعملية.",


        pr4_num:
          "04 / الإطلاق",

        pr4_title:
          "الإطلاق",

        pr4_desc:
          "نختبر العمل ونراجعه ونجهزه ليكون مناسباً للاستخدام الحقيقي.",


        about_eyebrow:
          "عن Dandara",

        about_title:
          "استوديو صغير. <span style='color:var(--green-light);'>أفكار واضحة.</span>",

        about_p1:
          "<strong>DANDARA (دندرة)</strong> هو استوديو تصميم مستقل في السودان يركز على تصميم المواقع، UI/UX، تطوير الويب، الهوية البصرية والتصميم الرقمي للشركات والعلامات التجارية والأفراد.",

        about_p2:
          "كل مشروع يحظى باهتمام مباشر، تصميم مدروس وتطوير نظيف — بدون تعقيدات لا داعي لها.",


        val_1:
          "تصميم واضح",

        val_2:
          "أداء سريع",

        val_3:
          "متجاوب",

        val_4:
          "اهتمام شخصي",


        cta_title:
          "لديك فكرة؟ <span>دعنا نصممها.</span>",

        cta_desc:
          "أخبرني بما تفكر فيه ودعنا نحوله إلى شيء واضح، مفيد ويستحق التذكر.",

        cta_btn:
          "ابدأ مشروعك ←",


        contact_eyebrow:
          "تواصل معي",

        contact_title:
          "دعنا نصنع شيئاً رائعاً.",

        contact_desc:
          "لديك فكرة موقع، مشروع جديد، هوية بصرية أو مشروع رقمي يحتاج إلى اتجاه واضح؟ أرسل لي رسالة.",


        lbl_email:
          "البريد الإلكتروني",

        lbl_location:
          "الموقع",

        val_location:
          "السودان",

        lbl_response:
          "سرعة الرد",

        val_response:
          "عادةً خلال 24 ساعة",


        form_lbl_name:
          "الاسم",

        form_lbl_email:
          "البريد الإلكتروني",

        form_lbl_project:
          "نوع المشروع",

        form_lbl_msg:
          "حدثني عن مشروعك",


        input_name_ph:
          "محمد أحمد",

        input_email_ph:
          "name@example.com",

        input_project_ph:
          "موقع، UI/UX، هوية بصرية...",

        input_msg_ph:
          "اكتب نبذة بسيطة عن فكرتك...",


        btn_send_email:
          "إرسال <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><rect x='2' y='4' width='20' height='16' rx='2'/><path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'/></svg>",

        btn_whatsapp:
          "استفسار سريع <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'/></svg>",

        form_note:
          "هذا النموذج يفتح تطبيق البريد لديك (لا تُحفظ أي بيانات على خادم).",

        form_status_sent:
          "جارٍ فتح تطبيق البريد - أرسل الرسالة من هناك.",



        nav_live:
          "أعمال حية",

        page_title_live:
          "أعمال حية | DANDARA (دندرة) | تصميم مواقع في السودان",

        page_desc_live:
          "أعمال حية من DANDARA (دندرة): ترحيلات دندرة، منصة سفر وترحيلات، مباشرة الآن على dandara-travels.vercel.app.",

        live_badge:
          "● مباشر",

        live_box_eyebrow:
          "أعمال حية",

        live_box_title:
          "شاهده مباشرة، <span>وليس كنموذج.</span>",

        live_box_desc:
          "ترحيلات دندرة متاحة الآن على الإنترنت — منصة سفر وترحيلات. افتح الموقع الحقيقي وتصفحه.",

        live_box_btn_page:
          "عرض الأعمال الحية ←",

        live_page_eyebrow:
          "أعمال حية",

        live_page_title:
          "مشاريع حية، <span>وليست نماذج.</span>",

        live_page_desc:
          "هذه المشاريع متاحة الآن على الإنترنت. افتحها واستخدم الموقع الحقيقي.",

        live_card_desc:
          "منصة سفر وترحيلات من DANDARA، مباشرة الآن.",

        live_btn_work:
          "عرض كل الأعمال",

        live_page_note:
          "ستُضاف مشاريع حية أخرى هنا عند إطلاقها.",

        footer_rights:
          "DANDARA. جميع الحقوق محفوظة.",


        img_alt:
          "شعار DANDARA (دندرة) لتصميم المواقع والتصميم الرقمي"

      }

    };


    /* ================================
       LANGUAGE SWITCHING LOGIC
    ================================= */

    let currentLang = "en";
    try {
      currentLang = localStorage.getItem("dandara_lang") || "en";
    } catch (e) {
      /* Private mode / storage blocked - fall back to English. */
    }


    function setLanguage(lang) {

      currentLang = lang;

      try {
        localStorage.setItem("dandara_lang", lang);
      } catch (e) {
        /* Storage unavailable - language still switches for this visit. */
      }


      const htmlTag =
        document.documentElement;


      htmlTag.setAttribute(
        "lang",
        lang
      );


      htmlTag.setAttribute(
        "dir",
        lang === "ar"
          ? "rtl"
          : "ltr"
      );


      /* UPDATE TITLE - per page, from <body data-page="...">.
         Falls back to the generic title when a page has no own key. */

      const currentPage =
        (document.body && document.body.dataset.page) || "home";

      const currentPageTitle =
        translations[lang]["page_title_" + currentPage] ||
        translations[lang].page_title;

      const currentPageDesc =
        translations[lang]["page_desc_" + currentPage] ||
        translations[lang].page_desc;

      const pageTitle =
        document.getElementById(
          "pageTitle"
        );

      if (pageTitle) {

        pageTitle.textContent =
          currentPageTitle;

      }


      /* UPDATE DESCRIPTION */

      const pageDesc =
        document.getElementById(
          "pageDesc"
        );

      if (pageDesc) {

        pageDesc.setAttribute(
          "content",
          currentPageDesc
        );

      }


      /* UPDATE OPEN GRAPH */

      const ogTitle =
        document.querySelector(
          'meta[property="og:title"]'
        );

      const ogDescription =
        document.querySelector(
          'meta[property="og:description"]'
        );


      if (ogTitle) {

        ogTitle.setAttribute(
          "content",
          currentPageTitle
        );

      }


      if (ogDescription) {

        ogDescription.setAttribute(
          "content",
          currentPageDesc
        );

      }


      /* UPDATE TWITTER */

      const twitterTitle =
        document.querySelector(
          'meta[name="twitter:title"]'
        );

      const twitterDescription =
        document.querySelector(
          'meta[name="twitter:description"]'
        );


      if (twitterTitle) {

        twitterTitle.setAttribute(
          "content",
          currentPageTitle
        );

      }


      if (twitterDescription) {

        twitterDescription.setAttribute(
          "content",
          currentPageDesc
        );

      }


      /* UPDATE PAGE CONTENT */

      document
        .querySelectorAll("[data-key]")
        .forEach(elem => {

          const key =
            elem.getAttribute("data-key");


          if (
            translations[lang][key]
          ) {

            elem.innerHTML =
              translations[lang][key];

          }

        });


      /* FORM PLACEHOLDERS */

      const nameInput =
        document.getElementById("name");

      const emailInput =
        document.getElementById("email");

      const projectInput =
        document.getElementById("project");

      const msgInput =
        document.getElementById("message");


      if (nameInput) {

        nameInput.placeholder =
          translations[lang]
            .input_name_ph;

      }


      if (emailInput) {

        emailInput.placeholder =
          translations[lang]
            .input_email_ph;

      }


      if (projectInput) {

        projectInput.placeholder =
          translations[lang]
            .input_project_ph;

      }


      if (msgInput) {

        msgInput.placeholder =
          translations[lang]
            .input_msg_ph;

      }


      /* UPDATE IMAGE ALT */

      const logoImg =
        document.getElementById(
          "logoImg"
        );

      const miniLogoImg =
        document.getElementById(
          "miniLogoImg"
        );

      const aboutSymbolImg =
        document.getElementById(
          "aboutSymbolImg"
        );


      if (logoImg) {

        logoImg.alt =
          translations[lang].img_alt;

      }


      if (miniLogoImg) {

        miniLogoImg.alt =
          translations[lang].img_alt;

      }


      if (aboutSymbolImg) {

        aboutSymbolImg.alt =
          translations[lang].img_alt;

      }


      /* LANGUAGE BUTTON */

      const langText =
        document.getElementById(
          "langText"
        );


      if (langText) {

        langText.innerText =
          lang === "ar"
            ? "English"
            : "العربية";

      }

    }


    /* LANGUAGE TOGGLE */

    const langToggle =
      document.getElementById(
        "langToggle"
      );


    if (langToggle) {

      langToggle.addEventListener(
        "click",
        () => {

          const newLang =
            currentLang === "en"
              ? "ar"
              : "en";

          setLanguage(
            newLang
          );

        }
      );

    }


    /* INITIALIZE LANGUAGE */

    setLanguage(
      currentLang
    );


    /* ================================
       HEADER SCROLL
    ================================= */

    const header =
      document.getElementById(
        "header"
      );


    window.addEventListener(
      "scroll",
      () => {

        if (
          window.scrollY > 30
        ) {

          header.classList.add(
            "scrolled"
          );

        } else {

          header.classList.remove(
            "scrolled"
          );

        }

      }
    );


    /* ================================
       MOBILE MENU
    ================================= */

    const menuBtn =
      document.getElementById(
        "menuBtn"
      );

    const navLinks =
      document.getElementById(
        "navLinks"
      );


    if (
      menuBtn &&
      navLinks
    ) {

      menuBtn.addEventListener(
        "click",
        (e) => {

          e.stopPropagation();


          navLinks.classList.toggle("active");
          const isOpen = navLinks.classList.contains("active");
          menuBtn.textContent = isOpen ? "✕" : "☰";
          menuBtn.setAttribute("aria-expanded", String(isOpen));
          menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

        }
      );


      document
        .querySelectorAll(
          ".nav-links a"
        )
        .forEach(link => {

          link.addEventListener(
            "click",
            () => {

              navLinks.classList.remove("active");
              menuBtn.textContent = "☰";
              menuBtn.setAttribute("aria-expanded", "false");
              menuBtn.setAttribute("aria-label", "Open menu");
            }
          );
        });

      document.addEventListener(
        "click",
        (e) => {

          if (
            !navLinks.contains(
              e.target
            ) &&
            !menuBtn.contains(
              e.target
            )
          ) {

            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open menu");
          }
        }
      );
    }


    /* ================================
       SCROLL REVEAL
    ================================= */

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    }

    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "visible"
                );


                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.12
        }
      );


    document
      .querySelectorAll(
        ".reveal"
      )
      .forEach(
        element =>
          observer.observe(
            element
          )
      );


    /* ================================
       CONTACT FORM
    ================================= */

    const form =
      document.getElementById(
        "contactForm"
      );


    if (form) {

      form.addEventListener(
        "submit",
        function(event) {

          event.preventDefault();


          const name = document.getElementById("name").value.trim();


          const email = document.getElementById("email").value.trim();


          const project = document.getElementById("project").value.trim();


          const message = document.getElementById("message").value.trim();


          const formattedMessage =
            `Hello DANDARA!\n\nName: ${name}\nEmail: ${email}\nProject: ${project}\n\nMessage:\n${message}`;


          const mailtoSubject =
            encodeURIComponent(
              `New Project Inquiry: ${project}`
            );


          const mailtoBody =
            encodeURIComponent(
              formattedMessage
            );


          const mailtoURL =
            `mailto:ahmed.yahia.sd@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;


          const statusEl = document.getElementById("formStatus");
          if (statusEl) {
            statusEl.textContent =
              (translations[currentLang] && translations[currentLang].form_status_sent) ||
              "Opening your email app - please send the message from there.";
          }
          window.location.href = mailtoURL;

        }
      );

    }


    /* ================================
       CURRENT YEAR
    ================================= */

    const yearSpan =
      document.getElementById(
        "year"
      );


    if (yearSpan) {

      yearSpan.textContent =
        new Date().getFullYear();

    }
