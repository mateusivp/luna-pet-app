// Tipos para usuários
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para pets
export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'other';
  breed?: string;
  age?: number;
  weight?: number;
  color?: string;
  ownerId: string;
  photoUrl?: string;
  medicalNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para produtos
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'food' | 'toys' | 'accessories' | 'medicine' | 'hygiene';
  imageUrl?: string;
  stock: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para serviços
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // em minutos
  category: 'grooming' | 'veterinary' | 'training' | 'boarding';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para agendamentos
export interface Appointment {
  id: string;
  userId: string;
  petId: string;
  serviceId: string;
  date: Date;
  time: string;
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  notes?: string;
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para pedidos
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  deliveryAddress?: string;
  paymentMethod: 'cash' | 'card' | 'pix';
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

// Tipos para formulários
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
}

export interface PetForm {
  name: string;
  species: Pet['species'];
  breed?: string;
  age?: number;
  weight?: number;
  color?: string;
  medicalNotes?: string;
}

export interface AppointmentForm {
  petId: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}