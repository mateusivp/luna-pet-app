'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { useCart } from '@/components/Cart';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

// Dados mock dos produtos
const mockProducts = [
  {
    id: '1',
    name: 'Ração Premium Golden Cães Adultos',
    description: 'Ração super premium para cães adultos de todas as raças',
    price: 89.90,
    category: 'food',
    imageUrl: '/api/placeholder/300/300',
    stock: 15,
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Brinquedo Corda Dental',
    description: 'Brinquedo de corda que ajuda na limpeza dos dentes',
    price: 24.90,
    category: 'toys',
    imageUrl: '/api/placeholder/300/300',
    stock: 32,
    rating: 4.5,
    reviews: 67
  },
  {
    id: '3',
    name: 'Coleira Ajustável Premium',
    description: 'Coleira resistente e confortável para cães de todos os tamanhos',
    price: 45.90,
    category: 'accessories',
    imageUrl: '/api/placeholder/300/300',
    stock: 8,
    rating: 4.7,
    reviews: 89
  },
  {
    id: '4',
    name: 'Shampoo Hipoalergênico',
    description: 'Shampoo especial para pets com pele sensível',
    price: 32.90,
    category: 'hygiene',
    imageUrl: '/api/placeholder/300/300',
    stock: 20,
    rating: 4.6,
    reviews: 45
  },
  {
    id: '5',
    name: 'Ração Gatos Filhotes',
    description: 'Ração especialmente formulada para gatos filhotes',
    price: 67.90,
    category: 'food',
    imageUrl: '/api/placeholder/300/300',
    stock: 12,
    rating: 4.9,
    reviews: 156
  },
  {
    id: '6',
    name: 'Bola Interativa LED',
    description: 'Bola com luzes LED que se acende com o movimento',
    price: 39.90,
    category: 'toys',
    imageUrl: '/api/placeholder/300/300',
    stock: 25,
    rating: 4.4,
    reviews: 78
  }
];

const categories = [
  { id: 'all', name: 'Todos', icon: '🏪' },
  { id: 'food', name: 'Alimentação', icon: '🍖' },
  { id: 'toys', name: 'Brinquedos', icon: '🎾' },
  { id: 'accessories', name: 'Acessórios', icon: '🦴' },
  { id: 'hygiene', name: 'Higiene', icon: '🛁' },
  { id: 'medicine', name: 'Medicamentos', icon: '💊' }
];

export default function ProductsPage() {
  const { addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);

  // Filtrar e ordenar produtos
  const filteredProducts = mockProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Categoria';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Produtos</h1>
          <p className="text-gray-600">Encontre tudo que seu pet precisa</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex justify-between items-center">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <FunnelIcon className="w-5 h-5" />
              <span>Filtros</span>
            </button>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="name">Ordenar por Nome</option>
              <option value="price-low">Menor Preço</option>
              <option value="price-high">Maior Preço</option>
              <option value="rating">Melhor Avaliação</option>
            </select>
          </div>

          {/* Categories Filter */}
          {showFilters && (
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Categorias</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex flex-col items-center p-3 rounded-lg border transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-purple-100 border-purple-500 text-purple-700'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-2xl mb-1">{category.icon}</span>
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
            {selectedCategory !== 'all' && ` em ${getCategoryName(selectedCategory)}`}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              {/* Product Image */}
              <div className="aspect-square bg-gray-200 relative">
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                  {product.category === 'food' && '🍖'}
                  {product.category === 'toys' && '🎾'}
                  {product.category === 'accessories' && '🦴'}
                  {product.category === 'hygiene' && '🛁'}
                  {product.category === 'medicine' && '💊'}
                </div>
                {product.stock <= 10 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    Últimas unidades
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price and Stock */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-purple-600">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="text-sm text-gray-500">
                    {product.stock} em estoque
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button 
                  onClick={() => addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    imageUrl: product.imageUrl
                  })}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
                >
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhum produto encontrado</h3>
            <p className="text-gray-600 mb-4">Tente ajustar os filtros ou termos de busca</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}