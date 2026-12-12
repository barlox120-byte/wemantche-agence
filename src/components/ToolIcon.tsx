import { Briefcase, FileText, Layers, Receipt, Sparkles } from 'lucide-react';

export function ToolIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'FileText':
      return <FileText className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Receipt':
      return <Receipt className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <Layers className={className} />;
  }
}
