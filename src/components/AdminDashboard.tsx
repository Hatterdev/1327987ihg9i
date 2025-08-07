import React, { useEffect, useState } from 'react';

const API_BASE = '/admin/api';
const ADMIN_WALLET = process.env.REACT_APP_COMPANY_WALLET; // passe a wallet do admin via .env do front

export function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [deposits, setDeposits] = useState([]);
  const [stakes, setStakes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  async function fetchData() {
    setLoading(true);
    try {
      const [statsRes, depositsRes, stakesRes] = await Promise.all([
        fetch(API_BASE + '/stats', { headers: { 'X-Wallet-Address': ADMIN_WALLET } }),
        fetch(API_BASE + '/deposits', { headers: { 'X-Wallet-Address': ADMIN_WALLET } }),
        fetch(API_BASE + '/stakes', { headers: { 'X-Wallet-Address': ADMIN_WALLET } }),
      ]);

      if (!statsRes.ok || !depositsRes.ok || !stakesRes.ok) throw new Error('Erro ao carregar dados');

      const statsData = await statsRes.json();
      const depositsData = await depositsRes.json();
      const stakesData = await stakesRes.json();

      setStats(statsData);
      setDeposits(depositsData.deposits.slice(0, 10));
      setStakes(stakesData.stakes);
      setMessage({ type: 'success', text: 'Dados atualizados com sucesso!' });
    } catch (e) {
      setMessage({ type: 'error', text: e.message });
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function triggerPayments() {
    if (!window.confirm('Tem certeza que deseja executar os pagamentos mensais?')) return;
    setLoading(true);
    try {
      const res = await fetch(API_BASE + '/trigger-payments', {
        method: 'POST',
        headers: { 'X-Wallet-Address': ADMIN_WALLET },
      });
      const data = await res.json();
      setMessage({ type: 'success', text: `Pagamentos executados: ${data.successful} sucessos, ${data.failed} falhas` });
      fetchData();
    } catch (e) {
      setMessage({ type: 'error', text: 'Erro ao executar pagamentos: ' + e.message });
    }
    setLoading(false);
  }

  async function exportData() {
    setLoading(true);
    try {
      const res = await fetch(API_BASE + '/export', {
        headers: { 'X-Wallet-Address': ADMIN_WALLET },
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fintyh-report-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      setMessage({ type: 'success', text: 'Relatório exportado com sucesso!' });
    } catch (e) {
      setMessage({ type: 'error', text: 'Erro ao exportar relatório: ' + e.message });
    }
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 1200, margin: 'auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>🛡️ FINTYH Stake Vault - Admin Dashboard</h1>
      {message && (
        <div style={{ color: message.type === 'error' ? 'red' : 'green', margin: '10px 0' }}>
          {message.text}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#7c3aed', color: 'white', padding: 20, borderRadius: 10 }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalDeposits?.toLocaleString() ?? '-'}</div>
          <div>Total Depositado (FTC)</div>
        </div>
        <div style={{ background: '#7c3aed', color: 'white', padding: 20, borderRadius: 10 }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalStakes ?? '-'}</div>
          <div>Stakes Ativos</div>
        </div>
        <div style={{ background: '#7c3aed', color: 'white', padding: 20, borderRadius: 10 }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalUsers ?? '-'}</div>
          <div>Usuários Autorizados</div>
        </div>
        <div style={{ background: '#7c3aed', color: 'white', padding: 20, borderRadius: 10 }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.pendingPayments?.toLocaleString() ?? '-'}</div>
          <div>Pagamentos Pendentes</div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <button onClick={fetchData} disabled={loading}>🔄 Atualizar Dados</button>
        <button onClick={triggerPayments} disabled={loading} style={{ marginLeft: 10 }}>💰 Executar Pagamentos Mensais</button>
        <button onClick={exportData} disabled={loading} style={{ marginLeft: 10 }}>📊 Exportar Relatório</button>
        {loading && <span style={{ marginLeft: 10 }}>Processando...</span>}
      </div>

      <h2>📊 Depósitos Recentes</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20 }}>
        <thead>
          <tr>
            <th>Carteira</th>
            <th>Valor (FTC)</th>
            <th>Data</th>
            <th>TX Hash</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {deposits.length === 0 ? (
            <tr><td colSpan={5}>Carregando...</td></tr>
          ) : (
            deposits.map((deposit, idx) => (
              <tr key={idx}>
                <td>{deposit.walletAddress.slice(0, 6)}...{deposit.walletAddress.slice(-4)}</td>
                <td>{deposit.amount.toLocaleString()}</td>
                <td>{new Date(deposit.timestamp).toLocaleDateString('pt-BR')}</td>
                <td><a href={`https://etherscan.io/tx/${deposit.txHash}`} target="_blank" rel="noreferrer">{deposit.txHash.slice(0, 10)}...</a></td>
                <td style={{ color: 'green', fontWeight: '600' }}>{deposit.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h2>🎯 Stakes Ativos</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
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
        <tbody>
          {stakes.length === 0 ? (
            <tr><td colSpan={6}>Carregando...</td></tr>
          ) : (
            stakes.map((stake, idx) => (
              <tr key={idx}>
                <td>{stake.walletAddress.slice(0, 6)}...{stake.walletAddress.slice(-4)}</td>
                <td>{stake.plan.name}</td>
                <td>{stake.amount.toLocaleString()}</td>
                <td>{stake.monthlyReward.toLocaleString()}</td>
                <td>{stake.claimedRewards.toLocaleString()}</td>
                <td style={{ fontWeight: '600', color: stake.status === 'active' ? '#059669' : '#d97706' }}>{stake.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
