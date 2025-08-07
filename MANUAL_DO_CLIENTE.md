# 📋 FINTYH Stake Vault - Manual Completo do Cliente

## 🎯 **Visão Geral**

A FINTYH Stake Vault é uma plataforma exclusiva de staking FTC que opera 100% off-chain, oferecendo máxima segurança e privacidade. Apenas 70 carteiras selecionadas têm acesso ao sistema.

---

## 🚀 **1. CONFIGURAÇÃO INICIAL**

### **1.1 Acessos Necessários**
- **Carteira da Empresa**: `0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7`
- **Chave Privada**: Necessária para pagamentos automáticos
- **Painel Admin**: Acesso via carteira da empresa
- **Arquivos de Configuração**: Acesso ao servidor backend

### **1.2 URLs do Sistema**
- **Frontend**: https://vermillion-travesseiro-3167fb.netlify.app
- **Backend**: https://fintyh-backend.onrender.com
- **Painel Admin**: https://fintyh-backend.onrender.com/admin

---

## 👥 **2. GERENCIAMENTO DE USUÁRIOS (WHITELIST)**

### **2.1 Como Adicionar Usuários**

1. **Acesse o servidor backend**
2. **Edite o arquivo**: `backend/data/whitelist.json`
3. **Adicione nova carteira**:

```json
{
  "authorizedWallets": [
    {
      "name": "Nome do Cliente",
      "wallet": "0x1234567890123456789012345678901234567890",
      "joinDate": "2024-12-20T00:00:00.000Z",
      "status": "active"
    }
  ]
}
```

### **2.2 Status de Usuários**
- **`active`**: Usuário pode usar a plataforma
- **`inactive`**: Usuário bloqueado temporariamente
- **`suspended`**: Usuário permanentemente bloqueado

### **2.3 Limite de Usuários**
- **Máximo**: 70 carteiras autorizadas
- **Atual**: Verificar no painel admin

---

## 💰 **3. SISTEMA DE PAGAMENTOS**

### **3.1 Pagamentos Automáticos**

O sistema executa pagamentos **automaticamente no dia 10 de cada mês às 10:00 AM**.

#### **Como Funciona:**
1. Sistema identifica stakes ativos
2. Calcula rendimentos mensais
3. Executa transações para cada usuário
4. Atualiza histórico de pagamentos
5. Registra logs de todas as operações

### **3.2 Pagamentos Manuais**

#### **Via Painel Admin:**
1. **Acesse**: https://fintyh-backend.onrender.com/admin
2. **Conecte** a carteira da empresa
3. **Clique** em "Executar Pagamentos Mensais"
4. **Confirme** a operação
5. **Acompanhe** o progresso

#### **Requisitos:**
- Carteira da empresa conectada
- Saldo suficiente em FTC
- Stakes ativos no sistema

### **3.3 Verificação de Pagamentos**

#### **No Painel Admin:**
- **Pagamentos Bem-sucedidos**: Contador verde
- **Pagamentos Falhados**: Contador vermelho
- **Histórico Completo**: Tabela de transações
- **Links Etherscan**: Para verificação on-chain

#### **Logs de Pagamento:**
```bash
# Localização dos logs
backend/logs/combined.log
backend/logs/error.log
```

---

## 📊 **4. CONFIGURAÇÃO DOS PLANOS DE STAKING**

### **4.1 Localização das Configurações**

**Arquivo**: `backend/data/stakes.json`

### **4.2 Estrutura dos Planos**

```json
{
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
    }
  ]
}
```

### **4.3 Como Alterar Porcentagens**

#### **Exemplo: Alterar Stake Rocket de 6% para 8% APY**

1. **Acesse**: `backend/data/stakes.json`
2. **Localize** o plano "stake-rocket"
3. **Altere os valores**:

```json
{
  "id": "stake-rocket",
  "name": "Stake Rocket",
  "duration": "12 meses",
  "durationMonths": 12,
  "rewards": "8% APY",           // ← Alterar aqui
  "monthlyRate": 0.0067,         // ← Alterar aqui (8% ÷ 12 meses)
  "description": "Seu primeiro passo para decolar. Entrada rápida, retorno seguro.",
  "minAmount": 200000,
  "maxAmount": 500000
}
```

4. **Salve o arquivo**
5. **Reinicie o servidor** backend

### **4.4 Cálculo das Taxas Mensais**

| APY | Taxa Mensal | Valor no Sistema |
|-----|-------------|------------------|
| 6%  | 0.5%        | 0.005           |
| 8%  | 0.67%       | 0.0067          |
| 10% | 0.83%       | 0.0083          |
| 12% | 1%          | 0.01            |
| 15% | 1.25%       | 0.0125          |

**Fórmula**: `monthlyRate = APY ÷ 12 ÷ 100`

### **4.5 Planos Atuais**

| Plano | Duração | APY | Taxa Mensal | Min/Max FTC |
|-------|---------|-----|-------------|-------------|
| Stake Rocket | 12 meses | 6% | 0.5% | 200k - 500k |
| Stake Vault | 36 meses | 9.6% | 0.8% | 200k - 500k |
| Stake Multiverse | 60 meses | 14.4% | 1.2% | 200k - 500k |

---

## 🛡️ **5. PAINEL ADMINISTRATIVO**

### **5.1 Acesso ao Painel**

1. **URL**: https://fintyh-backend.onrender.com/admin
2. **Autenticação**: Carteira da empresa
3. **Navegador**: Chrome/Firefox recomendado

### **5.2 Funcionalidades Disponíveis**

#### **Dashboard Principal:**
- **Total Depositado**: Soma de todos os depósitos
- **Stakes Ativos**: Número de stakes em andamento
- **Usuários Autorizados**: Total na whitelist
- **Pagamentos Pendentes**: Valor a ser pago

#### **Ações Administrativas:**
- **🔄 Atualizar Dados**: Recarrega informações
- **💰 Executar Pagamentos**: Processa pagamentos manuais
- **📊 Exportar Relatório**: Download completo dos dados

#### **Tabelas de Dados:**
- **Depósitos Recentes**: Últimas 10 transações
- **Stakes Ativos**: Todos os stakes em andamento
- **Links Etherscan**: Verificação on-chain

### **5.3 Relatórios e Exportação**

#### **Dados Exportados:**
- Histórico completo de depósitos
- Todos os stakes criados
- Lista de usuários autorizados
- Histórico de pagamentos
- Estatísticas gerais

#### **Formato**: JSON estruturado para análise

---

## 🔧 **6. MANUTENÇÃO E MONITORAMENTO**

### **6.1 Logs do Sistema**

#### **Localização:**
```bash
backend/logs/combined.log    # Todos os logs
backend/logs/error.log       # Apenas erros
```

#### **Tipos de Log:**
- **INFO**: Operações normais
- **WARN**: Avisos importantes
- **ERROR**: Erros que precisam atenção

### **6.2 Monitoramento de Depósitos**

O sistema monitora automaticamente:
- **Novos depósitos** para a carteira da empresa
- **Confirmações** de transações
- **Atualizações** de saldo dos usuários

### **6.3 Backup de Dados**

#### **Arquivos Importantes:**
```bash
backend/data/whitelist.json  # Lista de usuários
backend/data/deposits.json   # Histórico de depósitos
backend/data/stakes.json     # Stakes e configurações
```

#### **Recomendação**: Backup diário destes arquivos

---

## 🚨 **7. RESOLUÇÃO DE PROBLEMAS**

### **7.1 Problemas Comuns**

#### **Usuário não consegue conectar:**
- Verificar se está na whitelist
- Confirmar status "active"
- Verificar rede Ethereum

#### **Pagamentos falhando:**
- Verificar saldo da carteira da empresa
- Confirmar chave privada no .env
- Verificar logs de erro

#### **Stakes não aparecendo:**
- Verificar se depósito foi confirmado
- Confirmar saldo disponível
- Verificar logs do sistema

### **7.2 Contatos de Suporte**

- **Logs**: Verificar `backend/logs/`
- **Painel Admin**: Monitoramento em tempo real
- **Backup**: Restaurar dados se necessário

---

## 📈 **8. OPERAÇÃO DIÁRIA**

### **8.1 Checklist Diário**

- [ ] Verificar painel admin
- [ ] Confirmar novos depósitos
- [ ] Verificar stakes criados
- [ ] Monitorar logs de erro
- [ ] Backup dos dados

### **8.2 Checklist Mensal (Dia 10)**

- [ ] Verificar execução automática de pagamentos
- [ ] Confirmar transações no Etherscan
- [ ] Atualizar histórico de pagamentos
- [ ] Exportar relatório mensal
- [ ] Verificar saldo da carteira da empresa

### **8.3 Manutenção Preventiva**

- **Semanal**: Verificar logs e performance
- **Mensal**: Backup completo dos dados
- **Trimestral**: Revisão de segurança
- **Anual**: Auditoria completa do sistema

---

## 🔐 **9. SEGURANÇA**

### **9.1 Boas Práticas**

- **Chave Privada**: Nunca compartilhar
- **Backup**: Manter cópias seguras
- **Acesso**: Apenas pessoal autorizado
- **Logs**: Monitorar regularmente

### **9.2 Carteira da Empresa**

- **Endereço**: `0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7`
- **Função**: Receber depósitos e executar pagamentos
- **Saldo**: Manter sempre suficiente para pagamentos

---

## 📞 **10. SUPORTE TÉCNICO**

### **10.1 Informações para Suporte**

Ao solicitar suporte, forneça:
- **URL** da plataforma
- **Carteira** do usuário (se aplicável)
- **Horário** do problema
- **Logs** relevantes
- **Capturas de tela**

### **10.2 Escalação de Problemas**

1. **Nível 1**: Verificar logs e painel admin
2. **Nível 2**: Verificar configurações e dados
3. **Nível 3**: Contatar suporte técnico especializado

---

## 🎉 **CONCLUSÃO**

A FINTYH Stake Vault é um sistema robusto e seguro para staking FTC. Com este manual, você tem todas as informações necessárias para operar, configurar e manter a plataforma funcionando perfeitamente.

**Lembre-se**: Sempre faça backup dos dados antes de fazer alterações importantes!

---

**FINTYH Stake Vault** - Sua plataforma exclusiva de staking FTC 🚀