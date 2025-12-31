
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Prophetic' | 'Sermon' | 'Teaching' | 'Article';
  date: string;
  author: string;
  imageUrl: string;
}

export interface Book {
  id: string;
  title: string;
  description: string;
  price: number;
  coverUrl: string;
  isDigital: boolean;
}

export interface AppointmentRequest {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  reason: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
