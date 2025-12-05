
import React, { useState, useRef, useEffect } from 'react';
import { ProjectDetails, ProjectStatus, Language, LicenseType, LABELS } from './types';
import { ProjectPreview } from './components/ProjectPreview';
import { enhanceDescription } from './services/geminiService';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { 
  Sparkles, 
  Download, 
  Globe, 
  ChevronRight, 
  ChevronLeft,
  LayoutTemplate,
  Pencil,
  Upload,
  X,
  Smartphone,
  Monitor,
  HelpCircle,
  FileCheck
} from 'lucide-react';

const InfoModal: React.FC<{ isOpen: boolean; onClose: () => void; lang: Language }> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;
  const isRtl = lang === Language.AR;
  const labels = LABELS[lang];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white flex justify-between items-center">
           <h3 className="text-xl font-bold flex items-center gap-2">
             <HelpCircle size={24} />
             {labels.aboutApp}
           </h3>
           <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
             <X size={24} />
           </button>
        </div>
        <div className="p-6 space-y-6">
           <h4 className="text-lg font-bold text-gray-800 border-b pb-2">{labels.howItWorks}</h4>
           
           <ul className="space-y-4">
             <li className="flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                   <p className="font-bold text-gray-800">{labels.step1}</p>
                   <p className="text-sm text-gray-600">{labels.step1Desc}</p>
                </div>
             </li>
             <li className="flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                   <p className="font-bold text-gray-800">{labels.step2}</p>
                   <p className="text-sm text-gray-600">{labels.step2Desc}</p>
                </div>
             </li>
             <li className="flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                   <p className="font-bold text-gray-800">{labels.step3}</p>
                   <p className="text-sm text-gray-600">{labels.step3Desc}</p>
                </div>
             </li>
             <li className="flex gap-4">
                <div className="w-10 h-10 shrink-0 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">4</div>
                <div>
                   <p className="font-bold text-gray-800">{labels.step4}</p>
                   <p className="text-sm text-gray-600">{labels.step4Desc}</p>
                </div>
             </li>
           </ul>

           <div className="pt-4">
              <button 
                onClick={onClose}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors"
              >
                {labels.startNow}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.AR);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  
  const [formData, setFormData] = useState<ProjectDetails>({
    name: '',
    logo: '',
    shortDescription: '',
    fullDescription: '',
    status: ProjectStatus.EXPERIMENTAL,
    licenseType: LicenseType.MIT,
    licenseText: '',
    demoLink: '',
    apkLink: '',
    author: '',
    installation: ''
  });

  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const labels = LABELS[lang];
  const isRtl = lang === Language.AR;

  useEffect(() => {
    // Show info modal on first load if desired, or let user click. 
    // For now, let's show it once if it's a fresh session (simple logic)
    // Or just rely on the button. Let's show it on mount for better UX as requested "popup window explaining".
    const hasSeenInfo = localStorage.getItem('smartdoc_seen_info');
    if (!hasSeenInfo) {
       setShowInfo(true);
       localStorage.setItem('smartdoc_seen_info', 'true');
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, logo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setFormData(prev => ({ ...prev, logo: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleEnhance = async () => {
    if (!formData.shortDescription) return;
    setIsEnhancing(true);
    const enhanced = await enhanceDescription(formData.name, formData.shortDescription, lang);
    setFormData(prev => ({ ...prev, fullDescription: enhanced }));
    setIsEnhancing(false);
  };

  const toggleLanguage = () => {
    const newLang = lang === Language.AR ? Language.EN : Language.AR;
    setLang(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === Language.AR ? 'rtl' : 'ltr';
    document.body.classList.toggle('font-en', newLang === Language.EN);
  };

  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;
    
    // Improve render quality for PDF
    const canvas = await html2canvas(previewRef.current, {
      scale: 2, // Higher quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    const finalImgHeight = (imgHeight * pdfWidth) / imgWidth;

    // If image is too long, we might need multiple pages, but for this simple version single page fit or cut.
    // For documentation usually multi-page is better but html2canvas+jspdf is simpler as an image.
    // If content is very long, it might get cut. For MVP this is acceptable.
    if (finalImgHeight > pdfHeight) {
       // Simple approach: fit to page or add page
       // Let's just print it as is, it might scale down or spill.
       // Ideally we add logic to split, but let's stick to simple image for now.
       // To ensure it fits, we can scale down if needed:
       // const scale = Math.min(1, pdfHeight / finalImgHeight);
       // pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth * scale, finalImgHeight * scale);
    } 
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, finalImgHeight);
    pdf.save(`${formData.name || 'document'}.pdf`);
  };

  const insertTemplate = (type: 'apk' | 'pc') => {
      let text = '';
      if (type === 'apk') {
          text = lang === Language.AR 
            ? '1. قم بتحميل ملف APK من الرابط أدناه.\n2. افتح الملف على هاتفك.\n3. اسمح بالتثبيت من مصادر غير معروفة إذا طُلب منك.\n4. اتبع التعليمات على الشاشة لإكمال التثبيت.'
            : '1. Download the APK file from the link below.\n2. Open the file on your device.\n3. Allow installation from unknown sources if prompted.\n4. Follow on-screen instructions to complete setup.';
      } else {
          text = lang === Language.AR
            ? '1. قم بفك الضغط عن الملف المحمل.\n2. افتح ملف التثبيت (Setup.exe).\n3. اتبع خطوات التثبيت المعتادة.\n4. ستجد اختصار التطبيق على سطح المكتب.'
            : '1. Unzip the downloaded file.\n2. Run the installer (Setup.exe).\n3. Follow the standard installation steps.\n4. Launch the application from your desktop shortcut.';
      }
      setFormData(prev => ({ ...prev, installation: text }));
  };

  return (
    <div className={`min-h-screen bg-gray-50 text-gray-800 transition-colors duration-300 font-sans`}>
      <InfoModal isOpen={showInfo} onClose={() => setShowInfo(false)} lang={lang} />

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setShowInfo(true)}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3 ml-3 text-white">
                <LayoutTemplate size={20} />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                {labels.appTitle}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowInfo(true)}
                className="p-2 text-gray-500 hover:text-indigo-600 transition-colors rounded-full hover:bg-gray-100"
                title={labels.aboutApp}
              >
                <HelpCircle size={22} />
              </button>
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-sm font-medium transition-colors"
              >
                <Globe size={16} />
                <span>{lang === Language.AR ? 'English' : 'العربية'}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Toggle View Mode */}
        {showPreview ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <button 
                onClick={() => setShowPreview(false)}
                className="flex items-center text-gray-600 hover:text-indigo-600 font-medium transition-colors"
              >
                {isRtl ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                <span className="mx-2">{labels.backToEdit}</span>
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg shadow-md transition-all active:scale-95"
              >
                <Download size={18} />
                <span>{labels.downloadPdf}</span>
              </button>
            </div>
            
            <div className="py-8 bg-gray-100/50 rounded-2xl flex justify-center overflow-auto">
                <ProjectPreview data={formData} lang={lang} contentRef={previewRef} />
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{labels.appTitle}</h2>
              <p className="text-gray-500">{labels.appSubtitle}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-8 space-y-6">
                
                {/* Header Section: Name & Logo */}
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Project Name */}
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {labels.projectName}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={isRtl ? 'مثال: نظام إدارة المهام' : 'e.g., Task Management System'}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  {/* Logo Upload */}
                  <div className="w-full md:w-auto">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {labels.projectLogo}
                    </label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      id="logo-upload"
                    />
                    {!formData.logo ? (
                      <label
                        htmlFor="logo-upload"
                        className="flex items-center justify-center w-full md:w-32 h-[3.25rem] px-4 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-colors"
                      >
                        <Upload size={18} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-500">{labels.uploadLogo}</span>
                      </label>
                    ) : (
                      <div className="relative group w-full md:w-32 h-[3.25rem]">
                        <div className="w-full h-full border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                          <img 
                            src={formData.logo} 
                            alt="Logo" 
                            className="h-full w-full object-contain p-1" 
                          />
                        </div>
                        <button
                          onClick={removeLogo}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors"
                          title={labels.removeLogo}
                        >
                          <X size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Author */}
                 <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {labels.author}
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* Short Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {labels.shortDesc}
                  </label>
                  <textarea
                    name="shortDescription"
                    value={formData.shortDescription}
                    onChange={handleInputChange}
                    placeholder={labels.placeholderDesc}
                    rows={2}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
                  />
                </div>

                {/* AI Enhancement & Full Desc */}
                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-semibold text-indigo-900">
                      {labels.fullDesc}
                    </label>
                    <button
                      onClick={handleEnhance}
                      disabled={isEnhancing || !formData.shortDescription}
                      className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all ${
                        isEnhancing || !formData.shortDescription
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'
                      }`}
                    >
                      {isEnhancing ? (
                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Sparkles size={12} />
                      )}
                      {isEnhancing ? labels.generating : labels.enhanceBtn}
                    </button>
                  </div>
                  <textarea
                    name="fullDescription"
                    value={formData.fullDescription}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                   <p className="text-xs text-indigo-400 mt-2 text-end flex items-center justify-end gap-1">
                      <Sparkles size={10} /> {labels.poweredBy}
                   </p>
                </div>

                {/* Installation */}
                <div>
                   <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        {labels.installation}
                      </label>
                      <div className="flex gap-2">
                         <button 
                           onClick={() => insertTemplate('apk')}
                           className="flex items-center gap-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded border border-gray-200 transition-colors"
                         >
                            <Smartphone size={12} />
                            {labels.installTemplateApk}
                         </button>
                         <button 
                            onClick={() => insertTemplate('pc')}
                            className="flex items-center gap-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded border border-gray-200 transition-colors"
                         >
                            <Monitor size={12} />
                            {labels.installTemplatePc}
                         </button>
                      </div>
                   </div>
                   <textarea
                    name="installation"
                    value={formData.installation}
                    onChange={handleInputChange}
                    placeholder={labels.installationPlaceholder}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Status */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {labels.status}
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
                    >
                      {Object.values(ProjectStatus).map((status) => (
                        <option key={status} value={status}>
                          {labels.statusOptions[status]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* License Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {labels.license}
                    </label>
                    <div className="flex flex-col gap-2">
                      <select
                        name="licenseType"
                        value={formData.licenseType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
                      >
                        {Object.values(LicenseType).map((type) => (
                          <option key={type} value={type}>
                            {labels.licenseOptions[type]}
                          </option>
                        ))}
                      </select>
                      {formData.licenseType === LicenseType.CUSTOM && (
                        <input
                          type="text"
                          name="licenseText"
                          placeholder="Name of license..."
                          value={formData.licenseText}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Demo Link and APK Link */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {labels.demoLink}
                      </label>
                      <input
                        type="url"
                        name="demoLink"
                        value={formData.demoLink}
                        onChange={handleInputChange}
                        placeholder="https://..."
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {labels.apkLink}
                      </label>
                      <input
                        type="url"
                        name="apkLink"
                        value={formData.apkLink}
                        onChange={handleInputChange}
                        placeholder="https://..."
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                </div>

                {/* Action Button */}
                <div className="pt-6">
                  <button
                    onClick={() => setShowPreview(true)}
                    disabled={!formData.name}
                    className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-200 ${
                        !formData.name ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <FileCheck size={20} />
                    {labels.generateBtn}
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
