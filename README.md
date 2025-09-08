# Luna Pet App 🐾

Um aplicativo web moderno para gerenciamento de pets, serviços veterinários e produtos pet. Desenvolvido com Next.js 14, TypeScript, Tailwind CSS e Firebase.

## 🚀 Funcionalidades

### ✅ Implementadas
- **Autenticação de usuários** (login/registro com Firebase Auth)
- **Catálogo de produtos** com filtros, busca e carrinho de compras
- **Sistema de agendamento** de serviços veterinários
- **Gerenciamento de pets** com perfis completos, vacinações e histórico médico
- **Histórico de serviços** com avaliações e status de agendamentos
- **Interface responsiva** e moderna com Tailwind CSS
- **Navegação intuitiva** com header dinâmico

### 🔄 Em desenvolvimento
- Integração completa com Firebase Firestore
- Sistema de pagamentos
- Notificações push
- Chat em tempo real com veterinários

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Heroicons
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **Deploy**: Vercel
- **Gerenciamento de Estado**: React Context API

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta no Firebase
- Conta no Vercel (para deploy)

## 🚀 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/luna-pet-app.git
cd luna-pet-app
```

### 2. Instale as dependências
```bash
npm install
# ou
yarn install
```

### 3. Configure o Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
2. Ative Authentication (Email/Password)
3. Crie um banco Firestore
4. Configure Storage
5. Copie as configurações do Firebase

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=seu_app_id
```

### 5. Execute o projeto

```bash
npm run dev
# ou
yarn dev
```

O aplicativo estará disponível em [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
luna-pet-app/
├── src/
│   ├── app/                 # App Router (Next.js 14)
│   │   ├── agendamento/     # Página de agendamento
│   │   ├── contexts/        # Contextos React (Auth, etc.)
│   │   ├── login/           # Página de login
│   │   ├── perfil/          # Página de perfil do usuário
│   │   ├── produtos/        # Catálogo de produtos
│   │   ├── registro/        # Página de registro
│   │   ├── servicos/        # Página de serviços
│   │   ├── globals.css      # Estilos globais
│   │   ├── layout.tsx       # Layout principal
│   │   └── page.tsx         # Página inicial
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Cart.tsx         # Sistema de carrinho
│   │   ├── Header.tsx       # Cabeçalho da aplicação
│   │   ├── PetManager.tsx   # Gerenciamento de pets
│   │   └── ServiceHistory.tsx # Histórico de serviços
│   └── lib/                 # Utilitários e configurações
│       └── firebase.ts      # Configuração do Firebase
├── public/                  # Arquivos estáticos
├── .env.local              # Variáveis de ambiente (não commitado)
├── .gitignore              # Arquivos ignorados pelo Git
├── next.config.js          # Configuração do Next.js
├── package.json            # Dependências e scripts
├── tailwind.config.js      # Configuração do Tailwind
└── tsconfig.json           # Configuração do TypeScript
```

## 🎨 Componentes Principais

### AuthContext
Gerencia autenticação de usuários com Firebase Auth.

### PetManager
Componente completo para CRUD de pets com:
- Informações básicas (nome, espécie, raça, etc.)
- Histórico de vacinações
- Registros médicos
- Interface modal para edição

### ServiceHistory
Histórico completo de serviços com:
- Filtros por status e tipo
- Sistema de avaliações
- Cancelamento de agendamentos

### Cart
Sistema de carrinho com:
- Context API para estado global
- Sidebar responsiva
- Controles de quantidade

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório GitHub ao Vercel
2. Configure as variáveis de ambiente no painel da Vercel
3. O deploy será automático a cada push na branch main

### Comandos de Build

```bash
# Build de produção
npm run build

# Iniciar servidor de produção
npm start

# Linting
npm run lint
```

## 🧪 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm start` - Inicia servidor de produção
- `npm run lint` - Executa ESLint

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

Seu Nome - [@seu_twitter](https://twitter.com/seu_twitter) - email@exemplo.com

Link do Projeto: [https://github.com/seu-usuario/luna-pet-app](https://github.com/seu-usuario/luna-pet-app)

## 🙏 Agradecimentos

- [Next.js](https://nextjs.org/)
- [Firebase](https://firebase.google.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Heroicons](https://heroicons.com/)
- [Vercel](https://vercel.com/)

---

**Luna Pet App** - Cuidando do seu melhor amigo! 🐾❤️
