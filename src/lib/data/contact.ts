import { MessageSquare, Send, Laptop, Phone, MapPin } from 'lucide-react';

export interface ContactInfo {
  icon: typeof MessageSquare;
  text: string;
  isPrimary?: boolean;
}

export const contactInfo: ContactInfo[] = [
  {
    icon: MessageSquare,
    text: "Work inquiries: patirishavnath@gmail.com",
    isPrimary: true
  },
  {
    icon: Laptop,
    text: "Work: Unity game development, XR/AR/VR, conversational AI integration, interactive media"
  },
  {
    icon: Phone,
    text: "Phone: +91 9123877594"
  },
  {
    icon: MapPin,
    text: "Kalyani, West Bengal, India"
  },
  {
    icon: Send,
    text: "Typical response time: within 24 hours"
  }
];
