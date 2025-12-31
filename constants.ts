import { SizeConfig } from './types';

export const PASSPORT_SIZES: SizeConfig[] = [
  {
    name: 'বাংলাদেশী পাসপোর্ট (MRP)',
    widthMm: 45,
    heightMm: 35,
    description: '45mm x 35mm - অফিসিয়াল সাইজ'
  },
  {
    name: 'বাংলাদেশী পাসপোর্ট (Machine Readable)',
    widthMm: 40,
    heightMm: 50,
    description: '40mm x 50mm - নতুন ফরম্যাট'
  },
  {
    name: 'US Visa / Square',
    widthMm: 51,
    heightMm: 51,
    description: '2 x 2 inch'
  }
];

export const DRESS_OPTIONS = [
  { id: 'suit_black', label: 'কালো ফরমাল স্যুট', prompt: 'a professional black formal business suit with a white shirt and tie' },
  { id: 'suit_navy', label: 'নেভি ব্লু স্যুট', prompt: 'a professional navy blue formal business suit with a white shirt' },
  { id: 'shirt_white', label: 'সাদা ফরমাল শার্ট', prompt: 'a formal white crisp button-down shirt' },
  { id: 'sharee', label: 'ফরমাল শাড়ি', prompt: 'a professional modest formal saree suitable for passport photo' },
  { id: 'kamiz', label: 'সেলোয়ার কামিজ', prompt: 'a formal modest salwar kameez suitable for passport photo' }
];

export const BACKGROUND_COLORS = [
  { color: '#FFFFFF', name: 'সাদা (White)', hex: '#FFFFFF' },
  { color: '#4fd1c5', name: 'হালকা নীল (Light Blue)', hex: '#4fd1c5' },
  { color: '#3182ce', name: 'নীল (Blue)', hex: '#3182ce' },
  { color: '#e2e8f0', name: 'ধূসর (Grey)', hex: '#e2e8f0' },
];