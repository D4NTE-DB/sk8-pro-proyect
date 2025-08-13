import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../hooks/useLanguage';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'es' : 'en';
    
    // Clear language-specific localStorage when switching languages
    // This ensures fresh seed data loads for the new language
    localStorage.removeItem(`skate:tips:${language}`);
    localStorage.removeItem(`skate:objectives:${language}`);
    
    setLanguage(newLang);
    
    // Force page reload to ensure fresh seed data loads
    window.location.reload();
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2 border-emerald-400/30 bg-slate-800/50 hover:bg-slate-700/50 text-gray-300"
    >
      <Globe className="h-4 w-4" />
      <span className="uppercase font-semibold">{language}</span>
    </Button>
  );
}