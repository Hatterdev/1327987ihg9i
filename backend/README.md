# FINTYH Stake Vault Backend

Backend Node.js para a plataforma FINTYH Stake Vault com integração Web3, controle de whitelist e pagamentos automáticos.

## 🚀 Funcionalidades

- **Controle de Acesso**: Verificação de carteiras autorizadas via whitelist JSON
- **Monitoramento de Depósitos**: Detecção automática de depósitos para a carteira da empresa
- **Pagamentos Automáticos**: Execução de pagamentos mensais no dia 10 de cada mês
- **Painel Admin**: Interface web para gerenciamento e controle da plataforma
- **Integração Web3**: Comunicação completa com blockchain
- **Sistema de Logs**: Registro detalhado de todas as operações

## 📋 Pré-requisitos

- Node.js 16+
- NPM ou Yarn
- Acesso a um provedor Web3 (Infura, Alchemy, etc.)
- Carteira Ethereum com chave privada

## 🛠️ Instalação

1. Clone o repositório e navegue para a pasta backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas configurações:
```env
PORT=3001
NODE_ENV=development
COMPANY_WALLET=0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7
COMPANY_PRIVATE_KEY=sua_chave_privada_aqui
WEB3_PROVIDER_URL=https://mainnet.infura.io/v3/sua_chave_infura
```

## 🚀 Execução

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm start
```

## 📡 Endpoints da API

### Autenticação
- `POST /api/auth/check-wallet` - Verificar se carteira está autorizada
- `GET /api/auth/profile/:walletAddress` - Obter perfil do usuário

### Depósitos
- `GET /api/deposits/company-wallet` - Obter endereço da carteira da empresa
- `GET /api/deposits/history/:walletAddress` - Histórico de depósitos
- `GET /api/deposits/status/:txHash` - Status de um depósito específico

### Staking
- `GET /api/staking/plans` - Obter planos de staking disponíveis
- `POST /api/staking/create` - Criar novo stake
- `GET /api/staking/wallet/:walletAddress` - Stakes de uma carteira
- `GET /api/staking/:stakeId` - Detalhes de um stake específico

### Admin (requer carteira da empresa)
- `GET /admin` - Painel administrativo
- `GET /admin/api/stats` - Estatísticas da plataforma
- `GET /admin/api/deposits` - Todos os depósitos
- `GET /admin/api/stakes` - Todos os stakes
- `POST /admin/api/trigger-payments` - Executar pagamentos manuais
- `GET /admin/api/export` - Exportar relatório completo

## 🔐 Segurança

- **Whitelist**: Apenas carteiras autorizadas podem interagir
- **Rate Limiting**: Proteção contra spam e ataques
- **Helmet**: Headers de segurança HTTP
- **CORS**: Configuração restritiva de origens
- **Logs**: Registro de todas as operações

## 📊 Estrutura de Dados

### Whitelist (`data/whitelist.json`)
```json
{
  "authorizedWallets": [
    {
      "name": "Nome do Usuário",
      "wallet": "0x...",
      "joinDate": "2024-01-15T00:00:00.000Z",
      "status": "active"
    }
  ]
}
```

### Depósitos (`data/deposits.json`)
```json
{
  "deposits": [
    {
      "id": "deposit_...",
      "walletAddress": "0x...",
      "amount": 250000,
      "currency": "FTC",
      "txHash": "0x...",
      "timestamp": "2024-01-15T10:30:00.000Z",
      "status": "confirmed"
    }
  ],
  "walletBalances": {
    "0x...": 250000
  }
}
```

### Stakes (`data/stakes.json`)
```json
{
  "stakes": [
    {
      "id": "stake_...",
      "walletAddress": "0x...",
      "amount": 250000,
      "plan": {...},
      "startDate": "2024-01-15T00:00:00.000Z",
      "endDate": "2025-01-15T00:00:00.000Z",
      "monthlyReward": 1250,
      "totalReward": 15000,
      "status": "active",
      "claimedRewards": 0,
      "paymentHistory": []
    }
  ]
}
```

## 🔄 Pagamentos Automáticos

O sistema executa pagamentos automáticos no dia 10 de cada mês às 10:00 AM. Os pagamentos são feitos para todos os stakes ativos usando a função multisender.

### Execução Manual
Acesse `/admin` com a carteira da empresa e clique em "Executar Pagamentos Mensais".

## 📝 Logs

Os logs são salvos em:
- `logs/error.log` - Apenas erros
- `logs/combined.log` - Todos os logs

## 🚨 Monitoramento

O sistema monitora automaticamente:
- Novos depósitos para a carteira da empresa
- Status das transações
- Execução de pagamentos
- Erros e exceções

## 🛡️ Carteira da Empresa

Endereço: `0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7`

Esta carteira:
- Recebe todos os depósitos
- Executa todos os pagamentos
- Tem acesso ao painel admin

## 📞 Suporte

Para suporte técnico, verifique os logs em `logs/` ou entre em contato com a equipe FINTYH.