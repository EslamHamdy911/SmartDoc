
export enum Language {
  AR = 'ar',
  EN = 'en'
}

export enum ProjectStatus {
  EXPERIMENTAL = 'experimental',
  DOCUMENTED = 'documented',
  REGISTRATION = 'registration'
}

export enum LicenseType {
  MIT = 'MIT',
  APACHE = 'Apache-2.0',
  GPL = 'GPL-3.0',
  CUSTOM = 'Custom'
}

export interface ProjectDetails {
  name: string;
  logo?: string;
  shortDescription: string;
  fullDescription: string;
  status: ProjectStatus;
  licenseType: LicenseType;
  licenseText?: string;
  demoLink: string;
  apkLink: string;
  author: string;
  installation: string;
}

export const LABELS = {
  [Language.AR]: {
    appTitle: 'توثيق ذكي',
    appSubtitle: 'أنشئ صفحة توثيق احترافية لمشروعك في ثوانٍ',
    projectName: 'اسم المشروع',
    projectLogo: 'شعار المشروع',
    uploadLogo: 'اختر صورة',
    removeLogo: 'حذف',
    shortDesc: 'وصف قصير',
    fullDesc: 'الوصف الكامل (يمكن توليده بالذكاء الاصطناعي)',
    status: 'حالة المشروع',
    license: 'الرخصة',
    demoLink: 'رابط العرض التجريبي',
    apkLink: 'رابط تحميل ملف APK',
    downloadApk: 'تحميل التطبيق (APK)',
    author: 'اسم المطور / الفريق',
    installation: 'طريقة التثبيت',
    installationPlaceholder: 'اشرح كيفية تثبيت وتشغيل المشروع...',
    installTemplateApk: 'قالب أندرويد (APK)',
    installTemplatePc: 'قالب حاسوب',
    generateBtn: 'إنشاء الصفحة',
    enhanceBtn: 'تحسين بالذكاء الاصطناعي',
    downloadPdf: 'تحميل التوثيق (PDF)',
    backToEdit: 'عودة للتعديل',
    statusOptions: {
      [ProjectStatus.EXPERIMENTAL]: 'تجريبي',
      [ProjectStatus.DOCUMENTED]: 'موثق',
      [ProjectStatus.REGISTRATION]: 'جاري التسجيل',
    },
    licenseOptions: {
      [LicenseType.MIT]: 'رخصة MIT (مفتوح المصدر)',
      [LicenseType.APACHE]: 'رخصة Apache 2.0',
      [LicenseType.GPL]: 'رخصة GPL v3',
      [LicenseType.CUSTOM]: 'أخرى / مخصص',
    },
    generating: 'جاري التوليد...',
    placeholderDesc: 'اكتب نبذة مختصرة عن المشروع...',
    previewTitle: 'معاينة التوثيق',
    poweredBy: 'مدعوم بواسطة Gemini',
    
    // Info Modal
    howItWorks: 'كيف يعمل التطبيق؟',
    step1: '1. أدخل بيانات المشروع',
    step1Desc: 'اكتب اسم المشروع، وارفع الشعار، وحدد نوع الرخصة.',
    step2: '2. وصف ذكي',
    step2Desc: 'اكتب وصفاً قصيراً ثم اضغط "تحسين بالذكاء الاصطناعي" للحصول على وصف احترافي.',
    step3: '3. التثبيت',
    step3Desc: 'أضف خطوات التثبيت (للهواتف أو الحاسوب) بسهولة.',
    step4: '4. تصدير',
    step4Desc: 'شاهد المعاينة ثم حمل ملف التوثيق بصيغة PDF.',
    startNow: 'ابدأ الآن',
    aboutApp: 'عن توثيق ذكي'
  },
  [Language.EN]: {
    appTitle: 'SmartDoc',
    appSubtitle: 'Create professional documentation for your project in seconds',
    projectName: 'Project Name',
    projectLogo: 'Project Logo',
    uploadLogo: 'Choose Image',
    removeLogo: 'Remove',
    shortDesc: 'Short Description',
    fullDesc: 'Full Description (Can be AI generated)',
    status: 'Project Status',
    license: 'License',
    demoLink: 'Demo Link',
    apkLink: 'APK Download Link',
    downloadApk: 'Download App (APK)',
    author: 'Developer / Team Name',
    installation: 'Installation Instructions',
    installationPlaceholder: 'Explain how to install and run the project...',
    installTemplateApk: 'Android Template (APK)',
    installTemplatePc: 'PC Template',
    generateBtn: 'Generate Page',
    enhanceBtn: 'Enhance with AI',
    downloadPdf: 'Download Documentation (PDF)',
    backToEdit: 'Back to Edit',
    statusOptions: {
      [ProjectStatus.EXPERIMENTAL]: 'Experimental',
      [ProjectStatus.DOCUMENTED]: 'Documented',
      [ProjectStatus.REGISTRATION]: 'Registration in Progress',
    },
    licenseOptions: {
      [LicenseType.MIT]: 'MIT License (Open Source)',
      [LicenseType.APACHE]: 'Apache License 2.0',
      [LicenseType.GPL]: 'GPL v3 License',
      [LicenseType.CUSTOM]: 'Other / Custom',
    },
    generating: 'Generating...',
    placeholderDesc: 'Write a brief summary of the project...',
    previewTitle: 'Documentation Preview',
    poweredBy: 'Powered by Gemini',

    // Info Modal
    howItWorks: 'How it Works?',
    step1: '1. Enter Details',
    step1Desc: 'Enter project name, upload logo, and select license.',
    step2: '2. Smart Description',
    step2Desc: 'Write a short summary then click "Enhance with AI" for professional text.',
    step3: '3. Installation',
    step3Desc: 'Add installation steps (Mobile or PC) easily.',
    step4: '4. Export',
    step4Desc: 'Preview the page and download as PDF.',
    startNow: 'Start Now',
    aboutApp: 'About SmartDoc'
  }
};
