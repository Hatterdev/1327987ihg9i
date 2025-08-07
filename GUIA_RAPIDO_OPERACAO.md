# ⚡ FINTYH Stake Vault - Guia Rápido de Operação

## 🎯 **ACESSO RÁPIDO**

### **URLs Principais**
- **Plataforma**: https://vermillion-travesseiro-3167fb.netlify.app
- **Admin**: https://fintyh-backend.onrender.com/admin
- **API**: https://fintyh-backend.onrender.com

### **Carteira da Empresa**
- **Endereço**: `0x7aEAf63e8836eAaEFD5fB1cC2C1693A07013a8c7`
- **Função**: Receber depósitos e executar pagamentos

---

## 👥 **GERENCIAR USUÁRIOS**

### **Adicionar Usuário**
1. Editar: `backend/data/whitelist.json`
2. Adicionar:
```json
{
  "name": "Nome do Cliente",
  "wallet": "0x...",
  "joinDate": "2024-12-20T00:00:00.000Z",
  "status": "active"
}
```
3. Salvar e reiniciar servidor

### **Bloquear Usuário**
Alterar `"status": "active"` para `"status": "inactive"`

---

## 💰 **PAGAMENTOS**

### **Automático**
- **Quando**: Dia 10 de cada mês às 10:00 AM
- **O que faz**: Paga todos os stakes ativos automaticamente

### **Manual**
1. Acessar: https://fintyh-backend.onrender.com/admin
2. Conectar carteira da empresa
3. Clicar: "Executar Pagamentos Mensais"

### **Verificar Pagamentos**
- **Painel Admin**: Ver contadores de sucesso/falha
- **Logs**: `backend/logs/combined.log`
- **Etherscan**: Links diretos no painel

---

## 📊 **ALTERAR PORCENTAGENS**

### **Arquivo**: `backend/data/stakes.json`

### **Exemplo: Mudar Stake Rocket para 8% APY**
```json
{
  "id": "stake-rocket",
  "rewards": "8% APY",
  "monthlyRate": 0.0067
}
```

### **Cálculo Rápido**
- **6% APY** = 0.005 mensal
- **8% APY** = 0.0067 mensal  
- **10% APY** = 0.0083 mensal
- **12% APY** = 0.01 mensal

---

## 🔍 **MONITORAMENTO DIÁRIO**

### **Checklist Rápido**
- [ ] Acessar painel admin
- [ ] Verificar novos depósitos
- [ ] Confirmar stakes criados
- [ ] Verificar logs de erro
- [ ] Confirmar saldo da carteira

### **Alertas Importantes**
- **Saldo baixo**: Carteira da empresa
- **Pagamentos falhados**: Verificar logs
- **Usuários bloqueados**: Status "inactive"

---

## 🚨 **PROBLEMAS COMUNS**

### **Usuário não conecta**
- Verificar se está na whitelist
- Confirmar status "active"

### **Pagamento falhou**
- Verificar saldo da carteira
- Verificar chave privada no .env

### **Stake não aparece**
- Confirmar depósito foi processado
- Verificar saldo disponível

---

## 📱 **CONTATOS RÁPIDOS**

### **Arquivos Importantes**
- `backend/data/whitelist.json` - Usuários
- `backend/data/stakes.json` - Planos e stakes
- `backend/data/deposits.json` - Depósitos
- `backend/.env` - Configurações

### **Logs**
- `backend/logs/combined.log` - Todos os logs
- `backend/logs/error.log` - Apenas erros

---

## ⚙️ **COMANDOS ÚTEIS**

### **Reiniciar Backend**
```bash
cd backend
npm start
```

### **Ver Logs em Tempo Real**
```bash
tail -f backend/logs/combined.log
```

### **Backup Rápido**
```bash
cp backend/data/*.json backup/
```

---

**FINTYH Stake Vault** - Operação Simplificada ⚡