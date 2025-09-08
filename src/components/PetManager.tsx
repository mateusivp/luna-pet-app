'use client';

import { useState } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  XMarkIcon,
  HeartIcon,
  CalendarIcon,
  ScaleIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Pet {
  id: string;
  name: string;
  species: 'Cão' | 'Gato' | 'Outro';
  breed: string;
  age: number;
  weight: number;
  gender: 'Macho' | 'Fêmea';
  color: string;
  birthDate: string;
  microchip?: string;
  notes?: string;
  vaccinations: Vaccination[];
  medicalHistory: MedicalRecord[];
}

interface Vaccination {
  id: string;
  name: string;
  date: string;
  nextDue: string;
  veterinarian: string;
}

interface MedicalRecord {
  id: string;
  date: string;
  type: 'Consulta' | 'Exame' | 'Cirurgia' | 'Emergência';
  description: string;
  veterinarian: string;
  medications?: string[];
  notes?: string;
}

interface PetManagerProps {
  pets: Pet[];
  onAddPet: (pet: Omit<Pet, 'id'>) => void;
  onUpdatePet: (id: string, pet: Partial<Pet>) => void;
  onDeletePet: (id: string) => void;
}

export default function PetManager({ pets, onAddPet, onUpdatePet, onDeletePet }: PetManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPet, setEditingPet] = useState<string | null>(null);
  const [selectedPet, setSelectedPet] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'info' | 'vaccinations' | 'medical'>('info');
  
  const [formData, setFormData] = useState<Omit<Pet, 'id'>>({
    name: '',
    species: 'Cão',
    breed: '',
    age: 0,
    weight: 0,
    gender: 'Macho',
    color: '',
    birthDate: '',
    microchip: '',
    notes: '',
    vaccinations: [],
    medicalHistory: []
  });

  const resetForm = () => {
    setFormData({
      name: '',
      species: 'Cão',
      breed: '',
      age: 0,
      weight: 0,
      gender: 'Macho',
      color: '',
      birthDate: '',
      microchip: '',
      notes: '',
      vaccinations: [],
      medicalHistory: []
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPet) {
      onUpdatePet(editingPet, formData);
      setEditingPet(null);
    } else {
      onAddPet(formData);
      setShowAddForm(false);
    }
    resetForm();
  };

  const handleEdit = (pet: Pet) => {
    setFormData(pet);
    setEditingPet(pet.id);
    setShowAddForm(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    const age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      return age - 1;
    }
    return age;
  };

  const selectedPetData = pets.find(pet => pet.id === selectedPet);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Meus Pets</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Adicionar Pet</span>
        </button>
      </div>

      {/* Pets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <div key={pet.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                  {pet.species === 'Cão' ? '🐕' : pet.species === 'Gato' ? '🐱' : '🐾'}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
                  <p className="text-gray-600">{pet.breed}</p>
                  <p className="text-sm text-gray-500">{pet.species} • {pet.gender}</p>
                </div>
              </div>
              <HeartSolidIcon className="w-6 h-6 text-red-500" />
            </div>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Idade:</span>
                <span className="font-medium">{pet.age} anos</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Peso:</span>
                <span className="font-medium">{pet.weight}kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Cor:</span>
                <span className="font-medium">{pet.color}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedPet(pet.id)}
                className="flex-1 bg-purple-100 text-purple-700 py-2 px-3 rounded-lg hover:bg-purple-200 transition-colors text-sm font-medium"
              >
                Ver Detalhes
              </button>
              <button
                onClick={() => handleEdit(pet)}
                className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                <PencilIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDeletePet(pet.id)}
                className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Pet Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingPet ? 'Editar Pet' : 'Adicionar Novo Pet'}
              </h3>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setEditingPet(null);
                  resetForm();
                }}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nome *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Espécie *</label>
                  <select
                    required
                    value={formData.species}
                    onChange={(e) => setFormData({...formData, species: e.target.value as 'Cão' | 'Gato' | 'Outro'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Cão">Cão</option>
                    <option value="Gato">Gato</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Raça *</label>
                  <input
                    type="text"
                    required
                    value={formData.breed}
                    onChange={(e) => setFormData({...formData, breed: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gênero *</label>
                  <select
                    required
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value as 'Macho' | 'Fêmea'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Macho">Macho</option>
                    <option value="Fêmea">Fêmea</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Data de Nascimento *</label>
                  <input
                    type="date"
                    required
                    value={formData.birthDate}
                    onChange={(e) => {
                      const age = calculateAge(e.target.value);
                      setFormData({...formData, birthDate: e.target.value, age});
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Peso (kg) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: parseFloat(e.target.value) || 0})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cor *</label>
                  <input
                    type="text"
                    required
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Microchip</label>
                  <input
                    type="text"
                    value={formData.microchip}
                    onChange={(e) => setFormData({...formData, microchip: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Observações</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Informações adicionais sobre o pet..."
                />
              </div>

              <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingPet(null);
                    resetForm();
                  }}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingPet ? 'Salvar Alterações' : 'Adicionar Pet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pet Details Modal */}
      {selectedPet && selectedPetData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-3xl">
                  {selectedPetData.species === 'Cão' ? '🐕' : selectedPetData.species === 'Gato' ? '🐱' : '🐾'}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedPetData.name}</h3>
                  <p className="text-gray-600">{selectedPetData.breed} • {selectedPetData.species}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPet(null)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: 'info', name: 'Informações', icon: HeartIcon },
                  { id: 'vaccinations', name: 'Vacinações', icon: CalendarIcon },
                  { id: 'medical', name: 'Histórico Médico', icon: ScaleIcon }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as 'info' | 'vaccinations' | 'medical')}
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

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'info' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-500">Idade</label>
                      <p className="text-lg font-semibold text-gray-900">{selectedPetData.age} anos</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">Peso</label>
                      <p className="text-lg font-semibold text-gray-900">{selectedPetData.weight}kg</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">Gênero</label>
                      <p className="text-lg font-semibold text-gray-900">{selectedPetData.gender}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">Cor</label>
                      <p className="text-lg font-semibold text-gray-900">{selectedPetData.color}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-500">Data de Nascimento</label>
                      <p className="text-lg font-semibold text-gray-900">{formatDate(selectedPetData.birthDate)}</p>
                    </div>
                    {selectedPetData.microchip && (
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Microchip</label>
                        <p className="text-lg font-semibold text-gray-900">{selectedPetData.microchip}</p>
                      </div>
                    )}
                    {selectedPetData.notes && (
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Observações</label>
                        <p className="text-gray-900">{selectedPetData.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'vaccinations' && (
                <div>
                  {selectedPetData.vaccinations.length === 0 ? (
                    <div className="text-center py-12">
                      <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma vacinação registrada</h3>
                      <p className="text-gray-600">Adicione as vacinações do seu pet para manter o histórico atualizado</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedPetData.vaccinations.map((vaccination) => (
                        <div key={vaccination.id} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{vaccination.name}</h4>
                            <span className="text-sm text-green-600 font-medium">✓ Aplicada</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                            <div>
                              <span className="font-medium">Data:</span> {formatDate(vaccination.date)}
                            </div>
                            <div>
                              <span className="font-medium">Próxima:</span> {formatDate(vaccination.nextDue)}
                            </div>
                            <div>
                              <span className="font-medium">Veterinário:</span> {vaccination.veterinarian}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'medical' && (
                <div>
                  {selectedPetData.medicalHistory.length === 0 ? (
                    <div className="text-center py-12">
                      <ScaleIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum registro médico</h3>
                      <p className="text-gray-600">O histórico médico do seu pet aparecerá aqui</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedPetData.medicalHistory.map((record) => (
                        <div key={record.id} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{record.type}</h4>
                            <span className="text-sm text-gray-500">{formatDate(record.date)}</span>
                          </div>
                          <p className="text-gray-700 mb-2">{record.description}</p>
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Veterinário:</span> {record.veterinarian}
                          </div>
                          {record.medications && record.medications.length > 0 && (
                            <div className="mt-2">
                              <span className="text-sm font-medium text-gray-600">Medicamentos:</span>
                              <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                                {record.medications.map((med, index) => (
                                  <li key={index}>{med}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {record.notes && (
                            <div className="mt-2">
                              <span className="text-sm font-medium text-gray-600">Observações:</span>
                              <p className="text-sm text-gray-600 mt-1">{record.notes}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}