# ⚙️ FINTYH Stake Vault - Configuração Técnica Detalhada

## 🔧 **CONFIGURAÇÃO DO SERVIDOR**

### **1. Variáveis de Ambiente - Backend**

**Arquivo**: `backend/.env`

```env
# Configuração do Servidor
NODE_ENV=production
PORT=3001

# Carteira da Empresa
COMPANY_WALLET=0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7
COMPANY_PRIVATE_KEY=SUA_CHAVE_PRIVADA_AQUI

# Configuração Web3
WEB3_PROVIDER_URL=https://mainnet.infura.io/v3/SEU_PROJETO_INFURA
CHAIN_ID=1

# Segurança
API_KEY=SUA_API_KEY_SEGURA_AQUI
CORS_ORIGINS=https://vermillion-travesseiro-3167fb.netlify.app

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=50
```

### **2. Variáveis de Ambiente - Frontend**

**Arquivo**: `.env`

```env
# Configuração da API
VITE_API_URL=https://fintyh-backend.onrender.com
VITE_API_KEY=SUA_API_KEY_SEGURA_AQUI

# Ambiente
VITE_NODE_ENV=production

# Carteira da Empresa (para exibição)
VITE_COMPANY_WALLET=0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7
```

---

## 📊 **ESTRUTURA DOS DADOS**

### **1. Whitelist (`backend/data/whitelist.json`)**

```json
{
  "authorizedWallets": [
    {
      "name": "João Silva",
      "wallet": "0x1234567890123456789012345678901234567890",
      "joinDate": "2024-01-15T00:00:00.000Z",
      "status": "active"
    }
  ],
  "lastUpdated": "2024-12-20T00:00:00.000Z",
  "totalWallets": 1,
  "maxWallets": 70
}
```

### **2. Depósitos (`backend/data/deposits.json`)**

```json
{
  "deposits": [
    {
      "id": "deposit_1703001234567_abc123",
      "walletAddress": "0x1234567890123456789012345678901234567890",
      "amount": 250000,
      "currency": "FTC",
      "txHash": "0xabcdef1234567890abcdef1234567890abcdef12",
      "blockNumber": 18500000,
      "timestamp": "2024-01-15T10:30:00.000Z",
      "status": "confirmed"
    }
  ],
  "walletBalances": {
    "0x1234567890123456789012345678901234567890": 250000
  },
  "totalDeposits": 250000,
  "lastUpdated": "2024-01-15T10:30:00.000Z"
}
```

### **3. Stakes (`backend/data/stakes.json`)**

```json
{
  "stakes": [
    {
      "id": "stake_1703001234567_xyz789",
      "walletAddress": "0x1234567890123456789012345678901234567890",
      "amount": 250000,
      "currency": "FTC",
      "rewardCurrency": "FTC",
      "plan": {
        "id": "stake-rocket",
        "name": "Stake Rocket",
        "duration": "12 meses",
        "durationMonths": 12,
        "rewards": "6% APY",
        "monthlyRate": 0.005
      },
      "startDate": "2024-01-15T00:00:00.000Z",
      "endDate": "2025-01-15T00:00:00.000Z",
      "monthlyReward": 1250,
      "totalReward": 15000,
      "status": "active",
      "claimedRewards": 0,
      "paymentHistory": [],
      "createdAt": "2024-01-15T00:00:00.000Z"
    }
  ],
  "plans": [
    {
      "id": "stake-rocket",
      "name": "Stake Rocket",
      "duration": "12 meses",
      "durationMonths": 12,
      "rewards": "6% APY",
      "monthlyRate": 0.005,
      "description": "Seu primeiro passo para decolar. Entrada rápida, retorno seguro.",
      "minAmount": 200000,
      "maxAmount": 500000
    },
    {
      "id": "stake-vault",
      "name": "Stake Vault",
      "duration": "36 meses",
      "durationMonths": 36,
      "rewards": "9.6% APY",
      "monthlyRate": 0.008,
      "description": "Trave seus tokens com inteligência. Proteção + crescimento.",
      "minAmount": 200000,
      "maxAmount": 500000
    },
    {
      "id": "stake-multiverse",
      "name": "Stake Multiverse",
      "duration": "60 meses",
      "durationMonths": 60,
      "rewards": "14.4% APY",
      "monthlyRate": 0.012,
      "description": "Para os visionários do longo prazo. Um universo de recompensas.",
      "minAmount": 200000,
      "maxAmount": 500000
    }
  ],
  "lastUpdated": "2024-01-15T00:00:00.000Z"
}
```

---

## 🔄 **ALTERAÇÃO DE PORCENTAGENS - PASSO A PASSO**

### **Cenário 1: Alterar APY do Stake Rocket de 6% para 8%**

1. **Acesse o arquivo**: `backend/data/stakes.json`

2. **Localize o plano**:
```json
{
  "id": "stake-rocket",
  "name": "Stake Rocket",
  "duration": "12 meses",
  "durationMonths": 12,
  "rewards": "6% APY",        // ← Alterar
  "monthlyRate": 0.005,       // ← Alterar
  // ... resto do objeto
}
```

3. **Calcule a nova taxa mensal**:
   - APY desejado: 8%
   - Taxa mensal: 8% ÷ 12 = 0.67% = 0.0067

4. **Faça as alterações**:
```json
{
  "id": "stake-rocket",
  "name": "Stake Rocket",
  "duration": "12 meses",
  "durationMonths": 12,
  "rewards": "8% APY",        // ← Novo valor
  "monthlyRate": 0.0067,      // ← Novo valor
  // ... resto do objeto
}
```

5. **Salve o arquivo**

6. **Reinicie o servidor backend**

### **Cenário 2: Criar Novo Plano de 24 meses com 10% APY**

1. **Adicione ao array de plans**:
```json
{
  "id": "stake-premium",
  "name": "Stake Premium",
  "duration": "24 meses",
  "durationMonths": 24,
  "rewards": "10% APY",
  "monthlyRate": 0.0083,      // 10% ÷ 12 = 0.83%
  "description": "Plano premium com rendimento otimizado.",
  "minAmount": 300000,
  "maxAmount": 1000000
}
```

### **Tabela de Conversão APY → Taxa Mensal**

| APY | Taxa Mensal | Valor Sistema | Exemplo 100k FTC |
|-----|-------------|---------------|-------------------|
| 5%  | 0.42%       | 0.0042        | 420 FTC/mês      |
| 6%  | 0.50%       | 0.005         | 500 FTC/mês      |
| 7%  | 0.58%       | 0.0058        | 580 FTC/mês      |
| 8%  | 0.67%       | 0.0067        | 670 FTC/mês      |
| 9%  | 0.75%       | 0.0075        | 750 FTC/mês      |
| 10% | 0.83%       | 0.0083        | 830 FTC/mês      |
| 12% | 1.00%       | 0.01          | 1000 FTC/mês     |
| 15% | 1.25%       | 0.0125        | 1250 FTC/mês     |
| 18% | 1.50%       | 0.015         | 1500 FTC/mês     |
| 20% | 1.67%       | 0.0167        | 1670 FTC/mês     |

---

## 💰 **CONFIGURAÇÃO DE PAGAMENTOS**

### **1. Pagamentos Automáticos**

**Arquivo**: `backend/services/paymentScheduler.js`

```javascript
// Agendamento para dia 10 de cada mês às 10:00 AM
cron.schedule('0 10 10 * *', async () => {
  logger.info('Starting monthly payment process...');
  try {
    await this.processMonthlyPayments();
  } catch (error) {
    logger.error('Error in monthly payment process:', error);
  }
});
```

### **2. Alterar Data/Hora dos Pagamentos**

Para alterar para dia 15 às 14:00:
```javascript
// Formato: minuto hora dia mês dia-da-semana
cron.schedule('0 14 15 * *', async () => {
  // ... código dos pagamentos
});
```

### **3. Configuração da Carteira de Pagamentos**

**No arquivo**: `backend/.env`
```env
COMPANY_WALLET=0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7
COMPANY_PRIVATE_KEY=SUA_CHAVE_PRIVADA_AQUI
```

**⚠️ IMPORTANTE**: Mantenha sempre saldo suficiente na carteira para pagamentos!

---

## 🔍 **MONITORAMENTO E LOGS**

### **1. Estrutura de Logs**

```bash
backend/logs/
├── combined.log    # Todos os logs
├── error.log       # Apenas erros
└── access.log      # Logs de acesso (opcional)
```

### **2. Tipos de Log Importantes**

#### **Pagamentos Executados:**
```
2024-01-10T10:00:00.000Z [INFO]: Starting monthly payment process...
2024-01-10T10:00:05.000Z [INFO]: Processing 15 monthly payments
2024-01-10T10:00:30.000Z [INFO]: Monthly payments completed: 14 successful, 1 failed
```

#### **Novos Depósitos:**
```
2024-01-15T14:30:00.000Z [INFO]: Processed deposit: 250000 FTC from 0x1234...
```

#### **Erros de Pagamento:**
```
2024-01-10T10:00:15.000Z [ERROR]: Failed to send to 0x1234...: insufficient funds
```

### **3. Monitoramento de Performance**

#### **Métricas Importantes:**
- **Tempo de resposta** da API
- **Taxa de sucesso** dos pagamentos
- **Número de usuários** ativos
- **Volume total** de stakes

---

## 🛠️ **MANUTENÇÃO PREVENTIVA**

### **1. Checklist Semanal**

- [ ] Verificar logs de erro
- [ ] Confirmar funcionamento dos pagamentos automáticos
- [ ] Verificar saldo da carteira da empresa
- [ ] Backup dos arquivos de dados
- [ ] Monitorar performance da API

### **2. Checklist Mensal**

- [ ] Auditoria completa dos pagamentos
- [ ] Verificação de todos os stakes ativos
- [ ] Limpeza de logs antigos
- [ ] Atualização de dependências (se necessário)
- [ ] Relatório de performance

### **3. Backup Automatizado**

**Script de backup** (executar diariamente):
```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
mkdir -p backups/$DATE
cp backend/data/*.json backups/$DATE/
tar -czf backups/backup_$DATE.tar.gz backups/$DATE/
```

---

## 🚨 **TROUBLESHOOTING AVANÇADO**

### **1. Problemas de Pagamento**

#### **Sintoma**: Pagamentos falhando
**Possíveis Causas**:
- Saldo insuficiente na carteira
- Chave privada incorreta
- Problemas de conectividade Web3
- Gas price muito baixo

**Solução**:
1. Verificar saldo: `GET /admin/api/stats`
2. Testar chave privada no console
3. Verificar logs de erro
4. Executar pagamento manual via admin

### **2. Problemas de Conexão**

#### **Sintoma**: Usuários não conseguem conectar
**Possíveis Causas**:
- Carteira não está na whitelist
- Status "inactive"
- Problemas de rede
- MetaMask não instalado

**Solução**:
1. Verificar whitelist
2. Confirmar status do usuário
3. Testar em navegador diferente
4. Verificar logs de autenticação

### **3. Problemas de Performance**

#### **Sintoma**: API lenta
**Possíveis Causas**:
- Muitas requisições simultâneas
- Arquivos de dados muito grandes
- Problemas de servidor

**Solução**:
1. Verificar rate limiting
2. Otimizar consultas aos dados
3. Considerar cache
4. Monitorar recursos do servidor

---

## 📞 **CONTATOS E SUPORTE**

### **Informações do Sistema**
- **Versão**: 1.0.0
- **Última Atualização**: Dezembro 2024
- **Tecnologias**: Node.js, React, Web3.js

### **Para Suporte Técnico**
Sempre forneça:
1. **Logs relevantes**
2. **Horário do problema**
3. **Ações que causaram o erro**
4. **Capturas de tela**
5. **Informações do usuário afetado**

---

**FINTYH Stake Vault** - Configuração Técnica Completa 🔧