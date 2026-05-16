/**
 * Nova Coffee — script.js
 * =========================================================
 * Features:
 *  1. Language switch (EN ↔ AR) with RTL support + localStorage
 *  2. Sticky navbar with scroll state
 *  3. Smooth scroll for anchor links
 *  4. Scroll-reveal animations (IntersectionObserver)
 *  5. Mobile menu toggle
 *  6. Drink filter tabs (All / Hot / Cold)
 *  7. Contact form validation & success state
 *  8. Back-to-top button
 * =========================================================
 */

/* =========================================================
   1. TRANSLATIONS
   ========================================================= */
const TRANSLATIONS = {
  en: {
    /* Nav */
    "nav.home":    "Home",
    "nav.about":   "About",
    "nav.menu":    "Menu",
    "nav.contact": "Contact",
    "nav.cta":     "Order Now",

    /* Hero */
    "hero.badge":       "Premium Specialty Coffee",
    "hero.title":       "The Best Hot &<br /><em>Cold Drinks</em> in Town",
    "hero.subtitle":    "Crafted with passion, served with care. Every sip is an experience designed for you.",
    "hero.cta":         "Explore Menu",
    "hero.whatsapp":    "📲 WhatsApp Us",
    "hero.stat1":       "Drink Varieties",
    "hero.stat2":       "Customer Rating",
    "hero.stat3":       "Experience",
    "hero.floatLine1":  "Freshly Brewed",
    "hero.floatLine2":  "Every Morning",

    /* About */
    "about.eyebrow":      "Our Story",
    "about.title":        "Crafted With Love,<br />Served With Pride",
    "about.yearsBadge":   "Years of<br/>Excellence",
    "about.lead":         "Nova Coffee is a specialty café dedicated to delivering exceptional hot and cold drinks with unmatched quality and a truly memorable experience.",
    "about.body":         "Founded with a simple belief — great coffee should be accessible to everyone — we source the finest beans from around the world and prepare each drink with precision and heart. Whether you need your morning espresso or an afternoon iced latte, we've got you covered.",
    "about.pillar1Title": "Ethically Sourced",
    "about.pillar1Desc":  "Premium beans from responsible farms.",
    "about.pillar2Title": "Expert Baristas",
    "about.pillar2Desc":  "Trained artisans behind every cup.",
    "about.pillar3Title": "Made With Passion",
    "about.pillar3Desc":  "Every drink is crafted with care and love.",
    "about.cta":          "Discover Our Menu",

    /* Menu */
    "menu.eyebrow":   "What We Serve",
    "menu.title":     "Featured Drinks",
    "menu.subtitle":  "From classic espressos to signature cold brews — there's something for every taste and moment.",
    "menu.tabAll":    "All",
    "menu.tabHot":    "Hot ☕",
    "menu.tabCold":   "Cold 🧊",
    "menu.badgeHot":  "Hot",
    "menu.badgeCold": "Cold",
    "menu.tagPopular":"Popular",
    "menu.tagNew":    "New",
    "menu.order":     "Order",
    "menu.drink1Name": "Classic Espresso",
    "menu.drink1Desc": "Rich, bold, and intense. The soul of every great coffee drink.",
    "menu.drink2Name": "Iced Latte",
    "menu.drink2Desc": "Smooth espresso over ice, finished with creamy cold milk.",
    "menu.drink3Name": "Velvety Cappuccino",
    "menu.drink3Desc": "Perfect balance of espresso, steamed milk, and silky foam.",
    "menu.drink4Name": "Cold Brew",
    "menu.drink4Desc": "Steeped for 18 hours for a smooth, low-acidity cold coffee.",
    "menu.drink5Name": "Matcha Latte",
    "menu.drink5Desc": "Japanese ceremonial grade matcha with warm oat milk.",
    "menu.drink6Name": "Fruit Iced Tea",
    "menu.drink6Desc": "A vibrant blend of fresh fruit and premium black tea over ice.",

    /* Testimonials */
    "testimonials.title": "What our customers say",
    "testimonials.t1":    "\"The best cold brew I've ever had. Nova Coffee has become my daily ritual.\"",
    "testimonials.t2":    "\"Incredible atmosphere and even better coffee. Highly recommend the matcha latte!\"",
    "testimonials.t3":    "\"Quick service, wonderful staff, and drinks that taste like they were made with pure love.\"",

    /* Contact */
    "contact.eyebrow":           "Get In Touch",
    "contact.title":             "We'd Love to<br />Hear From You",
    "contact.lead":              "Have a question, want to make a reservation, or simply craving a good cup? Reach out — we're always happy to help.",
    "contact.phoneLabel":        "Phone",
    "contact.emailLabel":        "Email",
    "contact.locationLabel":     "Location",
    "contact.locationValue":     "Alexandria, Egypt",
    "contact.hoursLabel":        "Opening Hours",
    "contact.hoursValue":        "Daily: 7:00 AM – 11:00 PM",
    "contact.whatsappBtn":       "📲 Chat on WhatsApp",
    "contact.formName":          "Your Name",
    "contact.formNamePlaceholder":"e.g. Ahmed Mohamed",
    "contact.formEmail":         "Email Address",
    "contact.formEmailPlaceholder":"you@example.com",
    "contact.formMessage":       "Message",
    "contact.formMsgPlaceholder":"Write your message here…",
    "contact.formSubmit":        "Send Message",
    "contact.formSuccess":       "✅ Message sent! We'll get back to you soon.",

    /* Footer */
    "footer.tagline":      "Brewing happiness, one cup at a time.",
    "footer.linksTitle":   "Quick Links",
    "footer.contactTitle": "Contact Us",
    "footer.copy":         "© 2025 Nova Coffee. All rights reserved.",
  },

  ar: {
    /* Nav */
    "nav.home":    "الرئيسية",
    "nav.about":   "من نحن",
    "nav.menu":    "القائمة",
    "nav.contact": "تواصل معنا",
    "nav.cta":     "اطلب الآن",

    /* Hero */
    "hero.badge":       "قهوة متخصصة فاخرة",
    "hero.title":       "أفضل المشروبات الساخنة<br /><em>والباردة</em> في مكانك",
    "hero.subtitle":    "مصنوعة بشغف، مُقدَّمة باهتمام. كل رشفة تجربة صُمِّمت خصيصاً لك.",
    "hero.cta":         "استكشف القائمة",
    "hero.whatsapp":    "📲 تواصل عبر واتساب",
    "hero.stat1":       "تشكيلة مشروبات",
    "hero.stat2":       "تقييم العملاء",
    "hero.stat3":       "سنوات خبرة",
    "hero.floatLine1":  "طازج يومياً",
    "hero.floatLine2":  "كل صباح",

    /* About */
    "about.eyebrow":      "قصتنا",
    "about.title":        "مصنوع بحب،<br />مُقدَّم بفخر",
    "about.yearsBadge":   "سنوات من<br/>التميز",
    "about.lead":         "نوفا كوفي هو كافيه متخصص في تقديم المشروبات الساخنة والباردة بجودة عالية وتجربة مميزة لا تُنسى.",
    "about.body":         "تأسسنا على قناعة بسيطة — القهوة الرائعة يجب أن تكون في متناول الجميع — نختار أجود حبوب البن من حول العالم ونُعدّ كل مشروب بدقة وحرارة القلب. سواء كنت تحتاج إلى إسبريسو صباحي أو لاتيه مثلج بعد الظهر، نحن هنا من أجلك.",
    "about.pillar1Title": "مصدر أخلاقي",
    "about.pillar1Desc":  "حبوب فاخرة من مزارع مسؤولة.",
    "about.pillar2Title": "باريستا خبراء",
    "about.pillar2Desc":  "حرفيون مدربون خلف كل فنجان.",
    "about.pillar3Title": "مصنوع بشغف",
    "about.pillar3Desc":  "كل مشروب يُحضَّر باهتمام وحب حقيقي.",
    "about.cta":          "اكتشف قائمتنا",

    /* Menu */
    "menu.eyebrow":   "ماذا نقدم",
    "menu.title":     "المشروبات المميزة",
    "menu.subtitle":  "من الإسبريسو الكلاسيكي إلى القهوة الباردة الحصرية — هناك ما يناسب كل ذوق وكل لحظة.",
    "menu.tabAll":    "الكل",
    "menu.tabHot":    "ساخن ☕",
    "menu.tabCold":   "بارد 🧊",
    "menu.badgeHot":  "ساخن",
    "menu.badgeCold": "بارد",
    "menu.tagPopular":"الأكثر طلباً",
    "menu.tagNew":    "جديد",
    "menu.order":     "اطلب",
    "menu.drink1Name": "إسبريسو كلاسيكي",
    "menu.drink1Desc": "غني وجريء وكثيف. روح كل مشروب قهوة رائع.",
    "menu.drink2Name": "لاتيه مثلج",
    "menu.drink2Desc": "إسبريسو ناعم على الثلج مع حليب بارد كريمي.",
    "menu.drink3Name": "كابتشينو مخملي",
    "menu.drink3Desc": "توازن مثالي بين الإسبريسو والحليب المبخر والرغوة الحريرية.",
    "menu.drink4Name": "كولد برو",
    "menu.drink4Desc": "منقوع لـ18 ساعة لقهوة باردة ناعمة وقليلة الحموضة.",
    "menu.drink5Name": "لاتيه ماتشا",
    "menu.drink5Desc": "ماتشا يابانية طقوسية مع حليب الشوفان الدافئ.",
    "menu.drink6Name": "شاي مثلج بالفواكه",
    "menu.drink6Desc": "مزيج نابض بالحياة من الفاكهة الطازجة والشاي الأسود الفاخر على الثلج.",

    /* Testimonials */
    "testimonials.title": "ماذا يقول عملاؤنا",
    "testimonials.t1":    "\"أفضل كولد برو تذوقته في حياتي. نوفا كوفي أصبح روتيني اليومي.\"",
    "testimonials.t2":    "\"أجواء رائعة وقهوة أروع. أنصح بتجربة لاتيه الماتشا بشدة!\"",
    "testimonials.t3":    "\"خدمة سريعة وموظفون رائعون ومشروبات تشعر أنها صُنعت بحب خالص.\"",

    /* Contact */
    "contact.eyebrow":           "تواصل معنا",
    "contact.title":             "يسعدنا<br />سماعك",
    "contact.lead":              "هل لديك سؤال، أو تريد حجز طاولة، أو تشتهي فنجاناً لذيذاً؟ تواصل معنا — يسعدنا دائماً مساعدتك.",
    "contact.phoneLabel":        "الهاتف",
    "contact.emailLabel":        "البريد الإلكتروني",
    "contact.locationLabel":     "الموقع",
    "contact.locationValue":     "الإسكندرية، مصر",
    "contact.hoursLabel":        "ساعات العمل",
    "contact.hoursValue":        "يومياً: ٧:٠٠ صباحاً – ١١:٠٠ مساءً",
    "contact.whatsappBtn":       "📲 تحدث معنا على واتساب",
    "contact.formName":          "اسمك",
    "contact.formNamePlaceholder":"مثال: أحمد محمد",
    "contact.formEmail":         "البريد الإلكتروني",
    "contact.formEmailPlaceholder":"example@email.com",
    "contact.formMessage":       "رسالتك",
    "contact.formMsgPlaceholder":"اكتب رسالتك هنا…",
    "contact.formSubmit":        "إرسال الرسالة",
    "contact.formSuccess":       "✅ تم إرسال رسالتك! سنتواصل معك قريباً.",

    /* Footer */
    "footer.tagline":      "نصنع السعادة، فنجاناً واحداً في كل مرة.",
    "footer.linksTitle":   "روابط سريعة",
    "footer.contactTitle": "تواصل معنا",
    "footer.copy":         "© ٢٠٢٥ نوفا كوفي. جميع الحقوق محفوظة.",
  }
};


/* =========================================================
   2. LANGUAGE SYSTEM
   ========================================================= */
const LangSystem = (() => {
  let currentLang = localStorage.getItem('novaCoffeeLang') || 'en';

  /** Apply a language across the entire page */
  function apply(lang) {
    currentLang = lang;

    const html   = document.documentElement;
    const body   = document.body;
    const t      = TRANSLATIONS[lang];
    const isAr   = lang === 'ar';
    const label  = document.getElementById('langLabel');

    /* Direction + lang attr */
    html.setAttribute('lang', lang);
    html.setAttribute('dir',  isAr ? 'rtl' : 'ltr');
    body.classList.toggle('lang-ar', isAr);

    /* Update lang button label */
    if (label) label.textContent = isAr ? 'English' : 'العربية';

    /* Translate all [data-i18n] elements */
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    /* Translate placeholder attributes */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) {
        el.setAttribute('placeholder', t[key]);
      }
    });

    /* Persist */
    localStorage.setItem('novaCoffeeLang', lang);
  }

  /** Toggle between en and ar */
  function toggle() {
    apply(currentLang === 'en' ? 'ar' : 'en');
  }

  /** Initialise on page load */
  function init() {
    apply(currentLang);

    const btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', toggle);
  }

  return { init, apply, toggle, get current() { return currentLang; } };
})();


/* =========================================================
   3. STICKY NAVBAR
   ========================================================= */
const NavbarSystem = (() => {
  function init() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const update = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };

    window.addEventListener('scroll', update, { passive: true });
    update(); // initial check
  }

  return { init };
})();


/* =========================================================
   4. MOBILE MENU
   ========================================================= */
const MobileMenu = (() => {
  function init() {
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!hamburger || !mobileMenu) return;

    function toggle() {
      const isOpen = !mobileMenu.hidden;

      mobileMenu.hidden = isOpen;
      mobileMenu.classList.toggle('open', !isOpen);
      hamburger.classList.toggle('active', !isOpen);
      hamburger.setAttribute('aria-expanded', String(!isOpen));
    }

    function close() {
      mobileMenu.hidden = true;
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', toggle);

    /* Close when a menu link is clicked */
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
      link.addEventListener('click', close);
    });

    /* Close on Escape */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
    });
  }

  return { init };
})();


/* =========================================================
   5. SCROLL REVEAL
   ========================================================= */
const ScrollReveal = (() => {
  function init() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach(el => observer.observe(el));
  }

  return { init };
})();


/* =========================================================
   6. ACTIVE NAV LINK (highlight on scroll)
   ========================================================= */
const ActiveNav = (() => {
  function init() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link, .mobile-menu__link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
              const href = link.getAttribute('href');
              link.style.color = (href === `#${id}`)
                ? 'var(--color-gold)'
                : '';
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach(s => observer.observe(s));
  }

  return { init };
})();


/* =========================================================
   7. DRINK FILTER TABS
   ========================================================= */
const MenuFilter = (() => {
  function init() {
    const tabBtns  = document.querySelectorAll('.tab-btn');
    const cards    = document.querySelectorAll('.drink-card');
    if (!tabBtns.length || !cards.length) return;

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        /* Update tab state */
        tabBtns.forEach(b => {
          b.classList.remove('tab-btn--active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('tab-btn--active');
        btn.setAttribute('aria-selected', 'true');

        const filter = btn.getAttribute('data-filter');

        /* Show / hide cards */
        cards.forEach(card => {
          const category = card.getAttribute('data-category');
          const show     = filter === 'all' || category === filter;
          card.setAttribute('data-hidden', String(!show));

          /* Subtle entrance animation on show */
          if (show) {
            card.style.animation = 'none';
            card.offsetHeight;   // reflow
            card.style.animation = '';
          }
        });
      });
    });
  }

  return { init };
})();


/* =========================================================
   8. CONTACT FORM
   ========================================================= */
const ContactForm = (() => {
  function init() {
    const form    = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      /* Validate required fields */
      form.querySelectorAll('[required]').forEach(field => {
        const empty = !field.value.trim();
        field.classList.toggle('invalid', empty);
        if (empty) { valid = false; field.focus(); }
      });

      /* Email format check */
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value);
        emailField.classList.toggle('invalid', !emailOk);
        if (!emailOk) valid = false;
      }

      if (!valid) return;

      /* Simulate send (no backend in this demo) */
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Sending…';

      setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;

        /* Restore translated button text */
        const lang = LangSystem.current;
        submitBtn.textContent = TRANSLATIONS[lang]['contact.formSubmit'] || 'Send Message';

        /* Show success message */
        if (success) {
          success.hidden = false;
          success.textContent = TRANSLATIONS[lang]['contact.formSuccess'] || '✅ Message sent!';
          setTimeout(() => { success.hidden = true; }, 5000);
        }
      }, 900);
    });

    /* Remove invalid state on input */
    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('invalid'));
    });
  }

  return { init };
})();


/* =========================================================
   9. BACK TO TOP
   ========================================================= */
const BackToTop = (() => {
  function init() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 450);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  return { init };
})();


/* =========================================================
   10. SMOOTH ANCHOR SCROLLING
   (CSS `scroll-behavior: smooth` handles most, but this
    adds offset for fixed navbar height)
   ========================================================= */
const SmoothScroll = (() => {
  function init() {
    const OFFSET = 80; // px clearance above section

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const top = target.getBoundingClientRect().top + window.scrollY - OFFSET;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  return { init };
})();


/* =========================================================
   11. HERO PARALLAX (subtle, desktop only)
   ========================================================= */
const HeroParallax = (() => {
  function init() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled > window.innerHeight) return;
      const orb1 = hero.querySelector('.hero__bg-orb--1');
      const orb2 = hero.querySelector('.hero__bg-orb--2');
      if (orb1) orb1.style.transform = `translateY(${scrolled * 0.15}px)`;
      if (orb2) orb2.style.transform = `translateY(${scrolled * -0.1}px)`;
    }, { passive: true });
  }

  return { init };
})();


/* =========================================================
   12. INITIALISE ALL SYSTEMS
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  LangSystem.init();    // must be first — sets page language
  NavbarSystem.init();
  MobileMenu.init();
  ScrollReveal.init();
  ActiveNav.init();
  MenuFilter.init();
  ContactForm.init();
  BackToTop.init();
  SmoothScroll.init();
  HeroParallax.init();

  console.log('%c☕ Nova Coffee — ready!', 'color:#c8762a; font-weight:bold; font-size:14px;');
});
