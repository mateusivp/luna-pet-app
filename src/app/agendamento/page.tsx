'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { 
  CalendarIcon, 
  ClockIcon, 
  UserIcon,
  HeartIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

// Dados mock dos serviços disponíveis
const availableServices = [
  {
    id: '1',
    name: 'Banho e Tosa Completa',
    duration: 120,
    price: 45.00,
    category: 'grooming'
  },
  {
    id: '2',
    name: 'Consulta Veterinária',
    duration: 45,
    price: 80.00,
    category: 'veterinary'
  },
  {
    id: '3',
    name: 'Vacinação Múltipla',
    duration: 30,
    price: 120.00,
    category: 'veterinary'
  },
  {
    id: '4',
    name: 'Tosa Criativa',
    duration: 180,
    price: 85.00,
    category: 'grooming'
  },
  {
    id: '5',
    name: 'Adestramento Básico',
    duration: 60,
    price: 200.00,
    category: 'training'
  },
  {
    id: '6',
    name: 'Spa Relaxante',
    duration: 150,
    price: 95.00,
    category: 'grooming'
  }
];

// Dados mock dos pets do usuário
const userPets = [
  {
    id: '1',
    name: 'Rex',
    species: 'Cão',
    breed: 'Golden Retriever'
  },
  {
    id: '2',
    name: 'Mimi',
    species: 'Gato',
    breed: 'Persa'
  }
];

// Horários disponíveis
const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
];

interface AppointmentForm {
  serviceId: string;
  petId: string;
  date: string;
  time: string;
  notes: string;
}

export default function AppointmentPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [form, setForm] = useState<AppointmentForm>({
    serviceId: '',
    petId: '',
    date: '',
    time: '',
    notes: ''
  });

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

  const selectedService = availableServices.find(service => service.id === form.serviceId);
  const selectedPet = userPets.find(pet => pet.id === form.petId);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
    }
    return `${mins}min`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simular envio para o Firebase
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Resetar formulário após 3 segundos
    setTimeout(() => {
      setShowSuccess(false);
      setStep(1);
      setForm({
        serviceId: '',
        petId: '',
        date: '',
        time: '',
        notes: ''
      });
    }, 3000);
  };

  const canProceedToStep = (stepNumber: number) => {
    switch (stepNumber) {
      case 2:
        return form.serviceId !== '';
      case 3:
        return form.serviceId !== '' && form.petId !== '';
      case 4:
        return form.serviceId !== '' && form.petId !== '' && form.date !== '';
      default:
        return true;
    }
  };

  const isFormComplete = () => {
    return form.serviceId && form.petId && form.date && form.time;
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Agendamento Confirmado!</h1>
            <p className="text-gray-600 mb-6">
              Seu agendamento foi realizado com sucesso. Você receberá uma confirmação por email em breve.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Serviço:</span>
                  <span className="font-medium">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pet:</span>
                  <span className="font-medium">{selectedPet?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Data:</span>
                  <span className="font-medium">{formatDate(form.date)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Horário:</span>
                  <span className="font-medium">{form.time}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              Redirecionando para a página inicial...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Agendar Serviço</h1>
          <p className="text-xl text-gray-600">
            Escolha o melhor horário para cuidar do seu pet
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { number: 1, title: 'Serviço' },
              { number: 2, title: 'Pet' },
              { number: 3, title: 'Data' },
              { number: 4, title: 'Horário' },
              { number: 5, title: 'Confirmação' }
            ].map((stepItem, index) => (
              <div key={stepItem.number} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= stepItem.number
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step > stepItem.number ? (
                    <CheckCircleIcon className="w-6 h-6" />
                  ) : (
                    stepItem.number
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step >= stepItem.number ? 'text-purple-600' : 'text-gray-500'
                }`}>
                  {stepItem.title}
                </span>
                {index < 4 && (
                  <div className={`w-8 h-0.5 mx-4 ${
                    step > stepItem.number ? 'bg-purple-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Escolha o Serviço</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableServices.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setForm({...form, serviceId: service.id})}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      form.serviceId === service.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        {formatDuration(service.duration)}
                      </div>
                      <span className="font-bold text-purple-600">
                        R$ {service.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Pet */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Escolha o Pet</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userPets.map((pet) => (
                  <button
                    key={pet.id}
                    onClick={() => setForm({...form, petId: pet.id})}
                    className={`p-6 border-2 rounded-lg text-left transition-all ${
                      form.petId === pet.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                        {pet.species === 'Cão' ? '🐕' : '🐱'}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{pet.name}</h3>
                        <p className="text-gray-600">{pet.breed}</p>
                        <p className="text-sm text-gray-500">{pet.species}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Select Date */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Escolha a Data</h2>
              <div className="max-w-md mx-auto">
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({...form, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                />
                {form.date && (
                  <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                    <p className="text-purple-800 font-medium">
                      Data selecionada: {formatDate(form.date)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Select Time */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Escolha o Horário</h2>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setForm({...form, time})}
                    className={`p-3 border-2 rounded-lg font-medium transition-all ${
                      form.time === time
                        ? 'border-purple-500 bg-purple-500 text-white'
                        : 'border-gray-200 hover:border-purple-300 text-gray-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Confirmar Agendamento</h2>
              <div className="space-y-6">
                {/* Summary */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Resumo do Agendamento</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Serviço:</span>
                      <span className="font-medium">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pet:</span>
                      <span className="font-medium">{selectedPet?.name} ({selectedPet?.breed})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Data:</span>
                      <span className="font-medium">{formatDate(form.date)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Horário:</span>
                      <span className="font-medium">{form.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duração:</span>
                      <span className="font-medium">{formatDuration(selectedService?.duration || 0)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-3">
                      <span className="text-gray-900 font-semibold">Total:</span>
                      <span className="font-bold text-purple-600 text-lg">
                        R$ {selectedService?.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Observações (opcional)
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({...form, notes: e.target.value})}
                    rows={3}
                    placeholder="Alguma informação adicional sobre seu pet ou preferências..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Voltar
            </button>
            
            {step < 5 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceedToStep(step + 1)}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próximo
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isFormComplete() || isSubmitting}
                className="px-8 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Confirmando...</span>
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="w-5 h-5" />
                    <span>Confirmar Agendamento</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}