# FINTYH Stake Vault - Sistema Completo

Sistema completo de staking FTC com frontend React e backend Node.js, pronto para produção.

## 🚀 **Funcionalidades**

### **Frontend (React + TypeScript)**
- ✅ Conexão com MetaMask/Web3
- ✅ Sistema de autenticação por whitelist
- ✅ Dashboard completo com dados reais
- ✅ Criação de stakes com validações
- ✅ Visualização de depósitos e saldo
- ✅ Exportação de relatórios
- ✅ Interface responsiva e moderna

### **Backend (Node.js + Express)**
- ✅ API RESTful completa
- ✅ Integração Web3 para monitoramento
- ✅ Sistema de whitelist
- ✅ Pagamentos automáticos mensais
- ✅ Painel administrativo
- ✅ Logs e monitoramento

## 🛠️ **Tecnologias Utilizadas**

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- Web3.js
- Axios
- Lucide React (ícones)

### Backend
- Node.js + Express
- Web3.js
- Winston (logs)
- Node-cron (agendamento)
- Helmet (segurança)
- CORS

## 📦 **Instalação e Configuração**

### **1. Clone o Repositório**
```bash
git clone <repository-url>
cd fintyh-stake-vault
```

### **2. Configurar Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edite o .env com suas configurações
npm run dev
```

### **3. Configurar Frontend**
```bash
cd ../
npm install
cp .env.example .env
# Edite o .env com suas configurações
npm run dev
```

## 🔧 **Configuração de Produção**

### **Variáveis de Ambiente - Backend**
```env
NODE_ENV=production
PORT=3001
COMPANY_WALLET=0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7
COMPANY_PRIVATE_KEY=sua_chave_privada
WEB3_PROVIDER_URL=https://mainnet.infura.io/v3/seu_projeto_id
API_KEY=sua_api_key_segura
CORS_ORIGINS=https://seu-dominio.com
```

### **Variáveis de Ambiente - Frontend**
```env
VITE_NODE_ENV=production
VITE_API_URL=https://seu-backend.com
VITE_API_KEY=sua_api_key_segura
VITE_COMPANY_WALLET=0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7
```

## 🚀 **Deploy**

### **Frontend (Netlify)**
```bash
npm run build:prod
# Deploy automático via Git ou CLI
netlify deploy --prod --dir dist
```

### **Backend (Render/Railway/Heroku)**
```bash
# Configure as variáveis de ambiente na plataforma
# Deploy automático via Git
```

## 🔐 **Segurança**

- **Whitelist**: Apenas carteiras autorizadas
- **API Key**: Proteção da API em produção
- **Rate Limiting**: Proteção contra spam
- **CORS**: Configuração restritiva
- **Helmet**: Headers de segurança
- **Validações**: Entrada de dados sanitizada

## 📊 **Estrutura do Sistema**

### **Fluxo de Funcionamento**
1. **Usuário conecta carteira** → Verificação na whitelist
2. **Faz depósito** → Para carteira da empresa
3. **Cria stake** → Escolhe plano e valor
4. **Recebe rendimentos** → Automaticamente dia 10 de cada mês
5. **Acompanha progresso** → Dashboard em tempo real

### **Planos de Staking**
- **Stake Rocket**: 12 meses, 6% APY (0,5% mensal)
- **Stake Vault**: 36 meses, 9,6% APY (0,8% mensal)  
- **Stake Multiverse**: 60 meses, 14,4% APY (1,2% mensal)

## 🛡️ **Administração**

### **Painel Admin**
Acesse `/admin` com a carteira da empresa para:
- Ver estatísticas da plataforma
- Monitorar depósitos e stakes
- Executar pagamentos manuais
- Exportar relatórios completos

### **Gerenciamento de Whitelist**
Edite `backend/data/whitelist.json` para adicionar/remover carteiras autorizadas.

## 📞 **Suporte**

- **Logs**: Verifique `backend/logs/` para debugging
- **Monitoramento**: Dashboard admin para acompanhamento
- **Backup**: Dados salvos em arquivos JSON

## 🔄 **Atualizações**

Para atualizar o sistema:
1. Faça backup dos dados (`backend/data/`)
2. Atualize o código
3. Reinicie os serviços
4. Verifique logs para confirmar funcionamento

---

**FINTYH Stake Vault** - Sistema completo e seguro para staking FTC 🚀