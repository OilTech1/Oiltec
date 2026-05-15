const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mainHeader = document.getElementById('mainHeader');
const langBtn = document.getElementById('langBtn');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterInput = document.getElementById('newsletterInput');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');

const i18n = {
  ar: {
    'top.address': 'مدينة السادات، مصر',
    'nav.home': 'الرئيسية',
    'nav.company': 'الشركة',
    'nav.sectors': 'قطاعات الأعمال',
    'nav.quality': 'الجودة',
    'nav.export': 'التصدير',
    'nav.impact': 'أثرنا',
    'nav.media': 'مركز الإعلام',
    'nav.careers': 'الوظائف',
    'nav.contact': 'اتصل بنا',
    'mega.sectors.title': 'منظومة متكاملة عبر سلاسل القيمة',
    'mega.sectors.refining': 'تكرير الزيوت',
    'mega.sectors.soap': 'الصابون والعناية الشخصية',
    'mega.sectors.ghee': 'السمن النباتي',
    'mega.sectors.packaging': 'تصنيع العبوات البلاستيكية',
    'mega.quality.title': 'اعتماد عالمي ومعايير صارمة',
    'mega.quality.iso': 'شهادات ISO',
    'mega.quality.safety': 'سلامة الغذاء',
    'mega.quality.lab': 'معامل متطورة',
    'mega.quality.trace': 'التتبع والجودة الشاملة',
    'hero.badge': 'حلول صناعية غذائية بمعايير عالمية',
    'hero.title': 'مبني على التراث، <span class="block mt-3 md:mt-5">ومدفوع بالابتكار</span>',
    'hero.desc': 'نقود مستقبل الصناعات الغذائية والزيوت من خلال بنية تشغيلية متكاملة، خبرة تراكمية، وتقنيات حديثة تُسرّع الجودة وتوسّع الانتشار عالميًا.',
    'hero.cta1': 'كتالوج أويل تك',
    'hero.cta2': 'الملف التعريفي لشركتنا',
    'hero.cardTitle': 'قدرات تشغيلية متقدمة',
    'hero.card1': 'تكامل رأسي من المواد الخام حتى المنتج النهائي',
    'hero.card2': 'عمليات مدفوعة بالبيانات لضمان الثبات والجودة',
    'hero.card3': 'مرونة تصنيعية تخدم أسواقًا محلية ودولية',
    'partners.title': 'موثوق بها من قِبل روّاد الصناعة',
    'services.title': 'خدماتنا الأساسية: التصنيع المتكامل من البداية إلى النهاية',
    'services.desc': 'نقدم منظومة تشغيلية متقدمة تضمن السرعة، الكفاءة، وجودة المنتج النهائي عبر وحدات صناعية متخصصة.',
    'services.soap': 'الصابون ومنتجات العناية الشخصية',
    'services.soapDesc': 'تركيبات متوازنة وعالية الأداء لعلامات تجارية محلية وإقليمية.',
    'services.refining': 'تكرير الزيوت',
    'services.refiningDesc': 'تقنيات متطورة لإنتاج زيوت نقية ومستقرة تلبي أعلى معايير الجودة.',
    'services.ghee': 'السمن النباتي',
    'services.gheeDesc': 'تركيبات موثوقة بطعم غني وثبات ممتاز لسلاسل الإمداد الغذائية.',
    'services.bottles': 'تصنيع الزجاجات البلاستيكية',
    'services.bottlesDesc': 'حلول تعبئة مرنة ومستدامة تدعم الكفاءة التشغيلية وسلامة المنتج.',
    'common.readMore': 'اقرأ المزيد',
    'about.kicker': 'عن شركتنا',
    'about.title': 'عن شركتنا – شريككم الموثوق',
    'about.desc': 'على مدار أكثر من 80 عامًا، بنينا منظومة تصنيع متكاملة تجمع بين الإرث الصناعي المصري والابتكار الحديث، لنقدم منتجات غذائية واستهلاكية موثوقة بجودة ثابتة وقدرة توسع عالمية.',
    'about.years': 'عامًا من الخبرة',
    'about.tons': 'طن سنويًا',
    'about.workforce': 'قوة عاملة',
    'about.countries': 'دولة تصدير',
    'products.title': 'المنتجات المميزة',
    'products.royalOil': 'زيت رويال',
    'products.royalOilDesc': 'زيت نباتي نقي بتوازن مثالي للطهي الاحترافي واليومي.',
    'products.royalGhee': 'سمن رويال',
    'products.royalGheeDesc': 'سمن نباتي بقوام غني واستقرار عالٍ لمطابخ الإنتاج الكبير.',
    'products.fineSoap': 'صابون فاين',
    'products.fineSoapDesc': 'نظافة فعّالة ولطيفة بتركيبات موثوقة للاستخدام اليومي.',
    'products.viewAll': 'عرض جميع المنتجات',
    'export.title': 'الحضور الدولي والتصدير',
    'export.desc': 'نخدم أكثر من 30 سوقًا دوليًا عبر شبكة إمداد موثوقة، وشراكات استراتيجية طويلة الأمد.',
    'export.country.qatar': 'قطر',
    'export.country.germany': 'ألمانيا',
    'export.country.italy': 'إيطاليا',
    'export.country.spain': 'إسبانيا',
    'export.country.ethiopia': 'إثيوبيا',
    'export.country.kenya': 'كينيا',
    'export.country.iraq': 'العراق',
    'export.country.jordan': 'الأردن',
    'export.country.france': 'فرنسا',
    'export.country.usa': 'الولايات المتحدة',
    'export.country.uae': 'الإمارات',
    'export.country.ksa': 'السعودية',
    'export.country.libya': 'ليبيا',
    'export.country.sudan': 'السودان',
    'testimonials.title': 'شهادات العملاء',
    'testimonials.unilever': '"شريك موثوق يمتلك قدرة استثنائية على الالتزام بالجودة والتسليم في الوقت المحدد على نطاق واسع."',
    'testimonials.wfp': '"كفاءة تشغيلية عالية وسجل أداء قوي في برامج الإمداد الغذائي الإنساني عبر أسواق متعددة."',
    'sustain.badge': 'Sustainability',
    'sustain.title': 'التزامنا: نبني مستقبلًا مستدامًا معًا',
    'sustain.desc': 'نخفض الأثر البيئي عبر كفاءة الطاقة، تطوير مواد تعبئة صديقة للبيئة، وتبني ممارسات إنتاج مسؤولة تدعم الأجيال القادمة.',
    'sustain.item1': 'مبادرات خفض الانبعاثات في خطوط الإنتاج',
    'sustain.item2': 'تعبئة ذكية قابلة لإعادة التدوير',
    'sustain.item3': 'إدارة موارد مسؤولة للمياه والطاقة',
    'footer.brandDesc': 'شريك صناعي استراتيجي يقدّم حلول تصنيع غذائي متكاملة بمعايير جودة عالمية.',
    'footer.quick': 'روابط سريعة',
    'footer.services': 'الخدمات',
    'footer.news': 'النشرة البريدية',
    'footer.newsDesc': 'اشترك للحصول على آخر الأخبار والتحديثات.',
    'footer.emailPlaceholder': 'البريد الإلكتروني',
    'footer.subscribe': 'اشترك الآن',
    'footer.copy': '©2026 Oiltec. جميع الحقوق محفوظة. مدعوم من Vortex',
    'newsletter.success': 'تم الاشتراك بنجاح. شكرًا لك.',
    'newsletter.invalid': 'يرجى إدخال بريد إلكتروني صالح.',
    'common.backToTop': 'العودة للأعلى'
  },
  en: {
    'top.address': 'Sadat City, Egypt',
    'nav.home': 'Home',
    'nav.company': 'Company',
    'nav.sectors': 'Business Sectors',
    'nav.quality': 'Quality',
    'nav.export': 'Export',
    'nav.impact': 'Our Impact',
    'nav.media': 'Media Center',
    'nav.careers': 'Careers',
    'nav.contact': 'Contact Us',
    'mega.sectors.title': 'Integrated Value Chain Ecosystem',
    'mega.sectors.refining': 'Oil Refining',
    'mega.sectors.soap': 'Soap & Personal Care',
    'mega.sectors.ghee': 'Vegetable Ghee',
    'mega.sectors.packaging': 'Plastic Packaging',
    'mega.quality.title': 'Global Certifications & Strict Standards',
    'mega.quality.iso': 'ISO Certifications',
    'mega.quality.safety': 'Food Safety',
    'mega.quality.lab': 'Advanced Laboratories',
    'mega.quality.trace': 'Traceability & TQM',
    'hero.badge': 'Industrial Food Solutions with Global Standards',
    'hero.title': 'Built on Heritage, <span class="block mt-3 md:mt-5">Driven by Innovation</span>',
    'hero.desc': 'We shape the future of food and edible oils through integrated operations, decades of expertise, and modern technologies that scale quality worldwide.',
    'hero.cta1': 'Oiltec Catalog',
    'hero.cta2': 'Corporate Profile',
    'hero.cardTitle': 'Advanced Operational Capabilities',
    'hero.card1': 'Vertical integration from raw material to final product',
    'hero.card2': 'Data-driven operations for consistency and quality',
    'hero.card3': 'Manufacturing agility for local and global markets',
    'partners.title': 'Trusted by Industry Leaders',
    'services.title': 'Our Core Services: End-to-End Integrated Manufacturing',
    'services.desc': 'We deliver an advanced operational ecosystem that ensures speed, efficiency, and consistent product quality.',
    'services.soap': 'Soap & Personal Care Products',
    'services.soapDesc': 'Balanced, high-performance formulations for local and regional brands.',
    'services.refining': 'Oil Refining',
    'services.refiningDesc': 'Advanced techniques for pure and stable oils aligned with top standards.',
    'services.ghee': 'Vegetable Ghee',
    'services.gheeDesc': 'Reliable rich formulations with excellent stability for food supply chains.',
    'services.bottles': 'Plastic Bottle Manufacturing',
    'services.bottlesDesc': 'Flexible and sustainable packaging solutions for operational efficiency.',
    'common.readMore': 'Read More',
    'about.kicker': 'About Us',
    'about.title': 'About Our Company - Your Trusted Partner',
    'about.desc': 'For over 80 years, we have built an integrated manufacturing ecosystem that blends Egyptian industrial heritage with modern innovation.',
    'about.years': 'Years of Experience',
    'about.tons': 'Tons Annually',
    'about.workforce': 'Workforce',
    'about.countries': 'Export Countries',
    'products.title': 'Featured Products',
    'products.royalOil': 'Royal Oil',
    'products.royalOilDesc': 'Pure vegetable oil with a perfect balance for daily and professional cooking.',
    'products.royalGhee': 'Royal Ghee',
    'products.royalGheeDesc': 'Rich vegetable ghee with high stability for large-scale kitchens.',
    'products.fineSoap': 'Fine Soap',
    'products.fineSoapDesc': 'Effective and gentle cleansing formula for everyday use.',
    'products.viewAll': 'View All Products',
    'export.title': 'Global Presence & Export',
    'export.desc': 'Serving 30+ international markets through a reliable supply network and strategic partnerships.',
    'export.country.qatar': 'Qatar',
    'export.country.germany': 'Germany',
    'export.country.italy': 'Italy',
    'export.country.spain': 'Spain',
    'export.country.ethiopia': 'Ethiopia',
    'export.country.kenya': 'Kenya',
    'export.country.iraq': 'Iraq',
    'export.country.jordan': 'Jordan',
    'export.country.france': 'France',
    'export.country.usa': 'USA',
    'export.country.uae': 'UAE',
    'export.country.ksa': 'KSA',
    'export.country.libya': 'Libya',
    'export.country.sudan': 'Sudan',
    'testimonials.title': 'Client Testimonials',
    'testimonials.unilever': '"A trusted partner with exceptional commitment to quality and on-time delivery at scale."',
    'testimonials.wfp': '"High operational efficiency and strong performance record across humanitarian food programs."',
    'sustain.badge': 'Sustainability',
    'sustain.title': 'Our Commitment: Building a Sustainable Future Together',
    'sustain.desc': 'We reduce environmental impact through energy efficiency, eco-friendly packaging, and responsible manufacturing.',
    'sustain.item1': 'Emission reduction initiatives in production lines',
    'sustain.item2': 'Smart recyclable packaging',
    'sustain.item3': 'Responsible water and energy management',
    'footer.brandDesc': 'A strategic manufacturing partner delivering integrated food production solutions with global standards.',
    'footer.quick': 'Quick Links',
    'footer.services': 'Services',
    'footer.news': 'Newsletter',
    'footer.newsDesc': 'Subscribe to get our latest news and updates.',
    'footer.emailPlaceholder': 'Email Address',
    'footer.subscribe': 'Subscribe',
    'footer.copy': '©2026 Oiltec. All rights reserved. Powered by Vortex',
    'newsletter.success': 'Subscribed successfully. Thank you.',
    'newsletter.invalid': 'Please enter a valid email address.',
    'common.backToTop': 'Back to top'
  }
};

function t(key) {
  const lang = html.lang === 'en' ? 'en' : 'ar';
  return (i18n[lang] && i18n[lang][key]) || key;
}

function applyLanguage(lang) {
  const map = i18n[lang] || i18n.ar;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (map[key]) el.innerHTML = map[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (map[key]) el.setAttribute('placeholder', map[key]);
  });

  html.lang = lang === 'ar' ? 'ar' : 'en';
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
  if (backToTop) backToTop.setAttribute('aria-label', map['common.backToTop']);
  localStorage.setItem('oiltec-lang', lang);
}

function applyTheme(theme) {
  if (theme === 'dark') {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
  localStorage.setItem('oiltec-theme', theme);
}

function closeMegaMenus() {
  document.querySelectorAll('[data-mega]').forEach((menu) => menu.classList.remove('open'));
}

function showToast(message, isError = false) {
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.classList.toggle('error', isError);
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.remove('error');
  }, 2500);
}

function updateScrollState() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  if (scrollProgress) {
    scrollProgress.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
  }

  if (mainHeader) {
    mainHeader.classList.toggle('scrolled', scrollTop > 20);
  }

  if (backToTop) {
    backToTop.classList.toggle('show', scrollTop > 500);
  }
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('main section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  let currentId = '';

  sections.forEach((section) => {
    const top = section.offsetTop - 140;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      currentId = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}

const savedTheme = localStorage.getItem('oiltec-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

const savedLang = localStorage.getItem('oiltec-lang') || 'ar';
applyLanguage(savedLang);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = html.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
  });
}

if (langBtn) {
  langBtn.addEventListener('click', () => {
    const next = html.lang === 'ar' ? 'en' : 'ar';
    applyLanguage(next);
  });
}

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

const megaTriggers = document.querySelectorAll('[data-mega-trigger]');
megaTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const key = trigger.dataset.megaTrigger;
    const target = document.querySelector(`[data-mega="${key}"]`);
    if (!target) return;
    const isOpen = target.classList.contains('open');
    closeMegaMenus();
    if (!isOpen) target.classList.add('open');
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-mega]') && !e.target.closest('[data-mega-trigger]')) {
    closeMegaMenus();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMegaMenus();
    if (mobileMenu) mobileMenu.classList.remove('open');
  }
});

window.addEventListener('scroll', () => {
  updateScrollState();
  updateActiveNavLink();
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (newsletterForm && newsletterInput) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isValid = newsletterInput.checkValidity() && /.+@.+\..+/.test(newsletterInput.value.trim());
    if (!isValid) {
      showToast(t('newsletter.invalid'), true);
      return;
    }

    showToast(t('newsletter.success'));
    newsletterForm.reset();
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const counterElements = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const decimals = Number.isInteger(target) ? 0 : 1;
      let current = 0;
      const step = target / 70;

      const update = () => {
        current += step;
        if (current >= target) {
          const finalValue = decimals ? target.toFixed(decimals) : Math.round(target).toString();
          el.textContent = `${finalValue}${suffix}`;
          return;
        }
        const value = decimals ? current.toFixed(decimals) : Math.round(current).toString();
        el.textContent = `${value}${suffix}`;
        requestAnimationFrame(update);
      };

      update();
      obs.unobserve(el);
    });
  },
  { threshold: 0.45 }
);

counterElements.forEach((counter) => counterObserver.observe(counter));

updateScrollState();
updateActiveNavLink();
