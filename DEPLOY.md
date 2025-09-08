# 🚀 Guia de Deploy - Luna Pet App

Este guia fornece instruções detalhadas para fazer o deploy da aplicação Luna Pet App no Vercel.

## 📋 Pré-requisitos para Deploy

- [ ] Conta no GitHub
- [ ] Conta no Vercel
- [ ] Projeto Firebase configurado
- [ ] Repositório Git inicializado
- [ ] Código commitado no GitHub

## 🔧 Preparação do Projeto

### 1. Inicializar Git (se ainda não foi feito)

```bash
# Na pasta do projeto
git init
git add .
git commit -m "Initial commit: Luna Pet App"
```

### 2. Criar repositório no GitHub

1. Acesse [GitHub](https://github.com)
2. Clique em "New repository"
3. Nome: `luna-pet-app`
4. Descrição: "Aplicativo web para gerenciamento de pets e serviços veterinários"
5. Deixe como público ou privado (sua escolha)
6. **NÃO** inicialize com README (já temos um)
7. Clique em "Create repository"

### 3. Conectar repositório local ao GitHub

```bash
# Substitua 'seu-usuario' pelo seu username do GitHub
git remote add origin https://github.com/seu-usuario/luna-pet-app.git
git branch -M main
git push -u origin main
```

## 🌐 Deploy no Vercel

### Método 1: Via Dashboard Vercel (Recomendado)

1. **Acesse o Vercel**
   - Vá para [vercel.com](https://vercel.com)
   - Faça login com sua conta GitHub

2. **Importar Projeto**
   - Clique em "New Project"
   - Selecione seu repositório `luna-pet-app`
   - Clique em "Import"

3. **Configurar Projeto**
   - **Project Name**: `luna-pet-app`
   - **Framework Preset**: Next.js (detectado automaticamente)
   - **Root Directory**: `./` (padrão)
   - **Build Command**: `npm run build` (padrão)
   - **Output Directory**: `.next` (padrão)
   - **Install Command**: `npm install` (padrão)

4. **Configurar Variáveis de Ambiente**
   - Clique em "Environment Variables"
   - Adicione as seguintes variáveis:

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key_aqui
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=seu_app_id
   ```

5. **Deploy**
   - Clique em "Deploy"
   - Aguarde o processo de build e deploy
   - Sua aplicação estará disponível em uma URL como: `https://luna-pet-app-xxx.vercel.app`

### Método 2: Via Vercel CLI

```bash
# Instalar Vercel CLI globalmente
npm i -g vercel

# Fazer login
vercel login

# Deploy (na pasta do projeto)
vercel

# Seguir as instruções interativas
# Configurar variáveis de ambiente quando solicitado
```

## 🔐 Configuração do Firebase para Produção

### 1. Configurar Domínios Autorizados

1. Acesse o [Firebase Console](https://console.firebase.google.com)
2. Selecione seu projeto
3. Vá para **Authentication > Settings > Authorized domains**
4. Adicione seu domínio Vercel:
   ```
   luna-pet-app-xxx.vercel.app
   ```

### 2. Configurar CORS (se necessário)

Se usar Storage, configure CORS:

```bash
# Instalar Google Cloud SDK
# Depois executar:
gsutil cors set cors.json gs://seu-bucket-name
```

Arquivo `cors.json`:
```json
[
  {
    "origin": ["https://luna-pet-app-xxx.vercel.app"],
    "method": ["GET", "POST", "PUT", "DELETE"],
    "maxAgeSeconds": 3600
  }
]
```

## 🔄 Deploy Automático

Após a configuração inicial, o deploy será automático:

1. **Push para GitHub**:
   ```bash
   git add .
   git commit -m "Sua mensagem de commit"
   git push origin main
   ```

2. **Vercel detecta automaticamente** e faz o deploy

3. **Receba notificações** via email sobre o status do deploy

## 🛠️ Comandos Úteis

### Verificar Build Local
```bash
# Testar build de produção localmente
npm run build
npm start
```

### Logs do Vercel
```bash
# Ver logs em tempo real
vercel logs

# Ver logs de uma função específica
vercel logs --follow
```

### Gerenciar Deployments
```bash
# Listar deployments
vercel ls

# Promover um deployment específico
vercel promote [deployment-url]

# Remover um deployment
vercel rm [deployment-url]
```

## 🐛 Troubleshooting

### Problemas Comuns

1. **Build Falha**
   - Verifique se todas as dependências estão no `package.json`
   - Confirme que não há erros de TypeScript
   - Execute `npm run build` localmente primeiro

2. **Variáveis de Ambiente**
   - Certifique-se de que todas as variáveis começam com `NEXT_PUBLIC_`
   - Verifique se não há espaços extras nos valores
   - Redeploy após adicionar novas variáveis

3. **Firebase Connection Issues**
   - Verifique se o domínio está autorizado no Firebase
   - Confirme se as configurações do Firebase estão corretas
   - Teste as credenciais localmente primeiro

4. **404 em Rotas**
   - Verifique se está usando App Router corretamente
   - Confirme a estrutura de pastas em `src/app/`

### Logs e Debug

```bash
# Ver logs detalhados do build
vercel logs --follow

# Debug local com variáveis de produção
NODE_ENV=production npm run dev
```

## 📊 Monitoramento

### Analytics Vercel
- Acesse o dashboard do Vercel
- Vá para a aba "Analytics"
- Monitore performance e uso

### Configurar Alertas
1. Vá para "Settings > Notifications"
2. Configure alertas para:
   - Deploy failures
   - Performance issues
   - Usage limits

## 🔒 Segurança

### Variáveis Sensíveis
- **NUNCA** commite arquivos `.env*` no Git
- Use apenas variáveis `NEXT_PUBLIC_` para dados que podem ser expostos
- Para dados sensíveis, use API routes do Next.js

### Headers de Segurança
Adicione em `next.config.js`:

```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
}
```

## 🎯 Otimizações

### Performance
- Use `next/image` para otimização de imagens
- Implemente lazy loading
- Configure cache headers apropriados

### SEO
- Configure metadata em cada página
- Use `next/head` ou App Router metadata
- Implemente sitemap.xml

---

## ✅ Checklist Final

- [ ] Código commitado no GitHub
- [ ] Projeto importado no Vercel
- [ ] Variáveis de ambiente configuradas
- [ ] Firebase configurado para produção
- [ ] Deploy realizado com sucesso
- [ ] Aplicação testada em produção
- [ ] Domínio customizado configurado (opcional)
- [ ] Monitoramento ativado
- [ ] Backup das configurações documentado

**🎉 Parabéns! Sua aplicação Luna Pet App está no ar!**

---

*Para suporte adicional, consulte a [documentação oficial do Vercel](https://vercel.com/docs) ou [documentação do Next.js](https://nextjs.org/docs).*