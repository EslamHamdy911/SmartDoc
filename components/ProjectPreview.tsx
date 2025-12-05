
import React from 'react';
import { ProjectDetails, Language, ProjectStatus, LicenseType, LABELS } from '../types';
import { Shield, ExternalLink, User, FileText, CheckCircle, AlertCircle, Clock, Download, Terminal, Info, Smartphone } from 'lucide-react';

interface ProjectPreviewProps {
  data: ProjectDetails;
  lang: Language;
  contentRef: React.RefObject<HTMLDivElement>;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ data, lang, contentRef }) => {
  const labels = LABELS[lang];
  const isRtl = lang === Language.AR;

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.DOCUMENTED: return <CheckCircle className="w-5 h-5 text-green-600" />;
      case ProjectStatus.EXPERIMENTAL: return <AlertCircle className="w-5 h-5 text-amber-600" />;
      case ProjectStatus.REGISTRATION: return <Clock className="w-5 h-5 text-blue-600" />;
    }
  };

  const getLicenseDetails = (type: LicenseType) => {
     switch (type) {
         case LicenseType.MIT:
             return {
                 name: 'MIT License',
                 description: isRtl 
                    ? 'يُسمح بالاستخدام التجاري، التعديل، التوزيع، والاستخدام الخاص. شرط الإشعار فقط.' 
                    : 'Permits commercial use, modification, distribution, and private use. Liability limited.',
                 badge: 'bg-green-100 text-green-800'
             };
         case LicenseType.APACHE:
             return {
                 name: 'Apache 2.0',
                 description: isRtl
                    ? 'رخصة تسمح بالاستخدام التجاري وتوفر حماية براءات الاختراع.'
                    : 'Permits commercial use, modification, distribution, patent use, and private use.',
                 badge: 'bg-blue-100 text-blue-800'
             };
         case LicenseType.GPL:
             return {
                 name: 'GPL v3',
                 description: isRtl
                    ? 'رخصة الحقوق المتروكة. تلزم بأن تكون المشاريع المشتقة مفتوحة المصدر بنفس الرخصة.'
                    : 'Copyleft license. Requires derivative works to be open source under the same license.',
                 badge: 'bg-purple-100 text-purple-800'
             };
         default:
             return {
                 name: data.licenseText || 'Custom License',
                 description: '',
                 badge: 'bg-gray-100 text-gray-800'
             };
     }
  };

  const licenseInfo = getLicenseDetails(data.licenseType);

  return (
    <div 
      ref={contentRef} 
      className={`bg-white shadow-2xl rounded-lg overflow-hidden max-w-4xl mx-auto border border-gray-100 print:shadow-none print:border-0 print:w-full`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center gap-6">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl md:text-4xl font-bold mb-3 break-words leading-tight">{data.name}</h1>
              <div className={`inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium border border-white/30`}>
                <span className="mr-2 opacity-90">{getStatusIcon(data.status)}</span>
                <span className="mx-2">{labels.statusOptions[data.status]}</span>
              </div>
            </div>
            <div className="shrink-0">
               {data.logo ? (
                 <div className="w-24 h-24 bg-white p-2 rounded-xl shadow-lg flex items-center justify-center">
                    <img src={data.logo} alt={data.name} className="max-w-full max-h-full object-contain" />
                 </div>
               ) : (
                 <div className="hidden md:block opacity-80 text-white/80">
                   <FileText size={64} />
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-8 md:p-12 space-y-10">
        
        {/* About Section */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center border-b pb-2 border-gray-100">
             <Info className={`w-6 h-6 ${isRtl ? 'ml-2' : 'mr-2'} text-indigo-500`} />
            {isRtl ? 'حول المشروع' : 'About Project'}
          </h2>
          <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap">
            {data.fullDescription || data.shortDescription}
          </div>
        </section>

        {/* Installation Section */}
        {data.installation && (
            <section className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <Terminal className={`w-6 h-6 ${isRtl ? 'ml-2' : 'mr-2'} text-indigo-500`} />
                    {labels.installation}
                </h2>
                <div className="bg-slate-800 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto whitespace-pre-wrap">
                    {data.installation}
                </div>
            </section>
        )}

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <User className={`w-5 h-5 ${isRtl ? 'ml-2' : 'mr-2'} text-indigo-500`} />
              {labels.author}
            </h3>
            <p className="text-gray-700 font-medium">{data.author || '---'}</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Shield className={`w-5 h-5 ${isRtl ? 'ml-2' : 'mr-2'} text-indigo-500`} />
              {labels.license}
            </h3>
            <div>
                 <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-2 ${licenseInfo.badge}`}>
                     {licenseInfo.name}
                 </span>
                 {licenseInfo.description && (
                     <p className="text-sm text-gray-500 leading-snug">
                         {licenseInfo.description}
                     </p>
                 )}
            </div>
          </div>

        </div>

        {/* Links */}
        {(data.demoLink || data.apkLink) && (
          <div className="pt-6 border-t border-gray-100 text-center md:text-start flex flex-wrap gap-4 justify-center md:justify-start">
             {data.demoLink && (
                 <a 
                   href={data.demoLink} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center justify-center w-full md:w-auto px-8 py-3 bg-indigo-600 text-white rounded-lg font-bold shadow-md hover:bg-indigo-700 transition-colors duration-200"
                 >
                   <ExternalLink className={`w-5 h-5 ${isRtl ? 'ml-2' : 'mr-2'}`} />
                   {labels.demoLink}
                 </a>
             )}
             {data.apkLink && (
                 <a 
                   href={data.apkLink} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center justify-center w-full md:w-auto px-8 py-3 bg-emerald-600 text-white rounded-lg font-bold shadow-md hover:bg-emerald-700 transition-colors duration-200"
                 >
                   <Smartphone className={`w-5 h-5 ${isRtl ? 'ml-2' : 'mr-2'}`} />
                   {labels.downloadApk}
                 </a>
             )}
          </div>
        )}

      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-8 py-6 text-center text-gray-400 text-sm border-t border-gray-100">
        <p>&copy; {new Date().getFullYear()} {data.name}. {isRtl ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
        <p className="text-xs mt-1 opacity-60">{labels.appTitle} - Generated Documentation</p>
      </div>
    </div>
  );
};
