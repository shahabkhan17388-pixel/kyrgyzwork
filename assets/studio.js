/* KYRGYZ WORK — STUDIO SYSTEM behaviour and translations. */
(function () {
  'use strict';

  document.documentElement.classList.add('st-js');

  var strings = {
    en: {
      skip: 'Skip to content',
      'top.location': 'Bishkek · Kyrgyzstan',
      'top.promise': 'Clear terms before you travel',
      'nav.register': 'Register now',

      'hero.kicker': 'Recruitment · Workforce solutions · Kyrgyzstan',
      'hero.line1': 'People for your work.',
      'hero.line2': 'Opportunity for people.',
      'hero.lead': 'We connect employers in Kyrgyzstan with workers from Pakistan and South Asia — and help every candidate understand the real terms before they apply.',
      'hero.btn.worker': 'Register as a worker',
      'hero.btn.jobs': 'Explore jobs',
      'hero.btn.employers': 'Hire workers',
      'hero.proof1': 'Employer-funded recruitment',
      'hero.proof2': 'Written terms before you decide',
      'hero.proof3': 'English · Urdu · Russian support',
      'hero.calc': 'Need a visa estimate? Open the calculator',

      'visual.verified': 'Verified path',
      'visual.title': 'Opportunity brief',
      'visual.row1': 'Role & written terms',
      'visual.row2': 'Documents checked',
      'visual.row3': 'Visa guidance',
      'visual.row4': 'Start work with clarity',
      'visual.foot': 'Clear steps · No hidden placement fee',
      'visual.float1': 'Employer funded',
      'visual.float2': 'Languages spoken',
      'visual.seal': 'Bishkek',

      'ticker.langs': 'Languages, one team',
      'ticker.base': 'Based in Bishkek',
      'ticker.fee': 'Worker placement fee',
      'ticker.terms': 'Terms in writing',

      'pathways.kicker': 'Two paths · One clear process',
      'pathways.title': 'Built for people on both sides of the work.',
      'pathways.lead': 'Whether you are looking for work or hiring a team, you get the same thing: straight answers, written terms and a real person to talk to.',
      'worker.title': 'For workers',
      'worker.text': 'Tell us what you can do and where you want to work. We will check current requirements and explain the next steps in your language.',
      'worker.li1': 'No KYRGYZ WORK placement fee for candidates',
      'worker.li2': 'Role, salary and accommodation discussed in writing',
      'worker.li3': 'Practical document and visa guidance',
      'worker.btn': 'Send registration on WhatsApp',
      'employer.title': 'For employers',
      'employer.text': 'Share the headcount, skills, worksite and timeline. We will come back with a practical recruitment plan and clear commercial terms.',
      'employer.li1': 'Role-specific candidate shortlist',
      'employer.li2': 'Document and visa coordination',
      'employer.li3': 'Written proposal before work begins',
      'employer.btn': 'Send request on WhatsApp',

      'form.name': 'Full name',
      'form.phone': 'WhatsApp number',
      'form.role': 'Preferred role',
      'form.country': 'Current country',
      'form.company': 'Company name',
      'form.count': 'Workers needed',
      'form.roles': 'Role / skills',
      'form.note': 'Your details go straight to our team on WhatsApp. Never send money before written terms are agreed.',

      'jobs.breadcrumb': 'Find Jobs',
      'jobs.kicker': 'Current pathways',
      'jobs.title': 'What kind of work are you looking for?',
      'jobs.lead': 'These are recruitment categories, not a guarantee that every role is open right now. Availability, salary and conditions must always be confirmed individually.',
      'jobs.cat1': 'Construction',
      'jobs.title1': 'Construction workers',
      'jobs.desc1': 'Site work, concrete support, material handling and finishing assistance for active projects in Kyrgyzstan.',
      'jobs.cat2': 'Finishing',
      'jobs.title2': 'Painters',
      'jobs.desc2': 'Interior and exterior painting with surface preparation, priming and documented project scope.',
      'jobs.cat3': 'Garments',
      'jobs.title3': 'Sewing operators',
      'jobs.desc3': 'Industrial sewing and garment assembly roles with clear output expectations and quality checks.',
      'jobs.welders.tag': 'Skilled trades',
      'jobs.welders.title': 'Welders & steel fabricators',
      'jobs.welders.desc': 'Welding, metal fabrication and steel-assembly experience for workshop and project requirements.',
      'jobs.tailors.tag': 'Garments',
      'jobs.tailors.title': 'Tailors & garment workers',
      'jobs.tailors.desc': 'Custom tailoring, pattern cutting, alterations and garment production skills.',
      'jobs.masons.tag': 'Construction',
      'jobs.masons.title': 'Masons & block layers',
      'jobs.masons.desc': 'Bricklaying, blockwork, mortar finishing and masonry experience for construction projects.',
      'jobs.location': 'Bishkek · Kyrgyzstan',
      'jobs.type': 'Project-based',
      'jobs.view': 'View role',
      'jobs.viewall': 'See all job categories',

      'jobhero.kicker': 'Careers · Kyrgyzstan · South Asia',
      'jobhero.line1': 'Find work with',
      'jobhero.line2': 'the facts in front of you.',
      'jobhero.lead': 'Explore recruitment categories, understand what must be confirmed, and send one clear introduction to our team on WhatsApp.',
      'jobhero.apply': 'Apply via WhatsApp',
      'jobhero.process': 'How the process works',
      'jobhero.stat1': 'Recruitment categories',
      'jobhero.stat2': 'Languages supported',
      'jobhero.stat3': 'Worker placement fee',

      'filter.all': 'All roles',
      'filter.construction': 'Construction',
      'filter.finishing': 'Finishing',
      'filter.garments': 'Garments',

      'process.kicker': 'How it works',
      'process.title': 'Four steps. No surprises.',
      'process.lead': 'From first message to first day on site, you always know what happens next and what has been agreed in writing.',
      'process.s1': 'Send your details',
      'process.s1d': 'Register as a worker or send an employer request on WhatsApp.',
      'process.s2': 'Confirm the role',
      'process.s2d': 'We discuss skills, site, salary, hours and accommodation in writing.',
      'process.s3': 'Prepare documents',
      'process.s3d': 'Use our checklists and calculator to understand costs and timing.',
      'process.s4': 'Start with confidence',
      'process.s4d': 'Travel and start work only after the agreed terms are clear.',
      'process.more': 'See the full process',

      'visa.kicker': 'Visa support',
      'visa.title': 'Know the numbers before you decide.',
      'visa.lead': 'Our calculator turns a confusing date into a clear estimate. Try an example, copy the summary and continue to WhatsApp with one tap.',
      'visa.chip1': 'Overstay fine',
      'visa.chip2': 'Exit-visa fee',
      'visa.chip3': 'Visa conversion',
      'visa.chip4': 'Payroll estimate',
      'visa.btn': 'Open the calculator',
      'visa.guide': 'Read the visa guide',

      'faq.kicker': 'Good to know',
      'faq.title': 'Straight answers, before you commit.',
      'faq.q1': 'Do workers pay a placement fee?',
      'faq.a1': 'No. Our recruitment and placement service is employer-funded. Government charges, travel and optional third-party services are separate and must be explained before you commit.',
      'faq.q2': 'Can I check visa costs first?',
      'faq.a2': 'Yes. The calculator gives an estimate for overstay, exit visa, visa conversion and payroll. It is guidance only — confirm the final official amount with the relevant authorities.',
      'faq.q3': 'How fast will I get a reply?',
      'faq.a3': 'We reply on WhatsApp as soon as we can during working hours. Send complete details once so we do not have to ask twice.',
      'faq.q4': 'How do employers request workers?',
      'faq.a4': 'Use the employer form on this page or visit the For Employers section. Tell us the headcount, skills, worksite and timeline, and we will follow up with a written proposal.',

      'apply.kicker': 'Candidate application',
      'apply.title': 'Tell us what work you can do',
      'apply.lead': 'Complete the short form. It prepares a message for our WhatsApp team; it does not submit your details to a public database.',
      'employer.kicker': 'For employers',

      'contact.kicker': 'Contact KYRGYZ WORK',
      'contact.title': 'Ready when you are.',
      'contact.lead': 'Ask a question, register as a worker or request a recruitment proposal. We answer in English, Urdu and Russian.',
      'contact.wa': 'WhatsApp',
      'contact.email': 'Email',
      'contact.office': 'Office',
      'contact.btn': 'Open contact page',
      'contact.register': 'Register as a worker',

      'detail.kicker': 'Candidate information · KYRGYZ WORK',
      'detail.meta.type': 'Project-based',
      'detail.meta.fee': 'No worker placement fee',
      'detail.overview': 'Role overview',
      'detail.check': 'Checklist',
      'detail.prep': 'Before you travel',
      'detail.prep.title': 'Documents and next steps',
      'detail.prep.text': 'Prepare a clear CV, passport copies only when requested, photos of relevant work and contact details. We will tell you exactly which documents are needed for the specific role.',
      'detail.calc': 'Check visa costs',

      'role.welding.title': 'Welders & Steel Fabricators',
      'role.welding.lead': 'For experienced welders, metal fabricators and steel-assembly workers interested in projects or workshop roles in Kyrgyzstan. Tell us which welding processes, materials and fabrication tasks you have actually performed.',
      'role.welding.apply': 'Apply for welders and steel fabricators',
      'role.welding.prep': 'Describe your welding processes, materials, thickness ranges, certifications (if any), years of experience and examples of completed work. Do not claim a certification you do not hold.',
      'role.tailoring.title': 'Tailors & Garment Workers',
      'role.tailoring.lead': 'For tailors, master tailors, garment workers and sewing specialists interested in workshop or factory opportunities in Kyrgyzstan. Tell us whether you work in custom tailoring, alterations, cutting or production sewing.',
      'role.tailoring.apply': 'Apply for tailoring and garment work',
      'role.tailoring.prep': 'Tell us which garments you make, whether you can cut patterns independently, the machines you use and whether you prefer custom tailoring or factory production.',
      'role.masonry.title': 'Masons & Block Layers',
      'role.masonry.lead': 'For experienced masons, bricklayers, block layers and construction finishers interested in work in Kyrgyzstan. Share the types of walls, materials and finishing tasks you have completed.',
      'role.masonry.apply': 'Apply for masonry and block-laying work',
      'role.masonry.prep': 'Describe the materials and block sizes you have worked with, the types of projects completed, your years of experience and whether you can work independently or lead a small team.',
      'fees.title': 'Visa and cost clarity',
      'fees.text': 'KYRGYZ WORK does not charge candidates a recruitment or placement fee. Government visa, permit and state charges, travel and optional third-party costs are separate. Confirm who is responsible for each cost in writing before paying or travelling; do not assume an employer will sponsor these expenses.',
      'role.construction.title': 'Construction workers',
      'role.construction.lead': 'Explore construction and site-support opportunities in Kyrgyzstan. Tell us your skills and experience so we can check whether a suitable employer has an active requirement.',
      'role.construction.apply': 'Apply for construction workers',
      'role.painters.title': 'Painting jobs',
      'role.painters.lead': 'For painters with interior or exterior experience, including surface preparation, priming and finishing. We confirm the project scope and payment terms before any commitment.',
      'role.painters.apply': 'Apply for painting jobs',
      'role.sewing.title': 'Sewing operators',
      'role.sewing.lead': 'For sewing-machine operators and garment workers interested in factory or textile-workshop roles. Machine experience, garment types and production skills should be described clearly.',
      'role.sewing.apply': 'Apply for sewing operators',

      'related.kicker': 'Keep exploring',
      'related.title': 'Other pathways',
      'related.construction': 'Construction',
      'related.finishing': 'Finishing',
      'related.garments': 'Garments',
      'related.all': 'All roles',
      'related.jobs': 'Find jobs',

      'footer.tagline': 'Independent, employer-funded recruitment and workforce support. We connect people and opportunities with clear, written terms.',
      'footer.worker': 'For workers',
      'footer.employer': 'For employers',
      'footer.company': 'Company',
      'footer.disclaimer': 'Independent recruitment service. Not a government agency.',
      'footer.verify': 'Verify all terms before commitment.'
    },

    ur: {
      skip: 'مواد پر جائیں',
      'top.location': 'بشکیک · کرغزستان',
      'top.promise': 'سفر سے پہلے واضح شرائط',
      'nav.register': 'اب رجسٹر ہوں',

      'hero.kicker': 'بھرتی · افرادی قوت کے حل · کرغزستان',
      'hero.line1': 'آپ کے کام کے لیے افرادی قوت۔',
      'hero.line2': 'لوگوں کے لیے روزگار کے مواقع۔',
      'hero.lead': 'ہم کرغزستان کے آجروں کو پاکستان اور جنوبی ایشیا کے کارکنوں سے ملاتے ہیں اور ہر امیدوار کو درخواست سے پہلے حقیقی شرائط سمجھنے میں مدد دیتے ہیں۔',
      'hero.btn.worker': 'کارکن کے طور پر رجسٹر ہوں',
      'hero.btn.jobs': 'ملازمتے دیکھیں',
      'hero.btn.employers': 'کارکن حاصل کریں',
      'hero.proof1': 'بھرتی کے اخراجات آجر ادا کرتا ہے',
      'hero.proof2': 'فیصلے سے پہلے تحریری شرائط',
      'hero.proof3': 'انگریزی · اردو · روسی معاونت',
      'hero.calc': 'ویزا کا تخمینہ چاہیے؟ کیلکولیٹر کھولیں',

      'visual.verified': 'تصدیق شدہ راستہ',
      'visual.title': 'موقع کا خاکہ',
      'visual.row1': 'عہدہ اور تحریری شرائط',
      'visual.row2': 'دستاویزات کی جانچ',
      'visual.row3': 'ویزا رہنمائی',
      'visual.row4': 'وضاحت کے ساتھ کام شروع کریں',
      'visual.foot': 'واضح اقدامات · کوئی چھپی پلیسمنٹ فیس نہیں',
      'visual.float1': 'آجر کی مالی مدد',
      'visual.float2': 'زبانیں',
      'visual.seal': 'بشکیک',

      'ticker.langs': 'تین زبانیں، ایک ٹیم',
      'ticker.base': 'بشکیک میں قائم',
      'ticker.fee': 'کارکن پلیسمنٹ فیس',
      'ticker.terms': 'تحریری شرائط',

      'pathways.kicker': 'دو راستے · ایک واضح طریقہ کار',
      'pathways.title': 'کام کے دونوں اطراف کے لوگوں کے لیے۔',
      'pathways.lead': 'خواہ آپ کام تلاش کر رہے ہوں یا ٹیم حاصل کرنا چاہتے ہوں، آپ کو وہی ملتا ہے: سیدھے جوابات، تحریری شرائط اور بات کرنے کے لیے حقیقی شخص۔',
      'worker.title': 'کارکنوں کے لیے',
      'worker.text': 'ہمیں بتائیں کہ آپ کیا کر سکتے ہیں اور کہاں کام چاہتے ہیں۔ ہم موجودہ ضروریات دیکھ کر اگلے اقدامات آپ کی زبان میں سمجھائیں گے۔',
      'worker.li1': 'امیدواروں سے KYRGYZ WORK کی پلیسمنٹ فیس نہیں',
      'worker.li2': 'عہدہ، تنخواہ اور رہائش تحریری طور پر طے',
      'worker.li3': 'دستاویزات اور ویزا کی عملی رہنمائی',
      'worker.btn': 'رجسٹریشن واٹس ایپ پر بھیجیں',
      'employer.title': 'آجرین کے لیے',
      'employer.text': 'کارکنوں کی تعداد، مہارت، کام کی جگہ اور مدت بتائیں۔ ہم عملی بھرتی منصوبہ اور واضح مالی شرائط کے ساتھ رابطہ کریں گے۔',
      'employer.li1': 'عہدے کے مطابق امیدواروں کی فہرست',
      'employer.li2': 'دستاویزات اور ویزا کوآرڈینیشن',
      'employer.li3': 'کام شروع ہونے سے پہلے تحریری تجویز',
      'employer.btn': 'درخواست واٹس ایپ پر بھیجیں',

      'form.name': 'مکمل نام',
      'form.phone': 'واٹس ایپ نمبر',
      'form.role': 'مطلوبہ عہدہ',
      'form.country': 'موجودہ ملک',
      'form.company': 'کمپنی کا نام',
      'form.count': 'درکار کارکنوں کی تعداد',
      'form.roles': 'عہدہ / مہارت',
      'form.note': 'آپ کی تفصیلات براہِ راست ہماری ٹیم کو واٹس ایپ پر جاتی ہیں۔ تحریری شرائط طے ہونے سے پہلے کسی کو پیسے نہ بھیجیں۔',

      'jobs.breadcrumb': 'نوکری تلاش کریں',
      'jobs.kicker': 'موجودہ راستے',
      'jobs.title': 'آپ کس قسم کا کام تلاش کر رہے ہیں؟',
      'jobs.lead': 'یہ بھرتی کی اقسام ہیں، ہر عہدے کی فوری دستیابی کی ضمانت نہیں۔ آسامی، تنخواہ اور شرائط ہمیشہ انفرادی طور پر تصدیق کریں۔',
      'jobs.cat1': 'تعمیرات',
      'jobs.title1': 'تعمیراتی کارکن',
      'jobs.desc1': 'کرغزستان کے جاری منصوبوں میں سائٹ کا کام، کنکریٹ، سامان اور فنشنگ معاونت۔',
      'jobs.cat2': 'فنشنگ',
      'jobs.title2': 'پینٹرز',
      'jobs.desc2': 'اندرونی اور بیرونی پینٹنگ، سطح کی تیاری اور واضح منصوبے کا دائرہ۔',
      'jobs.cat3': 'کپڑے',
      'jobs.title3': 'سلائی آپریٹرز',
      'jobs.desc3': 'صنعتی سلائی اور کپڑوں کی تیاری واضح ہدف اور معیار جانچ کے ساتھ۔',
      'jobs.welders.tag': 'ہنر مند کام',
      'jobs.welders.title': 'ویلڈر اور اسٹیل فیبریکیٹر',
      'jobs.welders.desc': 'ورکشاپ اور منصوبوں کے لیے ویلڈنگ، دھاتی فیبریکیشن اور اسٹیل اسمبلی کا تجربہ۔',
      'jobs.tailors.tag': 'گارمنٹس',
      'jobs.tailors.title': 'درزی اور گارمنٹس کارکن',
      'jobs.tailors.desc': 'کسٹم ٹیلرنگ، پیٹرن کٹنگ، آلٹریشن اور گارمنٹ پروڈکشن کی مہارت۔',
      'jobs.masons.tag': 'تعمیرات',
      'jobs.masons.title': 'مستری اور بلاک لگانے والے',
      'jobs.masons.desc': 'اینٹوں کی چنائی، بلاک ورک، مسالہ فنشنگ اور تعمیراتی کام کا تجربہ۔',
      'jobs.location': 'بشکیک · کرغزستان',
      'jobs.type': 'پروجیکٹ کے مطابق',
      'jobs.view': 'عہدہ دیکھیں',
      'jobs.viewall': 'تمام ملازمتوں کی اقسام دیکھیں',

      'jobhero.kicker': 'کیریئر · کرغزستان · جنوبی ایشیا',
      'jobhero.line1': 'کام تلاش کریں،',
      'jobhero.line2': 'حقائق کے ساتھ۔',
      'jobhero.lead': 'بھرتی کی اقسام دیکھیں، جن باتوں کی تصدیق ضروری ہے انہیں سمجھیں اور ایک واضح تعارف واٹس ایپ پر ہماری ٹیم کو بھیجیں۔',
      'jobhero.apply': 'واٹس ایپ پر درخواست دیں',
      'jobhero.process': 'طریقۂ کار',
      'jobhero.stat1': 'بھرتی کی اقسام',
      'jobhero.stat2': 'معاونت زبانیں',
      'jobhero.stat3': 'کارکن پلیسمنٹ فیس',

      'filter.all': 'تمام عہدے',
      'filter.construction': 'تعمیرات',
      'filter.finishing': 'فنشنگ',
      'filter.garments': 'کپڑے',

      'process.kicker': 'طریقۂ کار',
      'process.title': 'چار اقدامات۔ کوئی تعجب نہیں۔',
      'process.lead': 'پہلے پیغام سے سائٹ کے پہلے دن تک، آپ کو ہمیشہ معلوم رہتا ہے کہ آگے کیا ہوگا اور کیا تحریری طور پر طے ہوا۔',
      'process.s1': 'اپنی تفصیلات بھیجیں',
      'process.s1d': 'کارکن کے طور پر رجسٹر ہوں یا واٹس ایپ پر آجرین کی درخواست بھیجیں۔',
      'process.s2': 'عہدہ تصدیق کریں',
      'process.s2d': 'ہم مہارت، جگہ، تنخواہ، اوقات اور رہائش تحریری طور پر طے کرتے ہیں۔',
      'process.s3': 'دستاویزات تیار کریں',
      'process.s3d': 'ہماری فہرستوں اور کیلکولیٹر سے اخراجات اور مدت سمجھیں۔',
      'process.s4': 'اعتماد کے ساتھ آغاز',
      'process.s4d': 'صرف طے شدہ شرائط واضح ہونے کے بعد سفر کریں اور کام شروع کریں۔',
      'process.more': 'مکمل طریقہ کار دیکھیں',

      'visa.kicker': 'ویزا معاونت',
      'visa.title': 'فیصلے سے پہلے اعداد جان لیں۔',
      'visa.lead': 'ہمارا کیلکولیٹر الجھی تاریخ کو واضح تخمینہ بناتا ہے۔ مثال آزمائیں، خلاصہ کاپی کریں اور ایک ٹیپ پر واٹس ایپ پر جاری رکھیں۔',
      'visa.chip1': 'زائد قیام جرمانہ',
      'visa.chip2': 'ایگزٹ ویزا فیس',
      'visa.chip3': 'ویزا تبدیلی',
      'visa.chip4': 'تنخواہ تخمینہ',
      'visa.btn': 'کیلکولیٹر کھولیں',
      'visa.guide': 'ویزا گائیڈ پڑھیں',

      'faq.kicker': 'جاننا ضروری',
      'faq.title': 'سیدھے جوابات، فیصلے سے پہلے۔',
      'faq.q1': 'کیا کارکن پلیسمنٹ فیس دیتے ہیں؟',
      'faq.a1': 'نہیں۔ ہماری بھرتی اور پلیسمنٹ سروس کی ادائیگی آجر کرتا ہے۔ سرکاری فیس، سفر اور اختیاری خدمات الگ ہیں اور پہلے واضح کی جانی چاہییں۔',
      'faq.q2': 'کیا میں پہلے ویزا اخراجات دیکھ سکتا ہوں؟',
      'faq.a2': 'جی ہاں۔ کیلکولیٹر زائد قیام، ایگزٹ ویزا، تبدیلی اور تنخواہ کا تخمینہ دیتا ہے۔ یہ صرف رہنمائی ہے؛ حتمی رقم متعلقہ حکام سے تصدیق کریں۔',
      'faq.q3': 'جواب کتنی جلدی ملے گا؟',
      'faq.a3': 'ہم کام کے اوقات میں جلد از جلد واٹس ایپ پر جواب دیتے ہیں۔ مکمل تفصیلات ایک بار بھیجیں تاکہ دوبارہ پوچھنے کی ضرورت نہ پڑے۔',
      'faq.q4': 'آجرین کارکنوں کی درخواست کیسے بھیجیں؟',
      'faq.a4': 'اس صفحے کا آجرین فارم استعمال کریں یا For Employers سیکشن کھولیں۔ تعداد، مہارت، جگہ اور مدت بتائیں، ہم تحریری تجویز کے ساتھ رابطہ کریں گے۔',

      'apply.kicker': 'امیدوار کی درخواست',
      'apply.title': 'ہمیں بتائیں کہ آپ کون سا کام کر سکتے ہیں',
      'apply.lead': 'مختصر فارم پُر کریں۔ یہ ہماری واٹس ایپ ٹیم کے لیے پیغام تیار کرتا ہے؛ آپ کی معلومات کسی عوامی ڈیٹابیس میں جمع نہیں ہوتیں۔',
      'employer.kicker': 'آجرین کے لیے',

      'contact.kicker': 'KYRGYZ WORK سے رابطہ',
      'contact.title': 'ہم تیار ہیں، جب آپ تیار ہوں۔',
      'contact.lead': 'سوال پوچھیں، کارکن کے طور پر رجسٹر ہوں یا بھرتی تجویز طلب کریں۔ ہم انگریزی، اردو اور روسی میں جواب دیتے ہیں۔',
      'contact.wa': 'واٹس ایپ',
      'contact.email': 'ای میل',
      'contact.office': 'دفتر',
      'contact.btn': 'رابطہ صفحہ کھولیں',
      'contact.register': 'کارکن کے طور پر رجسٹر ہوں',

      'detail.kicker': 'امیدوار کی معلومات · KYRGYZ WORK',
      'detail.meta.type': 'پروجیکٹ کے مطابق',
      'detail.meta.fee': 'کارکن سے پلیسمنٹ فیس نہیں',
      'detail.overview': 'عہدہ کا جائزہ',
      'detail.check': 'فہرست',
      'detail.prep': 'سفر سے پہلے',
      'detail.prep.title': 'دستاویزات اور اگلے اقدامات',
      'detail.prep.text': 'واضح CV تیار کریں، پاسپورٹ کی کاپیاں صرف درخواست پر، متعلقہ کام کی تصاویر اور رابطہ تفصیلات۔ ہم آپ کو بتائیں گے کہ مخصوص عہدے کے لیے کون سی دستاویزات درکار ہیں۔',
      'detail.calc': 'ویزا اخراجات دیکھیں',

      'role.welding.title': 'ویلڈر اور اسٹیل فیبریکیٹر',
      'role.welding.lead': 'کرغزستان میں کام کے خواہش مند تجربہ کار ویلڈرز، میٹل فیبریکیٹرز اور اسٹیل اسمبلی کارکنوں کے لیے۔ بتائیں کہ آپ نے کون سے ویلڈنگ طریقے، دھاتیں اور فیبریکیشن کے کام کیے ہیں۔',
      'role.welding.apply': 'ویلڈرز اور اسٹیل فیبریکیٹرز کے لیے درخواست',
      'role.welding.prep': 'اپنے ویلڈنگ طریقوں، دھاتوں، تجربے، سرٹیفکیٹس (اگر موجود ہوں) اور مکمل کیے گئے کام کی مثالیں بتائیں۔ ایسا سرٹیفکیٹ ظاہر نہ کریں جو آپ کے پاس نہیں ہے۔',
      'role.tailoring.title': 'درزی اور گارمنٹس کارکن',
      'role.tailoring.lead': 'درزیوں، ماسٹر ٹیلرز، گارمنٹس کارکنوں اور سلائی کے ماہرین کے لیے۔ بتائیں کہ آپ کسٹم ٹیلرنگ، آلٹریشن، کٹنگ یا فیکٹری سلائی کرتے ہیں۔',
      'role.tailoring.apply': 'درزی اور گارمنٹس کے کام کے لیے درخواست',
      'role.tailoring.prep': 'بتائیں کہ آپ کون سے کپڑے تیار کرتے ہیں، پیٹرن خود کاٹ سکتے ہیں یا نہیں، کون سی مشینیں استعمال کرتے ہیں اور کسٹم ٹیلرنگ یا فیکٹری پروڈکشن میں دلچسپی رکھتے ہیں۔',
      'role.masonry.title': 'مستری اور بلاک لگانے والے',
      'role.masonry.lead': 'کرغزستان میں کام کے خواہش مند تجربہ کار مستریوں، اینٹ اور بلاک لگانے والوں کے لیے۔ دیواروں، مواد اور فنشنگ کے کام کی تفصیل بتائیں۔',
      'role.masonry.apply': 'مستری اور بلاک لیئر کے کام کے لیے درخواست',
      'role.masonry.prep': 'بتائیں کہ آپ نے کون سے بلاکس اور مواد استعمال کیے، کس قسم کے منصوبوں پر کام کیا، آپ کا تجربہ کتنا ہے اور کیا آپ اکیلے یا ٹیم کی قیادت میں کام کر سکتے ہیں۔',
      'fees.title': 'ویزا اور اخراجات کی وضاحت',
      'fees.text': 'KYRGYZ WORK امیدواروں سے بھرتی یا پلیسمنٹ فیس نہیں لیتا۔ سرکاری ویزا، پرمٹ اور ریاستی فیس، سفر اور اختیاری تیسرے فریق کے اخراجات الگ ہیں۔ ادائیگی یا سفر سے پہلے تحریری طور پر تصدیق کریں کہ ہر خرچ کون ادا کرے گا؛ یہ فرض نہ کریں کہ آجر یہ اخراجات برداشت کرے گا۔',
      'role.construction.title': 'تعمیراتی کارکن',
      'role.construction.lead': 'کرغزستان میں تعمیراتی اور سائٹ معاونت کے مواقع دیکھیں۔ اپنی مہارت اور تجربہ بتائیں تاکہ ہم چیک کر سکیں کہ آجر کے پاس موجودہ ضرورت ہے یا نہیں۔',
      'role.construction.apply': 'تعمیراتی کارکنوں کے لیے درخواست',
      'role.painters.title': 'پینٹنگ ملازمتیں',
      'role.painters.lead': 'اندرونی یا بیرونی تجربہ رکھنے والے پینٹرز کے لیے، بشمول سطح کی تیاری اور فنشنگ۔ ہم کام کے دائرے اور ادائیگی کی شرائط پہلے طے کرتے ہیں۔',
      'role.painters.apply': 'پینٹنگ ملازمتوں کے لیے درخواست',
      'role.sewing.title': 'سلائی آپریٹرز',
      'role.sewing.lead': 'سلائی مشین آپریٹرز اور کپڑے کے کارکنوں کے لیے فیکٹری یا ورکشاپ عہدے۔ مشین کا تجربہ، کپڑے کی قسم اور مہارت واضح طور پر بتائیں۔',
      'role.sewing.apply': 'سلائی آپریٹرز کے لیے درخواست',

      'related.kicker': 'مزید دیکھیں',
      'related.title': 'دوسرے راستے',
      'related.construction': 'تعمیرات',
      'related.finishing': 'فنشنگ',
      'related.garments': 'کپڑے',
      'related.all': 'تمام عہدے',
      'related.jobs': 'نوکری تلاش کریں',

      'footer.tagline': 'آزاد، آجر کی مالی مدد سے چلنے والی بھرتی اور افرادی قوت کی معاونت۔ ہم واضح تحریری شرائط کے ساتھ لوگوں اور مواقع کو ملاتے ہیں۔',
      'footer.worker': 'کارکنوں کے لیے',
      'footer.employer': 'آجرین کے لیے',
      'footer.company': 'کمپنی',
      'footer.disclaimer': 'آزاد بھرتی سروس۔ کوئی سرکاری ادارہ نہیں۔',
      'footer.verify': 'فیصلے سے پہلے تمام شرائط تصدیق کریں۔'
    },

    ru: {
      skip: 'Перейти к содержимому',
      'top.location': 'Бишкек · Кыргызстан',
      'top.promise': 'Понятные условия до поездки',
      'nav.register': 'Зарегистрироваться',

      'hero.kicker': 'Подбор персонала · Кыргызстан',
      'hero.line1': 'Люди для вашего бизнеса.',
      'hero.line2': 'Возможности для людей.',
      'hero.lead': 'Мы соединяем работодателей Кыргызстана с работниками из Пакистана и Южной Азии и помогаем соискателям заранее понять реальные условия.',
      'hero.btn.worker': 'Зарегистрироваться как работник',
      'hero.btn.jobs': 'Смотреть вакансии',
      'hero.btn.employers': 'Нанять работников',
      'hero.proof1': 'Подбор оплачивает работодатель',
      'hero.proof2': 'Условия письменно до решения',
      'hero.proof3': 'Поддержка на английском, урду и русском',
      'hero.calc': 'Нужен расчёт визы? Откройте калькулятор',

      'visual.verified': 'Проверенный путь',
      'visual.title': 'Кратко о возможностях',
      'visual.row1': 'Должность и письменные условия',
      'visual.row2': 'Проверка документов',
      'visual.row3': 'Помощь с визой',
      'visual.row4': 'Начало работы с пониманием',
      'visual.foot': 'Понятные шаги · без скрытого сбора',
      'visual.float1': 'Оплачивается работодателем',
      'visual.float2': 'Языки команды',
      'visual.seal': 'Бишкек',

      'ticker.langs': 'Три языка, одна команда',
      'ticker.base': 'Работаем из Бишкека',
      'ticker.fee': 'Плата работника за подбор',
      'ticker.terms': 'Условия письменно',

      'pathways.kicker': 'Два пути · Один понятный процесс',
      'pathways.title': 'Для обеих сторон процесса.',
      'pathways.lead': 'Ищете ли вы работу или нанимаете команду — вы получаете одно и то же: честные ответы, письменные условия и реального человека на связи.',
      'worker.title': 'Для соискателей',
      'worker.text': 'Расскажите, что вы умеете и где хотите работать. Мы проверим актуальные требования и объясним следующие шаги на вашем языке.',
      'worker.li1': 'Кандидаты не платят KYRGYZ WORK за подбор',
      'worker.li2': 'Должность, зарплата и проживание письменно',
      'worker.li3': 'Практическая помощь с документами и визой',
      'worker.btn': 'Отправить регистрацию в WhatsApp',
      'employer.title': 'Работодателям',
      'employer.text': 'Укажите количество работников, навыки, место работ и сроки. Мы вернёмся с практическим планом подбора и понятными условиями.',
      'employer.li1': 'Подбор кандидатов под конкретную роль',
      'employer.li2': 'Координация документов и виз',
      'employer.li3': 'Письменное предложение до начала работ',
      'employer.btn': 'Отправить запрос в WhatsApp',

      'form.name': 'Полное имя',
      'form.phone': 'Номер WhatsApp',
      'form.role': 'Искомая должность',
      'form.country': 'Страна нахождения',
      'form.company': 'Название компании',
      'form.count': 'Нужно работников',
      'form.roles': 'Должность / навыки',
      'form.note': 'Ваши данные сразу уходят команде в WhatsApp. Не переводите деньги до письменного согласования условий.',

      'jobs.breadcrumb': 'Найти работу',
      'jobs.kicker': 'Актуальные направления',
      'jobs.title': 'Какую работу вы ищете?',
      'jobs.lead': 'Это направления подбора, а не гарантия открытой вакансии. Наличие мест, зарплату и условия всегда уточняйте отдельно.',
      'jobs.cat1': 'Строительство',
      'jobs.title1': 'Строительные рабочие',
      'jobs.desc1': 'Работы на площадке, помощь с бетоном, материалами и отделкой на проектах Кыргызстана.',
      'jobs.cat2': 'Отделка',
      'jobs.title2': 'Маляры',
      'jobs.desc2': 'Внутренняя и наружная покраска, подготовка поверхности и понятный объём работ.',
      'jobs.cat3': 'Швейное производство',
      'jobs.title3': 'Швеи-мотористки',
      'jobs.desc3': 'Промышленное шитьё и сборка одежды с понятными нормами и проверкой качества.',
      'jobs.welders.tag': 'Квалифицированные работы',
      'jobs.welders.title': 'Сварщики и специалисты по металлоконструкциям',
      'jobs.welders.desc': 'Сварка, металлообработка и сборка стальных конструкций для мастерских и проектов.',
      'jobs.tailors.tag': 'Швейное производство',
      'jobs.tailors.title': 'Портные и работники швейного производства',
      'jobs.tailors.desc': 'Индивидуальный пошив, раскрой, ремонт одежды и навыки швейного производства.',
      'jobs.masons.tag': 'Строительство',
      'jobs.masons.title': 'Каменщики и укладчики блоков',
      'jobs.masons.desc': 'Кирпичная кладка, блоки, отделка раствором и строительные каменные работы.',
      'jobs.location': 'Бишкек · Кыргызстан',
      'jobs.type': 'По проекту',
      'jobs.view': 'Смотреть вакансию',
      'jobs.viewall': 'Все категории вакансий',

      'jobhero.kicker': 'Карьера · Кыргызстан · Южная Азия',
      'jobhero.line1': 'Найдите работу',
      'jobhero.line2': 'с фактами на руках.',
      'jobhero.lead': 'Изучите направления подбора, поймите, что нужно подтвердить, и отправьте короткое представление команде в WhatsApp.',
      'jobhero.apply': 'Подать заявку в WhatsApp',
      'jobhero.process': 'Как работает процесс',
      'jobhero.stat1': 'Категории подбора',
      'jobhero.stat2': 'Поддерживаемые языки',
      'jobhero.stat3': 'Плата работника за подбор',

      'filter.all': 'Все роли',
      'filter.construction': 'Строительство',
      'filter.finishing': 'Отделка',
      'filter.garments': 'Швейное производство',

      'process.kicker': 'Как это работает',
      'process.title': 'Четыре шага. Без сюрпризов.',
      'process.lead': 'От первого сообщения до первого дня на объекте вы всегда знаете, что будет дальше и что зафиксировано письменно.',
      'process.s1': 'Отправьте данные',
      'process.s1d': 'Зарегистрируйтесь как работник или отправьте запрос работодателя в WhatsApp.',
      'process.s2': 'Подтвердите должность',
      'process.s2d': 'Обсуждаем навыки, место, зарплату, график и проживание письменно.',
      'process.s3': 'Подготовьте документы',
      'process.s3d': 'Используйте чек-листы и калькулятор, чтобы понять сроки и расходы.',
      'process.s4': 'Начинайте уверенно',
      'process.s4d': 'Выезжайте и начинайте работу только после ясности по условиям.',
      'process.more': 'Весь процесс',

      'visa.kicker': 'Помощь с визой',
      'visa.title': 'Узнайте суммы до принятия решения.',
      'visa.lead': 'Наш калькулятор превращает сложную дату в понятный расчёт. Попробуйте пример, скопируйте итог и продолжите в WhatsApp.',
      'visa.chip1': 'Штраф за просрочку',
      'visa.chip2': 'Сбор за выездную визу',
      'visa.chip3': 'Переоформление визы',
      'visa.chip4': 'Расчёт зарплаты',
      'visa.btn': 'Открыть калькулятор',
      'visa.guide': 'Читать гайд по визе',

      'faq.kicker': 'Полезно знать',
      'faq.title': 'Честные ответы до решения.',
      'faq.q1': 'Платят ли работники за трудоустройство?',
      'faq.a1': 'Нет. Подбор и трудоустройство оплачивает работодатель. Государственные сборы, поездка и дополнительные услуги оплачиваются отдельно.',
      'faq.q2': 'Можно ли сначала проверить расходы на визу?',
      'faq.a2': 'Да. Калькулятор даёт ориентир по просрочке, выездной визе, переоформлению и зарплате. Окончательную сумму уточняйте в уполномоченных органах.',
      'faq.q3': 'Как быстро будет ответ?',
      'faq.a3': 'Мы отвечаем в WhatsApp в рабочее время так быстро, как можем. Отправьте полные данные сразу, чтобы не уточнять повторно.',
      'faq.q4': 'Как работодателю запросить работников?',
      'faq.a4': 'Используйте форму работодателя на этой странице или раздел «Работодателям». Укажите количество, навыки, место и сроки — мы вернёмся с письменным предложением.',

      'apply.kicker': 'Заявка соискателя',
      'apply.title': 'Расскажите, какую работу вы можете выполнять',
      'apply.lead': 'Заполните короткую форму. Она подготовит сообщение для команды WhatsApp; ваши данные не попадут в публичную базу.',
      'employer.kicker': 'Работодателям',

      'contact.kicker': 'Связаться с KYRGYZ WORK',
      'contact.title': 'Мы на связи, когда вы готовы.',
      'contact.lead': 'Задайте вопрос, зарегистрируйтесь как работник или запросите предложение по подбору. Мы отвечаем на английском, урду и русском.',
      'contact.wa': 'WhatsApp',
      'contact.email': 'Email',
      'contact.office': 'Офис',
      'contact.btn': 'Открыть страницу контактов',
      'contact.register': 'Зарегистрироваться как работник',

      'detail.kicker': 'Информация для соискателя · KYRGYZ WORK',
      'detail.meta.type': 'По проекту',
      'detail.meta.fee': 'Работник не платит за подбор',
      'detail.overview': 'Обзор должности',
      'detail.check': 'Чек-лист',
      'detail.prep': 'Перед поездкой',
      'detail.prep.title': 'Документы и следующие шаги',
      'detail.prep.text': 'Подготовьте чёткое резюме, копии паспорта только по запросу, фото по профилю работы и контакты. Мы скажем, какие документы нужны именно для этой роли.',
      'detail.calc': 'Проверить расходы на визу',

      'role.welding.title': 'Сварщики и специалисты по металлоконструкциям',
      'role.welding.lead': 'Для опытных сварщиков, специалистов по металлообработке и сборке стальных конструкций, рассматривающих работу в Кыргызстане. Укажите процессы сварки, материалы и виды работ, с которыми вы действительно работали.',
      'role.welding.apply': 'Заявка для сварщиков и специалистов по металлоконструкциям',
      'role.welding.prep': 'Опишите используемые процессы сварки, материалы, опыт, сертификаты (если есть) и примеры выполненных работ. Не указывайте сертификаты, которых у вас нет.',
      'role.tailoring.title': 'Портные и работники швейного производства',
      'role.tailoring.lead': 'Для портных, мастеров-портных и работников швейного производства. Укажите опыт индивидуального пошива, ремонта одежды, раскроя или промышленного шитья.',
      'role.tailoring.apply': 'Заявка на работу портным или в швейном производстве',
      'role.tailoring.prep': 'Расскажите, какие изделия вы шьёте, умеете ли самостоятельно строить и кроить выкройки, какими машинами пользуетесь и какой формат работы предпочитаете.',
      'role.masonry.title': 'Каменщики и укладчики блоков',
      'role.masonry.lead': 'Для опытных каменщиков, кирпичников и укладчиков строительных блоков, рассматривающих работу в Кыргызстане. Опишите виды кладки, материалы и отделочные работы.',
      'role.masonry.apply': 'Заявка для каменщиков и укладчиков блоков',
      'role.masonry.prep': 'Укажите, с какими материалами и размерами блоков вы работали, какие объекты выполняли, ваш стаж и можете ли вы работать самостоятельно или руководить небольшой бригадой.',
      'fees.title': 'Визы и расходы: важная информация',
      'fees.text': 'KYRGYZ WORK не взимает с кандидатов плату за подбор или трудоустройство. Государственные визовые сборы, разрешения, поездка и дополнительные услуги оплачиваются отдельно. До оплаты или поездки письменно уточните, кто несёт каждый расход; не предполагайте, что работодатель оплатит эти расходы.',
      'role.construction.title': 'Строительные рабочие',
      'role.construction.lead': 'Смотрите возможности в строительстве и на объектах Кыргызстана. Расскажите о навыках и опыте, чтобы мы проверили актуальный запрос работодателя.',
      'role.construction.apply': 'Заявка: строительные рабочие',
      'role.painters.title': 'Малярные работы',
      'role.painters.lead': 'Для маляров с опытом внутренних и наружных работ, включая подготовку поверхности, грунтовку и отделку. Мы заранее подтверждаем объём и условия оплаты.',
      'role.painters.apply': 'Заявка: малярные работы',
      'role.sewing.title': 'Швеи-мотористки',
      'role.sewing.lead': 'Для операторов швейных машин и работников garment-производства, заинтересованных в фабричных и текстильных ролях. Чётко опишите опыт, тип изделий и навыки.',
      'role.sewing.apply': 'Заявка: швеи-мотористки',

      'related.kicker': 'Продолжите знакомство',
      'related.title': 'Другие направления',
      'related.construction': 'Строительство',
      'related.finishing': 'Отделка',
      'related.garments': 'Швейное производство',
      'related.all': 'Все роли',
      'related.jobs': 'Найти работу',

      'footer.tagline': 'Независимый подбор персонала и поддержка, оплачиваемые работодателем. Мы соединяем людей и возможности на понятных письменных условиях.',
      'footer.worker': 'Для соискателей',
      'footer.employer': 'Работодателям',
      'footer.company': 'Компания',
      'footer.disclaimer': 'Независимая служба подбора. Не государственный орган.',
      'footer.verify': 'Проверяйте все условия до согласия.'
    }
  };


  Object.assign(strings.en, {
    'hero.kicker':'International recruitment & employment','hero.line1':'Connecting Global Talent','hero.line2':'With Kyrgyzstan’s Employers.','hero.lead':'Recruitment, work permits and employment support for workers and companies in Kyrgyzstan.','hero.btn.jobs':'Find a Job','hero.btn.employers':'Hire Workers',
    'pathways.kicker':'One platform · Two clear pathways','pathways.title':'Workforce solutions for employers. Clear opportunities for workers.','pathways.lead':'We connect Kyrgyzstan-based employers with candidates from Pakistan and South Asia, with written terms and practical guidance at every step.',
    'worker.title':'Find work in Kyrgyzstan','worker.text':'Share your skills and experience. Review the role, salary, accommodation and visa responsibilities before making a decision.','worker.li1':'No KYRGYZ WORK placement fee','worker.li2':'Role and written terms explained','worker.li3':'Practical document and visa guidance',
    'employer.title':'Build your workforce','employer.text':'Tell us the headcount, skills, worksite and timeline. We coordinate candidate sourcing and provide a clear recruitment proposal.','employer.li1':'Role-specific candidate sourcing','employer.li2':'Recruitment and document coordination','employer.li3':'Written proposal and agreed terms',
    'visa.kicker':'Visa & work authorization','visa.title':'Understand the process before you travel.','visa.lead':'Explore practical information about Kyrgyzstan visa routes, work permits, government fees, registration and the documents you may need.','visa.btn':'Explore visa guidance →',
    'process.kicker':'A clear process','process.title':'From first enquiry to agreed next steps.','process.s1':'Tell us what you need','process.s1d':'Register your skills or share your workforce requirements.','process.s2':'Review the opportunity','process.s2d':'Discuss role, salary, location, working hours and accommodation.','process.s3':'Confirm documents','process.s3d':'Understand the relevant documents, government fees and process.','process.s4':'Proceed with clarity','process.s4d':'Move forward only when the terms and responsibilities are clear.',
    'faq.kicker':'Straight answers','faq.title':'Good to know before you apply.','faq.q1':'Do workers pay KYRGYZ WORK a placement fee?','faq.a1':"No. KYRGYZ WORK's recruitment and placement service is employer-funded. Government charges, travel and optional third-party services are separate and must be explained before you commit.",'faq.q2':'Does the employer pay every visa and government fee?','faq.a2':'Not necessarily. Who pays government visa and permit charges depends on the specific arrangement. The responsible party and amounts should be confirmed in writing before proceeding.','faq.q3':'Can I check visa costs first?','faq.a3':'Yes. Use our calculator for estimates and review the visa guidance pages. Confirm final amounts with the relevant Kyrgyz authorities.','faq.q4':'How can an employer request workers?','faq.a4':'Submit the employer enquiry with the headcount, skills, worksite and timeline. Our team can then discuss sourcing and a written proposal.',
    'contact.kicker':'KYRGYZ WORK · BISHKEK','contact.title':'Let’s discuss your next step.','contact.lead':'Looking for work or building a team in Kyrgyzstan? Contact us for clear information and practical next steps.','sectors.kicker':'Industries we support','sectors.title':'Recruitment across essential sectors.','sectors.lead':'Explore the roles we can help source. Availability and conditions are confirmed individually.','photo.kicker':'Our home base','photo.title':'Local presence in Bishkek. International workforce connections.','photo.text':'KYRGYZ WORK supports recruitment enquiries and workforce coordination in Kyrgyzstan.'
  });
  Object.assign(strings.ur, {
    'hero.kicker':'بین الاقوامی بھرتی اور روزگار','hero.line1':'عالمی ہنر کو جوڑتے ہیں','hero.line2':'کرغزستان کے آجروں کے ساتھ۔','hero.lead':'کرغزستان میں کارکنوں اور کمپنیوں کے لیے بھرتی، ورک پرمٹ اور روزگار میں معاونت۔','hero.btn.jobs':'نوکری تلاش کریں','hero.btn.employers':'کارکن حاصل کریں',
    'pathways.kicker':'ایک پلیٹ فارم · دو واضح راستے','pathways.title':'آجروں کے لیے افرادی قوت، کارکنوں کے لیے واضح مواقع۔','pathways.lead':'ہم کرغزستان کے آجروں کو پاکستان اور جنوبی ایشیا کے امیدواروں سے ملاتے ہیں، ہر مرحلے پر تحریری شرائط اور عملی رہنمائی کے ساتھ۔',
    'worker.title':'کرغزستان میں کام تلاش کریں','worker.text':'اپنی مہارت اور تجربہ بتائیں۔ فیصلہ کرنے سے پہلے عہدہ، تنخواہ، رہائش اور ویزا کی ذمہ داریاں دیکھیں۔','worker.li1':'KYRGYZ WORK کی کوئی پلیسمنٹ فیس نہیں','worker.li2':'عہدہ اور تحریری شرائط واضح','worker.li3':'دستاویزات اور ویزا کی عملی رہنمائی',
    'employer.title':'اپنی افرادی قوت بنائیں','employer.text':'کارکنوں کی تعداد، مہارت، کام کی جگہ اور مدت بتائیں۔ ہم امیدواروں کی تلاش اور واضح بھرتی تجویز فراہم کرتے ہیں۔','employer.li1':'عہدے کے مطابق امیدواروں کی تلاش','employer.li2':'بھرتی اور دستاویزات کی کوآرڈینیشن','employer.li3':'تحریری تجویز اور طے شدہ شرائط',
    'visa.kicker':'ویزا اور کام کی اجازت','visa.title':'سفر سے پہلے طریقہ کار سمجھیں۔','visa.lead':'کرغزستان کے ویزا راستوں، ورک پرمٹ، سرکاری فیس، رجسٹریشن اور ضروری دستاویزات کے بارے میں عملی معلومات دیکھیں۔','visa.btn':'ویزا رہنمائی دیکھیں ←',
    'process.kicker':'واضح طریقہ کار','process.title':'پہلی درخواست سے طے شدہ اگلے اقدامات تک۔','process.s1':'اپنی ضرورت بتائیں','process.s1d':'اپنی مہارت رجسٹر کریں یا افرادی قوت کی ضرورت بتائیں۔','process.s2':'موقع کا جائزہ لیں','process.s2d':'عہدہ، تنخواہ، مقام، اوقات اور رہائش پر بات کریں۔','process.s3':'دستاویزات کی تصدیق کریں','process.s3d':'متعلقہ دستاویزات، سرکاری فیس اور طریقہ کار سمجھیں۔','process.s4':'وضاحت کے ساتھ آگے بڑھیں','process.s4d':'صرف اس وقت آگے بڑھیں جب شرائط اور ذمہ داریاں واضح ہوں۔',
    'faq.kicker':'واضح جوابات','faq.title':'درخواست سے پہلے یہ باتیں جان لیں۔','faq.q1':'کیا کارکن KYRGYZ WORK کو پلیسمنٹ فیس دیتے ہیں؟','faq.a1':'نہیں۔ KYRGYZ WORK کی بھرتی اور پلیسمنٹ سروس کے اخراجات آجر ادا کرتا ہے۔ سرکاری فیس، سفر اور اختیاری تھرڈ پارٹی خدمات الگ ہیں اور پہلے واضح ہونی چاہئیں۔','faq.q2':'کیا آجر ہر ویزا اور سرکاری فیس ادا کرتا ہے؟','faq.a2':'ضروری نہیں۔ سرکاری ویزا اور پرمٹ فیس کون ادا کرے گا، یہ مخصوص معاہدے پر منحصر ہے۔ ادائیگی سے پہلے ذمہ دار فریق اور رقم تحریری طور پر طے کریں۔','faq.q3':'کیا میں پہلے ویزا اخراجات دیکھ سکتا ہوں؟','faq.a3':'جی ہاں۔ تخمینے کے لیے ہمارا کیلکولیٹر اور ویزا رہنمائی دیکھیں۔ حتمی رقم متعلقہ کرغز حکام سے تصدیق کریں۔','faq.q4':'آجر کارکنوں کی درخواست کیسے دے سکتا ہے؟','faq.a4':'کارکنوں کی تعداد، مہارت، کام کی جگہ اور مدت کے ساتھ آجر کی درخواست جمع کریں۔ ہماری ٹیم بھرتی اور تحریری تجویز پر بات کرے گی۔',
    'contact.kicker':'KYRGYZ WORK · بشکیک','contact.title':'اپنے اگلے قدم پر بات کریں۔','contact.lead':'کرغزستان میں کام تلاش کر رہے ہیں یا ٹیم بھرتی کرنا چاہتے ہیں؟ واضح معلومات اور اگلے اقدامات کے لیے رابطہ کریں۔','sectors.kicker':'ہمارے شعبے','sectors.title':'اہم شعبوں میں بھرتی۔','sectors.lead':'ان عہدوں کو دیکھیں جن کے لیے ہم امیدوار تلاش کرنے میں مدد کر سکتے ہیں۔ دستیابی اور شرائط کی الگ تصدیق ہوتی ہے۔','photo.kicker':'ہمارا مرکز','photo.title':'بشکیک میں مقامی موجودگی۔ بین الاقوامی افرادی قوت سے رابطہ۔','photo.text':'KYRGYZ WORK کرغزستان میں بھرتی کی درخواستوں اور افرادی قوت کی کوآرڈینیشن میں معاونت کرتا ہے۔'
  });
  Object.assign(strings.ru, {
    'hero.kicker':'Международный подбор персонала и трудоустройство','hero.line1':'Соединяем специалистов со всего мира','hero.line2':'с работодателями Кыргызстана.','hero.lead':'Подбор персонала, разрешения на работу и поддержка трудоустройства для работников и компаний в Кыргызстане.','hero.btn.jobs':'Найти работу','hero.btn.employers':'Нанять работников',
    'pathways.kicker':'Одна платформа · Два понятных пути','pathways.title':'Персонал для работодателей. Понятные возможности для работников.','pathways.lead':'Мы соединяем работодателей Кыргызстана с кандидатами из Пакистана и Южной Азии, предоставляя письменные условия и практическую поддержку.',
    'worker.title':'Найдите работу в Кыргызстане','worker.text':'Расскажите о своих навыках и опыте. До решения изучите должность, зарплату, проживание и визовые обязанности.','worker.li1':'Нет платы за трудоустройство KYRGYZ WORK','worker.li2':'Должность и условия фиксируются письменно','worker.li3':'Практическая помощь с документами и визой',
    'employer.title':'Сформируйте команду','employer.text':'Укажите количество работников, навыки, место и сроки. Мы организуем поиск кандидатов и подготовим понятное предложение.','employer.li1':'Поиск кандидатов под конкретные роли','employer.li2':'Координация подбора и документов','employer.li3':'Письменное предложение и согласованные условия',
    'visa.kicker':'Визы и разрешение на работу','visa.title':'Разберитесь в процессе до поездки.','visa.lead':'Практическая информация о визах Кыргызстана, разрешениях на работу, государственных сборах, регистрации и необходимых документах.','visa.btn':'Открыть визовые инструкции →',
    'process.kicker':'Понятный процесс','process.title':'От первого запроса до согласованных следующих шагов.','process.s1':'Расскажите о потребности','process.s1d':'Зарегистрируйте навыки или опишите потребность в персонале.','process.s2':'Изучите предложение','process.s2d':'Обсудите должность, зарплату, место, график и проживание.','process.s3':'Проверьте документы','process.s3d':'Уточните необходимые документы, государственные сборы и процедуру.','process.s4':'Двигайтесь с ясностью','process.s4d':'Продолжайте только после согласования условий и обязанностей.',
    'faq.kicker':'Честные ответы','faq.title':'Что важно знать до подачи заявки.','faq.q1':'Платят ли работники KYRGYZ WORK за трудоустройство?','faq.a1':'Нет. Услугу подбора и трудоустройства KYRGYZ WORK оплачивает работодатель. Государственные сборы, поездка и дополнительные услуги оплачиваются отдельно.','faq.q2':'Оплачивает ли работодатель все визовые и государственные сборы?','faq.a2':'Не обязательно. Ответственность за государственные визовые сборы и разрешения зависит от конкретной договорённости. Сторону и суммы нужно подтвердить письменно.','faq.q3':'Можно ли заранее проверить расходы на визу?','faq.a3':'Да. Используйте калькулятор для ориентиров и изучите визовые инструкции. Итоговые суммы уточняйте в компетентных органах Кыргызстана.','faq.q4':'Как работодателю запросить работников?','faq.a4':'Отправьте запрос с количеством работников, навыками, местом и сроками. Наша команда обсудит подбор и письменное предложение.',
    'contact.kicker':'KYRGYZ WORK · БИШКЕК','contact.title':'Обсудим ваш следующий шаг.','contact.lead':'Ищете работу или формируете команду в Кыргызстане? Свяжитесь с нами для понятной информации и следующих шагов.','sectors.kicker':'Отрасли, с которыми мы работаем','sectors.title':'Подбор персонала для ключевых отраслей.','sectors.lead':'Изучите направления, для которых мы можем искать кандидатов. Наличие вакансий и условия подтверждаются отдельно.','photo.kicker':'Наш город','photo.title':'Местная команда в Бишкеке. Международные связи с работниками.','photo.text':'KYRGYZ WORK помогает координировать запросы на подбор персонала в Кыргызстане.'
  });

  var lists = {
    welding: {
      en: ['Arc / stick welding and metal joining, where requested', 'MIG or TIG welding experience, if applicable', 'Steel fabrication, cutting, measuring and fit-up', 'Structural and workshop metal assembly', 'Reading basic fabrication drawings and quality checks'],
      ur: ['آرک / اسٹک ویلڈنگ اور دھات جوڑنے کا کام، ضرورت کے مطابق', 'MIG یا TIG ویلڈنگ کا تجربہ، اگر موجود ہو', 'اسٹیل فیبریکیشن، کٹنگ، پیمائش اور فٹنگ', 'ساختی اور ورکشاپ میٹل اسمبلی', 'بنیادی ڈرائنگ پڑھنا اور معیار کی جانچ'],
      ru: ['Дуговая сварка и соединение металла по запросу', 'Опыт MIG или TIG, если имеется', 'Изготовление металлоконструкций, резка, измерение и подгонка', 'Сборка конструкций и работа в мастерской', 'Чтение простых чертежей и контроль качества']
    },
    tailoring: {
      en: ["Men's and women's garment tailoring", 'Pattern cutting, measuring and garment fitting', 'Alterations, repairs and finishing', 'Industrial sewing and garment assembly', 'Workshop supervision or master-tailor experience'],
      ur: ['مردانہ اور زنانہ کپڑوں کی سلائی', 'پیٹرن کٹنگ، پیمائش اور فٹنگ', 'آلٹریشن، مرمت اور فنشنگ', 'صنعتی سلائی اور گارمنٹ اسمبلی', 'ورکشاپ نگرانی یا ماسٹر ٹیلر کا تجربہ'],
      ru: ['Пошив мужской и женской одежды', 'Раскрой, снятие мерок и примерка', 'Подгонка, ремонт и отделка', 'Промышленное шитьё и сборка одежды', 'Опыт мастера-портного или руководителя мастерской']
    },
    masonry: {
      en: ['Concrete-block and brick wall laying', 'Setting out, levelling and checking courses', 'Mortar mixing and joint finishing', 'Plastering and basic masonry repairs', 'Reading site instructions and working to measurements'],
      ur: ['کنکریٹ بلاک اور اینٹوں کی دیوار بنانا', 'لائن، لیول اور قطاروں کی پیمائش', 'مسالہ تیار کرنا اور جوڑوں کی فنشنگ', 'پلستر اور مستری کے بنیادی مرمتی کام', 'سائٹ ہدایات اور پیمائش کے مطابق کام'],
      ru: ['Кладка стен из бетонных блоков и кирпича', 'Разметка, выравнивание и проверка рядов', 'Приготовление раствора и отделка швов', 'Штукатурка и базовый ремонт кладки', 'Работа по инструкциям и размерам на объекте']
    },
    construction: {
      en: ['General construction labour and site helpers', 'Concrete work and formwork assistance', 'Loading, carrying and material handling', 'Basic site cleaning and support', 'Skilled trades where an employer requests them'],
      ur: ['عام تعمیراتی مزدوری اور سائٹ ہیلپر', 'کنکریٹ اور فارم ورک میں معاونت', 'سامان اٹھانا، منتقل کرنا اور میٹریل ہینڈلنگ', 'سائٹ کی صفائی اور معاون کام', 'ماہر کاریگر، اگر آجر کو ضرورت ہو'],
      ru: ['Общие строительные и подсобные работы', 'Помощь при бетонных и опалубочных работах', 'Погрузка, переноска и работа с материалами', 'Уборка и помощь на строительной площадке', 'Квалифицированные специальности по запросу работодателя']
    },
    painters: {
      en: ['Interior wall and ceiling painting', 'Exterior painting and protective coatings', 'Surface preparation, sanding and priming', 'Putty, patching and finishing', 'Team-based painting projects'],
      ur: ['دیواروں اور چھتوں کی اندرونی پینٹنگ', 'بیرونی پینٹنگ اور حفاظتی کوٹنگز', 'سطح کی تیاری، سینڈنگ اور پرائمنگ', 'پٹی، مرمت اور فنشنگ', 'ٹیم پر مبنی پینٹنگ منصوبے'],
      ru: ['Внутренняя покраска стен и потолков', 'Наружная покраска и защитные покрытия', 'Подготовка поверхности, шлифовка и грунтовка', 'Шпатлёвка, ремонт и отделка', 'Командные малярные проекты']
    },
    sewing: {
      en: ['Industrial sewing-machine operation', 'Garment assembly and stitching', 'Overlock and coverstitch operation, if experienced', 'Quality checking and finishing', 'Cutting-room or textile support roles when requested'],
      ur: ['صنعتی سلائی مشین کا آپریشن', 'کپڑوں کی تیاری اور سلائی', 'اوورلاک اور کورسٹچ، اگر تجربہ ہو', 'معیار جانچ اور فنشنگ', 'کٹنگ روم یا ٹیکسٹائل معاونت، درخواست پر'],
      ru: ['Работа на промышленной швейной машине', 'Сборка и шитьё одежды', 'Оверлок и плоскошовная машина при наличии опыта', 'Проверка качества и отделка', 'Помощь в раскройном цехе или на текстильном участке по запросу']
    }
  };

  function getLang() {
    var lang = 'en';
    try { lang = localStorage.getItem('kw-language') || 'en'; } catch (e) {}
    return strings[lang] ? lang : 'en';
  }

  var lang = getLang();

  function render() {
    var dict = strings[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    if (document.body) document.body.dir = lang === 'ur' ? 'rtl' : 'ltr';

    Array.prototype.forEach.call(document.querySelectorAll('[data-st]'), function (el) {
      var value = dict[el.getAttribute('data-st')];
      if (value === undefined) value = strings.en[el.getAttribute('data-st')];
      if (value !== undefined) el.textContent = value;
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-locale]'), function (el) {
      el.hidden = el.getAttribute('data-locale') !== lang;
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
      var active = button.getAttribute('data-lang') === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-st-list]'), function (ul) {
      var name = ul.getAttribute('data-st-list');
      var items = lists[name] && (lists[name][lang] || lists[name].en);
      if (!items) return;
      ul.textContent = '';
      items.forEach(function (text) {
        var li = document.createElement('li');
        li.textContent = text;
        ul.appendChild(li);
      });
    });
  }

  render();

  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
    button.addEventListener('click', function () {
      window.setTimeout(function () { lang = getLang(); render(); }, 0);
    });
  });

  /* Scroll state and progress */
  var header = document.querySelector('.st-header');
  var bar = document.querySelector('.st-progress span');
  var ticking = false;

  function updateScroll() {
    if (header) header.classList.toggle('st-scrolled', window.pageYOffset > 12);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.pageYOffset / max) * 100)) : 0;
      bar.style.width = pct + '%';
    }
    ticking = false;
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateScroll();

  /* Mobile navigation backdrop */
  var nav = document.querySelector('.navlinks');
  var menu = document.querySelector('.st-menu');
  if (nav && menu) {
    var backdrop = document.createElement('button');
    backdrop.type = 'button';
    backdrop.className = 'st-nav-backdrop';
    backdrop.setAttribute('aria-label', 'Close navigation');
    document.body.appendChild(backdrop);

    function closeNav() {
      nav.classList.remove('open');
      document.body.classList.remove('st-nav-open');
      backdrop.classList.remove('show');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
    }
    function syncNav() {
      var open = nav.classList.contains('open');
      backdrop.classList.toggle('show', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    menu.addEventListener('click', function (event) {
      event.preventDefault();
      var willOpen = !nav.classList.contains('open');
      if (willOpen) {
        nav.classList.add('open');
        document.body.classList.add('st-nav-open');
      } else {
        nav.classList.remove('open');
        document.body.classList.remove('st-nav-open');
      }
      syncNav();
    });
    backdrop.addEventListener('click', closeNav);
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* Reveal on scroll */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.st-reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  /* Job category filter */
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-st-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-st-category]'));
  if (filters.length && cards.length) {
    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        var value = button.getAttribute('data-st-filter');
        filters.forEach(function (b) { b.classList.toggle('active', b === button); });
        cards.forEach(function (card) {
          card.hidden = value !== 'all' && card.getAttribute('data-st-category') !== value;
        });
      });
    });
  }
})();
