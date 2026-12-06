/**
 * Mahdi Developer Portfolio
 * Core Javascript Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  initHamburgerMenu();
  initScrollAnimations();
  initNavbarScroll();
  initActiveNavLinkOnScroll();
  initCursorGlow();
  initStatsCounter();
  initHeroParticles();
  initContactForm();
  initFooterYear();
});

/* ==========================================================================
   TRANSLATIONS
   ========================================================================== */
const translations = {
  en: {
    // Navbar
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    lang_label: 'عربي',

    // Hero
    hero_badge: 'Available for Opportunities',
    hero_greeting: "Hello, I'm",
    hero_role1: 'Full-Stack Developer',
    hero_role2: 'Cyber Security Engineer',
    hero_role3: 'Problem Solver',
    hero_description: 'I engineer high-performance, scalable web systems secured from the ground up. Combining robust full-stack architecture with clean code to build powerful, bulletproof digital experiences.',
    hero_cta_work: 'View My Work',
    hero_cta_contact: 'Get In Touch',
    hero_stat_projects: 'Projects',
    hero_stat_tech: 'Technologies',
    hero_stat_passion: 'Passion',
    hero_scroll: 'Scroll',

    // About
    about_card_role: 'Developer & Security Engineer',
    about_card_learning: 'Learning',
    about_card_coding: 'Coding',
    about_label: 'About Me',
    about_title_html: 'Engineering Secure & Scalable <span class="gradient-text">Web Applications</span>',
    about_text_1: 'I am a Full-Stack Developer and Cyber Security Engineer dedicated to building robust, high-performance web systems. I bridge the gap between complex application development and proactive security defense, ensuring systems are resilient, performant, and protected.',
    about_text_2: 'My development philosophy centers on secure coding standards, clean architecture, and intuitive user experiences. Whether developing microservices, setting up database systems, or securing APIs against web vulnerabilities, I bring absolute precision and security focus to every line of code.',
    about_focuses_title: 'What I Do',
    about_focus_1: 'Full-Stack Web Engineering',
    about_focus_2: 'Secure Coding & Penetration Testing',
    about_focus_3: 'API Security & Robust Authentication',
    about_focus_4: 'Network Security & System Auditing',

    // Skills
    skills_label: 'Skills & Expertise',
    skills_title: 'Technologies I Work With',
    skills_frontend: 'Frontend',
    skills_backend: 'Backend',
    skills_tools: 'Tools & DevOps',
    skills_security: 'Cyber Security',
    skills_responsive: 'Responsive Design',
    skills_auth: 'Authentication',
    skills_secure_coding: 'Secure Coding',
    skills_pentest: 'Penetration Testing',
    skills_vuln: 'Vulnerability Assessment',
    skills_crypto: 'Cryptography',
    skills_api_sec: 'API Security',
    skills_net_sec: 'Network Security',

    // Projects
    projects_label: 'Portfolio',
    projects_title: 'Featured Projects',
    projects_description: 'A showcase of my work — from full-stack apps to creative experiments.',
    project1_badge: 'Web App',
    project1_desc: 'A live sports streaming platform with real-time match updates, admin panel, and responsive UI.',
    project2_badge: 'Full-Stack',
    project2_desc: 'A wedding services marketplace connecting couples with vendors, featuring role-based auth and dashboards.',
    project3_badge: 'Portfolio',
    project3_title: 'Developer Portfolio',
    project3_desc: 'A modern, animated portfolio with dark/light themes, glassmorphism effects, and smooth animations.',
    project4_badge: 'Full-Stack',
    project4_title: 'Rahlati Platform',
    project4_desc: 'Built a travel booking platform using Next.js (frontend) and Laravel (backend REST API). Designed a 17-table relational database schema and 65+ API endpoints supporting bookings, users, and providers. Implemented a Redis + MySQL architecture for real-time GPS tracking.',
    project5_badge: 'Web App',
    project5_title: 'University Management Platform',
    project5_desc: 'A comprehensive pedagogical management portal for Abbas Laghrour University of Khenchela, providing dedicated spaces for students, teachers, and administrators to manage timetables, track attendance, view grades, and oversee Master\'s theses.',

    // Contact
    contact_label: 'Get In Touch',
    contact_title_html: "Let's Build Something <span class=\"gradient-text\">Amazing Together</span>",
    contact_description: "Have a project in mind or just want to chat? I'm always open to discussing new opportunities, creative ideas, or ways to bring your vision to life.",
    contact_socials_title: 'Connect With Me',
    form_name_label: 'Your Name',
    form_name_placeholder: 'John Doe',
    form_email_label: 'Email Address',
    form_email_placeholder: 'john@example.com',
    form_message_label: 'Your Message',
    form_message_placeholder: 'Tell me about your project...',
    form_submit: 'Send Message',
    form_sending: 'Sending...',
    form_success: '✓ Message sent successfully! I will get back to you soon.',
    form_error: '✗ Failed to send message. Please try again later.',

    // Footer
    footer_tagline: 'Building modern digital experiences',
    footer_rights_html: '&copy; <span id="footerYear"></span> Mahdi. All rights reserved.',
    footer_made_html: 'Made with <i class="fas fa-heart"></i> with passion & creativity',
  },

  ar: {
    // Navbar
    nav_about: 'عني',
    nav_skills: 'المهارات',
    nav_projects: 'المشاريع',
    nav_contact: 'تواصل',
    lang_label: 'EN',

    // Hero
    hero_badge: 'متاح للفرص الجديدة',
    hero_greeting: 'مرحبًا، أنا',
    hero_role1: 'مطور Full-Stack',
    hero_role2: 'مهندس أمن سيبراني',
    hero_role3: 'حلّال مشاكل',
    hero_description: 'أقوم بهندسة أنظمة ويب عالية الأداء وقابلة للتوسع ومؤمّنة من الأساس. أجمع بين بنية Full-Stack المتينة والكود النظيف لبناء تجارب رقمية قوية ومحمية.',
    hero_cta_work: 'شاهد أعمالي',
    hero_cta_contact: 'تواصل معي',
    hero_stat_projects: 'مشاريع',
    hero_stat_tech: 'تقنيات',
    hero_stat_passion: 'شغف',
    hero_scroll: 'تمرير',

    // About
    about_card_role: 'مطوّر ومهندس أمن',
    about_card_learning: 'تعلّم',
    about_card_coding: 'برمجة',
    about_label: 'عنّي',
    about_title_html: 'هندسة تطبيقات ويب آمنة <span class="gradient-text">وقابلة للتوسع</span>',
    about_text_1: 'أنا مطوّر Full-Stack ومهندس أمن سيبراني مكرّس لبناء أنظمة ويب متينة وعالية الأداء. أربط بين تطوير التطبيقات المعقدة والدفاع الأمني الاستباقي لضمان أنظمة مرنة وآمنة.',
    about_text_2: 'فلسفتي في التطوير تتمحور حول معايير البرمجة الآمنة والبنية النظيفة وتجارب المستخدم البديهية. سواء في تطوير الخدمات المصغّرة أو إعداد قواعد البيانات أو تأمين الواجهات البرمجية، أُقدّم دقة مطلقة وتركيز أمني في كل سطر كود.',
    about_focuses_title: 'ما أفعله',
    about_focus_1: 'هندسة ويب Full-Stack',
    about_focus_2: 'البرمجة الآمنة واختبار الاختراق',
    about_focus_3: 'أمن الواجهات البرمجية والمصادقة',
    about_focus_4: 'أمن الشبكات وتدقيق الأنظمة',

    // Skills
    skills_label: 'المهارات والخبرات',
    skills_title: 'التقنيات التي أعمل بها',
    skills_frontend: 'الواجهة الأمامية',
    skills_backend: 'الواجهة الخلفية',
    skills_tools: 'الأدوات و DevOps',
    skills_security: 'الأمن السيبراني',
    skills_responsive: 'تصميم متجاوب',
    skills_auth: 'المصادقة',
    skills_secure_coding: 'البرمجة الآمنة',
    skills_pentest: 'اختبار الاختراق',
    skills_vuln: 'تقييم الثغرات',
    skills_crypto: 'التشفير',
    skills_api_sec: 'أمن الـ API',
    skills_net_sec: 'أمن الشبكات',

    // Projects
    projects_label: 'معرض الأعمال',
    projects_title: 'المشاريع المميزة',
    projects_description: 'عرض لأعمالي — من تطبيقات Full-Stack إلى تجارب إبداعية.',
    project1_badge: 'تطبيق ويب',
    project1_desc: 'منصة بث رياضي مباشر مع تحديثات المباريات في الوقت الحقيقي ولوحة تحكم وواجهة متجاوبة.',
    project2_badge: 'Full-Stack',
    project2_desc: 'سوق لخدمات الأعراس يربط الأزواج بمقدمي الخدمات، مع نظام مصادقة ولوحات تحكم حسب الأدوار.',
    project3_badge: 'ملف شخصي',
    project3_title: 'ملف المطوّر',
    project3_desc: 'ملف شخصي حديث ومتحرك مع أوضاع داكنة/فاتحة وتأثيرات زجاجية ورسوم متحركة سلسة.',
    project4_badge: 'Full-Stack',
    project4_title: 'منصة رحلاتي',
    project4_desc: 'بناء منصة حجز سفر باستخدام Next.js (الواجهة الأمامية) و Laravel (واجهة برمجية خلفية). تصميم مخطط قاعدة بيانات من 17 جدولًا و 65+ نقطة نهاية API تدعم الحجوزات والمستخدمين والمزودين. تطبيق بنية Redis + MySQL لتتبع GPS في الوقت الحقيقي.',
    project5_badge: 'تطبيق ويب',
    project5_title: 'منصة التسيير الجامعي',
    project5_desc: 'منصة شاملة للتسيير البيداغوجي بجامعة عباس لغرور - خنشلة، توفر فضاءات مخصصة للطلبة والأساتذة والإدارة لتنظيم الجداول الزمنية، متابعة الحضور والغياب، الاطلاع على النقاط، وإدارة مذكرات الماستر.',

    // Contact
    contact_label: 'تواصل معي',
    contact_title_html: 'لنبنِ شيئًا <span class="gradient-text">رائعًا معًا</span>',
    contact_description: 'لديك مشروع في ذهنك أو تريد الدردشة فقط؟ أنا دائمًا منفتح على مناقشة الفرص الجديدة والأفكار الإبداعية.',
    contact_socials_title: 'تواصل معي',
    form_name_label: 'اسمك',
    form_name_placeholder: 'أدخل اسمك',
    form_email_label: 'البريد الإلكتروني',
    form_email_placeholder: 'example@email.com',
    form_message_label: 'رسالتك',
    form_message_placeholder: 'أخبرني عن مشروعك...',
    form_submit: 'إرسال الرسالة',
    form_sending: 'جاري الإرسال...',
    form_success: '✓ تم إرسال الرسالة بنجاح! سأرد عليك قريبًا.',
    form_error: '✗ فشل إرسال الرسالة. حاول مرة أخرى لاحقًا.',

    // Footer
    footer_tagline: 'بناء تجارب رقمية حديثة',
    footer_rights_html: '&copy; <span id="footerYear"></span> مهدي. جميع الحقوق محفوظة.',
    footer_made_html: 'صُنع بـ <i class="fas fa-heart"></i> بكل شغف وإبداع',
  }
};

/* ==========================================================================
   LANGUAGE SWITCHER
   ========================================================================== */
function initLanguage() {
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');

  // Load saved language or default to English
  const savedLang = localStorage.getItem('lang') || 'en';
  applyLanguage(savedLang);

  langToggle.addEventListener('click', () => {
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage(newLang);
    localStorage.setItem('lang', newLang);
  });
}

function applyLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  // Set html attributes
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  // Update the toggle label
  const langLabel = document.getElementById('langLabel');
  if (langLabel) {
    langLabel.textContent = t.lang_label;
  }

  // Translate all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      // If key ends with _html, use innerHTML to preserve inner tags
      if (key.endsWith('_html')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) {
      el.setAttribute('placeholder', t[key]);
    }
  });

  // Re-set the footer year after innerHTML replacement
  initFooterYear();
}

/* ==========================================================================
   THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  
  // Check for saved theme preference, otherwise default to dark mode
  const savedTheme = localStorage.getItem('theme') || 'dark-mode';
  
  if (savedTheme === 'light-mode') {
    document.documentElement.classList.add('light-mode');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
  } else {
    document.documentElement.classList.remove('light-mode');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light-mode');
    
    if (isLight) {
      localStorage.setItem('theme', 'light-mode');
      themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
      localStorage.setItem('theme', 'dark-mode');
      themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
  });
}

/* ==========================================================================
   MOBILE HAMBURGER MENU
   ========================================================================== */
function initHamburgerMenu() {
  const navHamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const toggleMenu = () => {
    navHamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('overflow-hidden');
  };

  navHamburger.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Set delay if defined in markup
        const delay = entry.target.getAttribute('data-delay');
        if (delay) {
          setTimeout(() => {
            entry.target.classList.add('active');
          }, parseInt(delay));
        } else {
          entry.target.classList.add('active');
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

/* ==========================================================================
   NAVBAR STYLE ON SCROLL
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once at load
}

/* ==========================================================================
   ACTIVE LINK HIGHLIGHT ON SCROLL
   ========================================================================== */
function initActiveNavLinkOnScroll() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === currentSectionId) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   CURSOR GLOW EFFECT
   ========================================================================== */
function initCursorGlow() {
  const cursorGlow = document.getElementById('cursorGlow');
  
  if (!cursorGlow) return;

  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

/* ==========================================================================
   STATS NUMBER COUNT UP
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 seconds
    const stepTime = Math.max(Math.floor(duration / target), 30);
    let current = 0;
    
    const timer = setInterval(() => {
      current += 1;
      element.textContent = current;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      }
    }, stepTime);
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(number => observer.observe(number));
}

/* ==========================================================================
   HERO PARTICLES BACKGROUND (HTML5 CANVAS)
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;

  // Set canvas size
  const resizeCanvas = () => {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  };
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle parameters
  const particles = [];
  const particleCount = 45;
  const connectionDistance = 120;
  
  let mouse = { x: null, y: null };
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * 0.6 - 0.3;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around screen
      if (this.x > canvas.width) this.x = 0;
      else if (this.x < 0) this.x = canvas.width;
      
      if (this.y > canvas.height) this.y = 0;
      else if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      const isLightMode = document.documentElement.classList.contains('light-mode');
      ctx.fillStyle = isLightMode ? 'rgba(99, 102, 241, 0.4)' : 'rgba(127, 90, 240, 0.4)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Populate particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Animation loop
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLightMode = document.documentElement.classList.contains('light-mode');
    
    // Draw and update particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.strokeStyle = isLightMode 
            ? `rgba(99, 102, 241, ${alpha})` 
            : `rgba(127, 90, 240, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }

      // Mouse interactive connection
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < 180) {
          const malpha = (1 - mdist / 180) * 0.25;
          ctx.strokeStyle = isLightMode 
            ? `rgba(99, 102, 241, ${malpha})` 
            : `rgba(127, 90, 240, ${malpha})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  };

  animate();
}

/* ==========================================================================
   CONTACT FORM SUBMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get current language for status messages
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const t = translations[currentLang];

    // Disable submit button and show sending state
    submitBtn.disabled = true;
    const btnText = submitBtn.querySelector('span');
    btnText.textContent = t.form_sending;

    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    try {
      // Use Formspree API endpoint matching existing portfolio logic structure
      const response = await fetch('https://formspree.io/f/xblnnnvr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        status.textContent = t.form_success;
        status.className = 'form-status success';
        form.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      status.textContent = t.form_error;
      status.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      btnText.textContent = t.form_submit;
      
      // Auto clear status message after 5 seconds
      setTimeout(() => {
        status.textContent = '';
        status.className = 'form-status';
      }, 5000);
    }
  });
}

/* ==========================================================================
   FOOTER AUTOMATIC YEAR
   ========================================================================== */
function initFooterYear() {
  const yearElement = document.getElementById('footerYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}
