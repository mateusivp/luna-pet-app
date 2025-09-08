import Link from 'next/link';
import Header from '@/components/Header';
import { 
  ShoppingBagIcon, 
  CalendarIcon, 
  HeartIcon,
  StarIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const services = [
    {
      name: 'Banho e Tosa',
      description: 'Cuidados completos de higiene e beleza para seu pet',
      icon: '🛁',
      price: 'A partir de R$ 35'
    },
    {
      name: 'Consulta Veterinária',
      description: 'Atendimento médico especializado',
      icon: '🩺',
      price: 'A partir de R$ 80'
    },
    {
      name: 'Vacinação',
      description: 'Mantenha a saúde do seu pet em dia',
      icon: '💉',
      price: 'A partir de R$ 45'
    },
    {
      name: 'Hotel Pet',
      description: 'Hospedagem com todo carinho e cuidado',
      icon: '🏨',
      price: 'A partir de R$ 60/dia'
    }
  ];

  const features = [
    {
      name: 'Produtos de Qualidade',
      description: 'Rações premium, brinquedos e acessórios das melhores marcas',
      icon: ShoppingBagIcon
    },
    {
      name: 'Agendamento Online',
      description: 'Agende serviços de forma rápida e prática pelo app',
      icon: CalendarIcon
    },
    {
      name: 'Cuidado Especializado',
      description: 'Profissionais qualificados e apaixonados por animais',
      icon: HeartIcon
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bem-vindo ao <span className="text-yellow-300">Luna Pet</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              O melhor cuidado para seu melhor amigo. Produtos, serviços e muito amor em um só lugar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/produtos"
                className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Ver Produtos
              </Link>
              <Link
                href="/servicos"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors"
              >
                Agendar Serviço
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher o Luna Pet?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Oferecemos tudo que seu pet precisa com a qualidade e carinho que ele merece
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.name}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-600">
              Cuidados completos para a saúde e bem-estar do seu pet
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-purple-600 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/servicos"
              className="bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors"
            >
              Ver Todos os Serviços
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Entre em Contato
            </h2>
            <p className="text-xl text-gray-300">
              Estamos aqui para cuidar do seu pet com todo amor e carinho
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <PhoneIcon className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Telefone</h3>
              <p className="text-gray-300">(11) 9999-9999</p>
            </div>
            
            <div className="flex flex-col items-center">
              <MapPinIcon className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Endereço</h3>
              <p className="text-gray-300">Rua dos Pets, 123<br />São Paulo - SP</p>
            </div>
            
            <div className="flex flex-col items-center">
              <ClockIcon className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Horário</h3>
              <p className="text-gray-300">Seg-Sex: 8h às 18h<br />Sáb: 8h às 16h</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">🐾</span>
            </div>
            <span className="text-xl font-bold">Luna Pet</span>
          </div>
          <p className="text-gray-400">
            © 2024 Luna Pet Shop. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
