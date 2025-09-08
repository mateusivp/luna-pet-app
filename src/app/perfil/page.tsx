'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import PetManager from '@/components/PetManager';
import ServiceHistory from '@/components/ServiceHistory';
import { 
  UserIcon, 
  PencilIcon, 
  PlusIcon,
  HeartIcon,
  CalendarIcon,
  ClockIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

// Dados mock dos pets do usuário
const initialPets = [
  {
    id: '1',
    name: 'Rex',
    species: 'Cão' as const,
    breed: 'Golden Retriever',
    age: 3,
    weight: 28.5,
    gender: 'Macho' as const,
    color: 'Dourado',
    birthDate: '2021-01-15',
    microchip: '123456789012345',
    notes: 'Muito carinhoso e brincalhão',
    vaccinations: [
      {
        id: '1',
        name: 'V10',
        date: '2024-01-10',
        nextDue: '2025-01-10',
        veterinarian: 'Dr. Silva'
      },
      {
        id: '2',
        name: 'Antirrábica',
        date: '2024-01-10',
        nextDue: '2025-01-10',
        veterinarian: 'Dr. Silva'
      }
    ],
    medicalHistory: [
      {
        id: '1',
        date: '2024-01-15',
        type: 'Consulta' as const,
        description: 'Consulta de rotina e vacinação',
        veterinarian: 'Dr. Silva',
        notes: 'Pet saudável, sem alterações'
      }
    ]
  },
  {
    id: '2',
    name: 'Mimi',
    species: 'Gato' as const,
    breed: 'Persa',
    age: 2,
    weight: 4.2,
    gender: 'Fêmea' as const,
    color: 'Branco',
    birthDate: '2022-01-20',
    microchip: '987654321098765',
    notes: 'Gata muito tranquila, gosta de dormir',
    vaccinations: [
      {
        id: '3',
        name: 'V4',
        date: '2024-01-15',
        nextDue: '2025-01-15',
        veterinarian: 'Dra. Santos'
      }
    ],
    medicalHistory: [
      {
        id: '2',
        date: '2024-01-20',
        type: 'Consulta' as const,
        description: 'Vacinação e check-up geral',
        veterinarian: 'Dra. Santos',
        notes: 'Gata em excelente estado de saúde'
      }
    ]
  }
];

// Dados mock do histórico de serviços
const mockServiceHistory = [
  {
    id: '1',
    petName: 'Rex',
    service: 'Banho e Tosa Completa',
    date: '2024-01-15',
    price: 45.00,
    status: 'completed'
  },
  {
    id: '2',
    petName: 'Mimi',
    service: 'Consulta Veterinária',
    date: '2024-01-20',
    price: 80.00,
    status: 'completed'
  },
  {
    id: '3',
    petName: 'Rex',
    service: 'Vacinação Múltipla',
    date: '2024-02-10',
    price: 120.00,
    status: 'scheduled'
  }
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [pets, setPets] = useState(initialPets);
  const [userInfo, setUserInfo] = useState({
    name: user?.displayName || 'Usuário',
    email: user?.email || '',
    phone: '(11) 99999-9999',
    address: 'Rua das Flores, 123 - São Paulo, SP'
  });

  // Mock data para histórico de serviços
  const [serviceHistory, setServiceHistory] = useState([
    {
      id: '1',
      petId: '1',
      petName: 'Rex',
      serviceName: 'Banho e Tosa Completa',
      serviceType: 'Banho' as const,
      date: '2024-01-15',
      time: '14:00',
      status: 'Concluído' as const,
      veterinarian: 'Maria Silva',
      price: 80.00,
      notes: 'Pet muito comportado durante o procedimento',
      rating: 5,
      review: 'Excelente serviço! Meu pet ficou lindo e cheiroso.'
    },
    {
      id: '2',
      petId: '2',
      petName: 'Mimi',
      serviceName: 'Consulta Veterinária',
      serviceType: 'Consulta' as const,
      date: '2024-01-20',
      time: '10:30',
      status: 'Concluído' as const,
      veterinarian: 'Dr. João Santos',
      price: 120.00,
      notes: 'Consulta de rotina, pet saudável'
    },
    {
      id: '3',
      petId: '1',
      petName: 'Rex',
      serviceName: 'Vacinação V10',
      serviceType: 'Vacinação' as const,
      date: '2024-02-10',
      time: '09:00',
      status: 'Agendado' as const,
      veterinarian: 'Dr. João Santos',
      price: 60.00,
      notes: 'Lembrar de trazer carteira de vacinação'
    },
    {
      id: '4',
      petId: '2',
      petName: 'Mimi',
      serviceName: 'Tosa Higiênica',
      serviceType: 'Tosa' as const,
      date: '2024-02-15',
      time: '15:30',
      status: 'Em Andamento' as const,
      veterinarian: 'Maria Silva',
      price: 45.00
    }
  ]);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  const handleSaveProfile = () => {
    // Aqui você salvaria as informações no Firebase
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Concluído';
      case 'scheduled':
        return 'Agendado';
      default:
        return 'Pendente';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center">
              <UserIcon className="w-12 h-12 text-purple-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{userInfo.name}</h1>
              <p className="text-gray-600">{userInfo.email}</p>
              <p className="text-sm text-gray-500 mt-1">Membro desde Janeiro 2024</p>
            </div>
            <button
              onClick={() => logout()}
              className="px-6 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'profile', name: 'Perfil', icon: UserIcon },
                { id: 'pets', name: 'Meus Pets', icon: HeartIcon },
                { id: 'history', name: 'Histórico', icon: ClockIcon },
                { id: 'orders', name: 'Pedidos', icon: ShoppingBagIcon }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-purple-500 text-purple-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Informações Pessoais</h2>
                <button
                  onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <PencilIcon className="w-4 h-4" />
                  <span>{isEditing ? 'Salvar' : 'Editar'}</span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                  <input
                    type="text"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={userInfo.email}
                    onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                  <input
                    type="tel"
                    value={userInfo.phone}
                    onChange={(e) => setUserInfo({...userInfo, phone: e.target.value})}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Endereço</label>
                  <input
                    type="text"
                    value={userInfo.address}
                    onChange={(e) => setUserInfo({...userInfo, address: e.target.value})}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Pets Tab */}
          {activeTab === 'pets' && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <PetManager 
                pets={pets}
                onAddPet={(newPet) => {
                  const pet = {
                    ...newPet,
                    id: Date.now().toString()
                  };
                  setPets([...pets, pet]);
                }}
                onUpdatePet={(id, updatedPet) => {
                  setPets(pets.map(pet => 
                    pet.id === id ? { ...pet, ...updatedPet } : pet
                  ));
                }}
                onDeletePet={(id) => {
                  setPets(pets.filter(pet => pet.id !== id));
                }}
              />
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <ServiceHistory 
                appointments={serviceHistory}
                onRateService={(appointmentId, rating, review) => {
                  setServiceHistory(serviceHistory.map(appointment => 
                    appointment.id === appointmentId 
                      ? { ...appointment, rating, review }
                      : appointment
                  ));
                }}
                onCancelAppointment={(appointmentId) => {
                  setServiceHistory(serviceHistory.map(appointment => 
                    appointment.id === appointmentId 
                      ? { ...appointment, status: 'Cancelado' as const }
                      : appointment
                  ));
                }}
              />
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Meus Pedidos</h2>
              
              <div className="text-center py-12">
                <ShoppingBagIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhum pedido encontrado</h3>
                <p className="text-gray-600 mb-4">Você ainda não fez nenhum pedido em nossa loja</p>
                <button 
                  onClick={() => router.push('/produtos')}
                  className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Ver Produtos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}