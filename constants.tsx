
import React from 'react';
import { 
  Youtube, 
  Twitter, 
  Instagram, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle 
} from 'lucide-react';

export const MINISTRY_NAME = "Mayim Chaim Ministry International";
export const TAGLINE = "Releasing the Living Waters of Christ to the Nations";
export const SCRIPTURE = "He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water.";
export const SCRIPTURE_REF = "John 7:38";
export const CONTACT_EMAIL = "mayimchaiminternational@gmail.com";
export const WHATSAPP_NUMBER = "+2348131509670";

export const SOCIAL_LINKS = [
  { name: 'TikTok', url: 'https://tiktok.com/@livingwatersministry', icon: <MessageCircle className="w-5 h-5" /> },
  { name: 'X', url: 'https://www.x.com/mayim_chaim', icon: <Twitter className="w-5 h-5" /> },
  { name: 'YouTube', url: 'https://www.youtube.com/@MayimChaimMinistry', icon: <Youtube className="w-5 h-5" /> },
  { name: 'Instagram', url: '#', icon: <Instagram className="w-5 h-5" /> },
  { name: 'WhatsApp', url: `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`, icon: <Phone className="w-5 h-5" /> },
];

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Books', path: '/store' },
  { name: 'Meet the Prophet', path: '/meet-the-prophet' },
  { name: 'Contact', path: '/contact' },
];

export const THEME = {
  colors: {
    gold: '#D4AF37',
    deepBlue: '#0A192F',
    aqua: '#CEE9F5',
  }
};
