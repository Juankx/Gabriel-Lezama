import {
  Palette,
  PenTool,
  FileText,
  Layers,
  Printer,
  Megaphone,
  BookOpen,
  CreditCard,
  Calendar,
  Share2,
  Camera,
  User,
} from 'lucide-react';

export const iconMap = {
  Palette,
  PenTool,
  FileText,
  Layers,
  Printer,
  Megaphone,
  BookOpen,
  CreditCard,
  Calendar,
  Share2,
  Camera,
  User,
};

export const socialIconMap = {
  Instagram: Share2,
  Behance: Palette,
  Dribbble: Camera,
  LinkedIn: User,
};

export const toolStyleMap = {
  Photoshop: { icon: Palette, color: 'text-azul' },
  Illustrator: { icon: PenTool, color: 'text-naranja' },
  InDesign: { icon: FileText, color: 'text-verde' },
  Acrobat: { icon: Layers, color: 'text-moradoOscuro' },
  'Pre-prensa': { icon: Printer, color: 'text-amarillo' },
};

export const serviceIconOptions = [
  'FileText',
  'Palette',
  'Megaphone',
  'BookOpen',
  'Layers',
  'Calendar',
  'CreditCard',
  'Printer',
];
