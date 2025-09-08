'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import { CalendarIcon, ClockIcon, StarIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

// Dados mock dos serviços
const mockServices = [
  {
    id: '1',
    name: 'Banho e Tosa Completa',
    description: 'Banho com produtos premium, tosa higiênica, corte de unhas e limpeza de ouvidos',
    price: 45.00,
    duration: 120,
    category: 'grooming',
    rating: 4.9,
    reviews: 234,
    includes: ['Banho com shampoo premium', 'Tosa higiênica', 'Corte de unhas', 'Limpeza de ouvidos', 'Perfume pet']
  },
  {
    id: '2',
    name: 'Consulta Veterinária',
    description: 'Consulta completa com veterinário especializado',
    price: 80.00,
    duration: 45,
    category: 'veterinary',
    rating: 4.8,
    reviews: 189,
    includes: ['Exame clínico completo', 'Orientações de cuidados', 'Prescrição de medicamentos', 'Carteira de vacinação']
  },
  {
    id: '3',
    name: 'Vacinação Múltipla',
    description: 'Aplicação de vacinas essenciais para proteção do seu pet',
    price: 120.00,
    duration: 30,
    category: 'veterinary',
    rating: 4.9,
    reviews: 156,
    includes: ['Vacina V8 ou V10', 'Vacina antirrábica', 'Registro na carteirinha', 'Orientações pós-vacina']
  },
  {
    id: '4',
    name: 'Tosa Criativa',
    description: 'Tosa personalizada com desenhos e cores especiais',
    price: 85.00,
    duration: 180,
    category: 'grooming',
    rating: 4.7,
    reviews: 98,
    includes: ['Consulta de estilo', 'Tosa personalizada', 'Tintura pet-safe', 'Fotos do resultado']
  },
  {
    id: '5',
    name: 'Adestramento Básico',
    description: 'Treinamento básico de obediência e socialização',
    price: 200.00,
    duration: 60,
    category: 'training',
    rating: 4.8,
    reviews: 67,
    includes: ['Avaliação comportamental', 'Comandos básicos', 'Socialização', 'Material de apoio']
  },
  {
    id: '6',
    name: 'Spa Relaxante',
    description: 'Tratamento completo de relaxamento e bem-estar',
    price: 95.00,
    duration: 150,
    category: 'grooming',
    rating: 4.9,
    reviews: 123,
    includes: ['Banho aromático', 'Massagem relaxante', 'Hidratação da pelagem', 'Ambiente climatizado']
  }
];

const categories = [
  { id: 'all', name: 'Todos os Serviços', icon: '🏥' },
  { id: 'grooming', name: 'Estética', icon: '✂️' },
  { id: 'veterinary', name: 'Veterinário', icon: '🩺' },
  { id: 'training', name: 'Adestramento', icon: '🎓' }
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Filtrar serviços por categoria
  const filteredServices = mockServices.filter(service => 
    selectedCategory === 'all' || service.category === selectedCategory
  );

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
    }
    return `${mins}min`;
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Categoria';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços para cuidar do seu pet com todo carinho e profissionalismo
          </p>
        </div>

        {/* Categories Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full border-2 transition-all ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-purple-300 hover:text-purple-600'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              {/* Service Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.name}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(service.rating) ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-gray-600">
                        {service.rating} ({service.reviews} avaliações)
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-3xl font-bold text-purple-600 mb-1">
                      R$ {service.price.toFixed(2).replace('.', ',')}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <ClockIcon className="w-4 h-4 mr-1" />
                      {formatDuration(service.duration)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-3">O que está incluído:</h4>
                <ul className="space-y-2 mb-6">
                  {service.includes.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Link 
                    href="/agendamento"
                    className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-semibold flex items-center justify-center"
                  >
                    <CalendarIcon className="w-5 h-5 mr-2" />
                    Agendar Serviço
                  </Link>
                  <button 
                    onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                    className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-semibold"
                  >
                    {selectedService === service.id ? 'Menos Info' : 'Mais Info'}
                  </button>
                </div>
              </div>

              {/* Expanded Info */}
              {selectedService === service.id && (
                <div className="px-6 pb-6 border-t border-gray-100">
                  <div className="pt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Informações Adicionais:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPinIcon className="w-4 h-4 mr-2 text-purple-600" />
                        <span>Atendimento no local</span>
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-2 text-purple-600" />
                        <span>Agendamento flexível</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircleIcon className="w-4 h-4 mr-2 text-purple-600" />
                        <span>Profissionais certificados</span>
                      </div>
                      <div className="flex items-center">
                        <StarIcon className="w-4 h-4 mr-2 text-purple-600" />
                        <span>Garantia de qualidade</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Precisa de um serviço personalizado?</h2>
          <p className="text-xl mb-6 opacity-90">
            Entre em contato conosco para criar um plano de cuidados especial para seu pet
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Falar no WhatsApp
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Solicitar Orçamento
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}