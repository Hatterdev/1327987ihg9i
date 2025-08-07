const express = require('express');
const path = require('path');
const fileManager = require('../utils/fileManager');
const logger = require('../utils/logger');
const { web3Service } = require('../services/web3Service');
const { paymentScheduler } = require('../services/paymentScheduler');

const router = express.Router();

// Admin authentication middleware
const adminAuth = (req, res, next) => {
  const walletAddress = req.headers['x-wallet-address'];
  const companyWallet = process.env.COMPANY_WALLET;

  if (!walletAddress || walletAddress.toLowerCase() !== companyWallet.toLowerCase()) {
    return res.status(403).json({ error: 'Access denied. Admin wallet required.' });
  }

  next();
};

// Serve admin dashboard HTML
router.get('/', adminAuth, (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>FINTYH Stake Vault - Admin Dashboard</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
            .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #007383, #005a68); color: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; }
            .card { background: white; border-radius: 10px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 20px; }
            .stat-card { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 20px; border-radius: 10px; }
            .stat-value { font-size: 2rem; font-weight: bold; margin-bottom: 5px; }
            .stat-label { opacity: 0.9; }
            .btn { background: #007383; color: white; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer; font-size: 14px; margin: 5px; }
            .btn:hover { background: #005a68; }
            .btn-danger { background: #dc2626; }
            .btn-danger:hover { background: #b91c1c; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
            th { background: #f9fafb; font-weight: 600; }
            .status-active { color: #059669; font-weight: 600; }
            .status-pending { color: #d97706; font-weight: 600; }
            .loading { display: none; color: #6b7280; }
            .success { color: #059669; margin: 10px 0; }
            .error { color: #dc2626; margin: 10px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🛡️ FINTYH Stake Vault - Admin Dashboard</h1>
                <p>Painel administrativo para gerenciamento da plataforma</p>
            </div>

            <div class="stats" id="stats">
                <div class="stat-card">
                    <div class="stat-value" id="totalDeposits">-</div>
                    <div class="stat-label">Total Depositado (FTC)</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="totalStakes">-</div>
                    <div class="stat-label">Stakes Ativos</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="totalUsers">-</div>
                    <div class="stat-label">Usuários Autorizados</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="pendingPayments">-</div>
                    <div class="stat-label">Pagamentos Pendentes</div>
                </div>
            </div>

            <div class="card">
                <h2>🚀 Ações Administrativas</h2>
                <button class="btn" onclick="refreshData()">🔄 Atualizar Dados</button>
                <button class="btn" onclick="triggerPayments()">💰 Executar Pagamentos Mensais</button>
                <button class="btn" onclick="exportData()">📊 Exportar Relatório</button>
                <div class="loading" id="loading">Processando...</div>
                <div id="messages"></div>
            </div>

            <div class="card">
                <h2>📊 Depósitos Recentes</h2>
                <table id="depositsTable">
                    <thead>
                        <tr>
                            <th>Carteira</th>
                            <th>Valor (FTC)</th>
                            <th>Data</th>
                            <th>TX Hash</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="depositsBody">
                        <tr><td colspan="5">Carregando...</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="card">
                <h2>🎯 Stakes Ativos</h2>
                <table id="stakesTable">
                    <thead>
                        <tr>
                            <th>Carteira</th>
                            <th>Plano</th>
                            <th>Valor (FTC)</th>
                            <th>Recompensa Mensal</th>
                            <th>Já Pago</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="stakesBody">
                        <tr><td colspan="6">Carregando...</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <script>
            const API_BASE = '/admin/api';

            // Função para conectar a carteira e salvar localmente
            async function connectWallet() {
              if (window.ethereum) {
                try {
                  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                  const wallet = accounts[0];
                  window.localStorage.setItem('connectedWallet', wallet);
                  return wallet;
                } catch (error) {
                  alert('Falha ao conectar carteira: ' + error.message);
                  throw error;
                }
              } else {
                alert('Carteira Web3 não detectada. Instale o Metamask.');
                throw new Error('Carteira Web3 não detectada');
              }
            }

            async function refreshData() {
                showLoading(true);
                try {
                    await Promise.all([loadStats(), loadDeposits(), loadStakes()]);
                    showMessage('Dados atualizados com sucesso!', 'success');
                } catch (error) {
                    showMessage('Erro ao atualizar dados: ' + error.message, 'error');
                } finally {
                    showLoading(false);
                }
            }

            async function loadStats() {
                const wallet = window.localStorage.getItem('connectedWallet') || await connectWallet();

                const response = await fetch(API_BASE + '/stats', {
                    headers: { 'X-Wallet-Address': wallet }
                });
                const data = await response.json();

                document.getElementById('totalDeposits').textContent = data.totalDeposits.toLocaleString();
                document.getElementById('totalStakes').textContent = data.totalStakes;
                document.getElementById('totalUsers').textContent = data.totalUsers;
                document.getElementById('pendingPayments').textContent = data.pendingPayments.toLocaleString();
            }

            async function loadDeposits() {
                const wallet = window.localStorage.getItem('connectedWallet') || await connectWallet();

                const response = await fetch(API_BASE + '/deposits', {
                    headers: { 'X-Wallet-Address': wallet }
                });
                const data = await response.json();

                const tbody = document.getElementById('depositsBody');
                tbody.innerHTML = data.deposits.slice(0, 10).map(deposit => \`
                    <tr>
                        <td>\${deposit.walletAddress.slice(0, 6)}...\${deposit.walletAddress.slice(-4)}</td>
                        <td>\${deposit.amount.toLocaleString()}</td>
                        <td>\${new Date(deposit.timestamp).toLocaleDateString('pt-BR')}</td>
                        <td><a href="https://etherscan.io/tx/\${deposit.txHash}" target="_blank">\${deposit.txHash.slice(0, 10)}...</a></td>
                        <td><span class="status-active">\${deposit.status}</span></td>
                    </tr>
                \`).join('');
            }

            async function loadStakes() {
                const wallet = window.localStorage.getItem('connectedWallet') || await connectWallet();

                const response = await fetch(API_BASE + '/stakes', {
                    headers: { 'X-Wallet-Address': wallet }
                });
                const data = await response.json();

                const tbody = document.getElementById('stakesBody');
                tbody.innerHTML = data.stakes.map(stake => \`
                    <tr>
                        <td>\${stake.walletAddress.slice(0, 6)}...\${stake.walletAddress.slice(-4)}</td>
                        <td>\${stake.plan.name}</td>
                        <td>\${stake.amount.toLocaleString()}</td>
                        <td>\${stake.monthlyReward.toLocaleString()}</td>
                        <td>\${stake.claimedRewards.toLocaleString()}</td>
                        <td><span class="status-\${stake.status}">\${stake.status}</span></td>
                    </tr>
                \`).join('');
            }

            async function triggerPayments() {
                if (!confirm('Tem certeza que deseja executar os pagamentos mensais?')) return;

                showLoading(true);
                try {
                    const wallet = window.localStorage.getItem('connectedWallet') || await connectWallet();

                    const response = await fetch(API_BASE + '/trigger-payments', {
                        method: 'POST',
                        headers: { 'X-Wallet-Address': wallet }
                    });
                    const data = await response.json();

                    showMessage(\`Pagamentos executados: \${data.successful} sucessos, \${data.failed} falhas\`, 'success');
                    await refreshData();
                } catch (error) {
                    showMessage('Erro ao executar pagamentos: ' + error.message, 'error');
                } finally {
                    showLoading(false);
                }
            }

            async function exportData() {
                showLoading(true);
                try {
                    const wallet = window.localStorage.getItem('connectedWallet') || await connectWallet();

                    const response = await fetch(API_BASE + '/export', {
                        headers: { 'X-Wallet-Address': wallet }
                    });
                    const blob = await response.blob();

                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = \`fintyh-report-\${new Date().toISOString().split('T')[0]}.json\`;
                    a.click();

                    showMessage('Relatório exportado com sucesso!', 'success');
                } catch (error) {
                    showMessage('Erro ao exportar relatório: ' + error.message, 'error');
                } finally {
                    showLoading(false);
                }
            }

            function showLoading(show) {
                document.getElementById('loading').style.display = show ? 'block' : 'none';
            }

            function showMessage(message, type) {
                const messagesDiv = document.getElementById('messages');
                messagesDiv.innerHTML = \`<div class="\${type}">\${message}</div>\`;
                setTimeout(() => messagesDiv.innerHTML = '', 5000);
            }

            // Load initial data on page load
            (async () => {
              try {
                await connectWallet();
                await refreshData();
              } catch {
                // wallet connect failed or user rejected
              }
            })();
        </script>
    </body>
    </html>
  `);
});

// Admin API endpoints
router.get('/api/stats', adminAuth, async (req, res) => {
  try {
    const depositsData = await fileManager.readJSON('deposits.json');
    const stakesData = await fileManager.readJSON('stakes.json');
    const whitelistData = await fileManager.readJSON('whitelist.json');

    const activeStakes = stakesData.stakes.filter(s => s.status === 'active');
    const pendingPayments = activeStakes.reduce((sum, stake) => {
      return sum + (stake.totalReward - stake.claimedRewards);
    }, 0);

    res.json({
      totalDeposits: depositsData.totalDeposits || 0,
      totalStakes: activeStakes.length,
      totalUsers: whitelistData.authorizedWallets.length,
      pendingPayments
    });
  } catch (error) {
    logger.error('Error getting admin stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/api/deposits', adminAuth, async (req, res) => {
  try {
    const depositsData = await fileManager.readJSON('deposits.json');
    res.json({
      deposits: depositsData.deposits.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    });
  } catch (error) {
    logger.error('Error getting deposits for admin:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/api/stakes', adminAuth, async (req, res) => {
  try {
    const stakesData = await fileManager.readJSON('stakes.json');
    res.json({
      stakes: stakesData.stakes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    logger.error('Error getting stakes for admin:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/api/trigger-payments', adminAuth, async (req, res) => {
  try {
    logger.info('Manual payment trigger by admin');
    const results = await paymentScheduler.triggerManualPayments();

    const successful = results?.filter(r => r.success).length || 0;
    const failed = results?.filter(r => !r.success).length || 0;

    res.json({
      success: true,
      successful,
      failed,
      message: 'Payments processed'
    });
  } catch (error) {
    logger.error('Error triggering manual payments:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/api/export', adminAuth, async (req, res) => {
  try {
    const depositsData = await fileManager.readJSON('deposits.json');
    const stakesData = await fileManager.readJSON('stakes.json');
    const whitelistData = await fileManager.readJSON('whitelist.json');

    const exportData = {
      exportDate: new Date().toISOString(),
      summary: {
        totalDeposits: depositsData.totalDeposits,
        totalStakes: stakesData.stakes.length,
        totalUsers: whitelistData.authorizedWallets.length
      },
      deposits: depositsData.deposits,
      stakes: stakesData.stakes,
      whitelist: whitelistData.authorizedWallets
    };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename=fintyh-report-${new Date().toISOString().split('T')[0]}.json`);
    res.json(exportData);
  } catch (error) {
    logger.error('Error exporting data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;