'use client';

import { useState } from 'react';
import { 
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  StarIcon,
  ChatBubbleLeftIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

interface ServiceAppointment {
  id: string;
  petId: string;
  petName: string;
  serviceName: string;
  serviceType: 'Banho' | 'Tosa' | 'Consulta' | 'Vacinação' | 'Cirurgia' | 'Emergência';
  date: string;
  time: string;
  status: 'Agendado' | 'Em Andamento' | 'Concluído' | 'Cancelado';
  veterinarian?: string;
  price: number;
  notes?: string;
  rating?: number;
  review?: string;
  photos?: string[];
}

interface ServiceHistoryProps {
  appointments: ServiceAppointment[];
  onRateService: (appointmentId: string, rating: number, review: string) => void;
  onCancelAppointment: (appointmentId: string) => void;
}

export default function ServiceHistory({ appointments, onRateService, onCancelAppointment }: ServiceHistoryProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [showRatingModal, setShowRatingModal] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  const filteredAppointments = appointments.filter(appointment => {
    const statusMatch = filterStatus === 'all' || appointment.status === filterStatus;
    const typeMatch = filterType === 'all' || appointment.serviceType === filterType;
    return statusMatch && typeMatch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Agendado':
        return <CalendarIcon className="w-5 h-5 text-blue-500" />;
      case 'Em Andamento':
        return <ClockIcon className="w-5 h-5 text-yellow-500" />;
      case 'Concluído':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'Cancelado':
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
      default:
        return <ExclamationTriangleIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Agendado':
        return 'bg-blue-100 text-blue-800';
      case 'Em Andamento':
        return 'bg-yellow-100 text-yellow-800';
      case 'Concluído':
        return 'bg-green-100 text-green-800';
      case 'Cancelado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRatingSubmit = (appointmentId: string) => {
    onRateService(appointmentId, rating, review);
    setShowRatingModal(null);
    setRating(5);
    setReview('');
  };

  const renderStars = (currentRating: number, interactive: boolean = false, onStarClick?: (rating: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const Icon = star <= currentRating ? StarSolidIcon : StarIcon;
          return (
            <button
              key={star}
              type="button"
              onClick={() => interactive && onStarClick && onStarClick(star)}
              className={`w-5 h-5 ${interactive ? 'hover:text-yellow-400 cursor-pointer' : ''} ${
                star <= currentRating ? 'text-yellow-400' : 'text-gray-300'
              }`}
              disabled={!interactive}
            >
              <Icon className="w-full h-full" />
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h2 className="text-2xl font-bold text-gray-900">Histórico de Serviços</h2>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <FunnelIcon className="w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="all">Todos os Status</option>
              <option value="Agendado">Agendado</option>
              <option value="Em Andamento">Em Andamento</option>
              <option value="Concluído">Concluído</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
          >
            <option value="all">Todos os Serviços</option>
            <option value="Banho">Banho</option>
            <option value="Tosa">Tosa</option>
            <option value="Consulta">Consulta</option>
            <option value="Vacinação">Vacinação</option>
            <option value="Cirurgia">Cirurgia</option>
            <option value="Emergência">Emergência</option>
          </select>
        </div>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <div className="text-center py-12">
          <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum serviço encontrado</h3>
          <p className="text-gray-600">Não há serviços que correspondam aos filtros selecionados</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {appointment.serviceType === 'Banho' ? '🛁' : 
                     appointment.serviceType === 'Tosa' ? '✂️' :
                     appointment.serviceType === 'Consulta' ? '🩺' :
                     appointment.serviceType === 'Vacinação' ? '💉' :
                     appointment.serviceType === 'Cirurgia' ? '🏥' : '🚨'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{appointment.serviceName}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-1">Pet: {appointment.petName}</p>
                    <p className="text-gray-600 mb-1">Tipo: {appointment.serviceType}</p>
                    {appointment.veterinarian && (
                      <p className="text-gray-600 mb-1">Profissional: {appointment.veterinarian}</p>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-2">
                    {getStatusIcon(appointment.status)}
                    <span className="text-2xl font-bold text-purple-600">{formatPrice(appointment.price)}</span>
                  </div>
                  <p className="text-sm text-gray-500">{formatDate(appointment.date)} às {appointment.time}</p>
                </div>
              </div>

              {appointment.notes && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">{appointment.notes}</p>
                </div>
              )}

              {/* Rating and Review */}
              {appointment.status === 'Concluído' && (
                <div className="border-t border-gray-200 pt-4">
                  {appointment.rating ? (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700">Sua avaliação:</span>
                        {renderStars(appointment.rating)}
                      </div>
                      {appointment.review && (
                        <p className="text-sm text-gray-600 italic">"{appointment.review}"</p>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowRatingModal(appointment.id)}
                      className="flex items-center space-x-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors"
                    >
                      <StarIcon className="w-4 h-4" />
                      <span>Avaliar Serviço</span>
                    </button>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              {appointment.status === 'Agendado' && (
                <div className="border-t border-gray-200 pt-4 flex justify-end space-x-3">
                  <button
                    onClick={() => onCancelAppointment(appointment.id)}
                    className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                    Reagendar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Avaliar Serviço</h3>
                <button
                  onClick={() => {
                    setShowRatingModal(null);
                    setRating(5);
                    setReview('');
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Sua avaliação:</label>
                  <div className="flex justify-center">
                    {renderStars(rating, true, setRating)}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comentário (opcional):</label>
                  <textarea
                    rows={4}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Conte-nos sobre sua experiência..."
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowRatingModal(null);
                    setRating(5);
                    setReview('');
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleRatingSubmit(showRatingModal)}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Enviar Avaliação
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}