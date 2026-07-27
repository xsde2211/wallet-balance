import { useEffect, useState } from 'react';
import AccountBlock from './AccountBlock.jsx';

export default function WalletCard({ wallet }) {
  const [installed, setInstalled] = useState(wallet.isInstalled());
  const [accounts, setAccounts] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | connecting | connected | error
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setInstalled(wallet.isInstalled()), 900);
    return () => clearTimeout(t);
  }, [wallet]);

  async function connect() {
    const isNowInstalled = wallet.isInstalled();
    setInstalled(isNowInstalled);
    if (!isNowInstalled) {
      setStatus('error');
      setError(`${wallet.name} was not detected in this browser.`);
      return;
    }
    setStatus('connecting');
    setError('');
    try {
      const accs = await wallet.getAccounts();
      setAccounts(accs);
      setStatus('connected');
    } catch (e) {
      setStatus('error');
      setError(e.message || String(e));
    }
  }

  return (
    <div className="wallet-card">
      <div className="wallet-card-head">
        <span className="wallet-icon">{wallet.icon}</span>
        <div>
          <div className="wallet-name">{wallet.name}</div>
          <div className={`wallet-status ${installed ? 'ok' : 'missing'}`}>
            {installed ? (status === 'connected' ? 'Connected' : 'Detected') : 'Not detected'}
          </div>
        </div>
        <button className="btn-primary" disabled={status === 'connecting'} onClick={connect}>
          {status === 'connecting' ? 'Connecting…' : status === 'connected' ? 'Reconnect' : 'Connect'}
        </button>
      </div>
      {wallet.connectHint && <p className="panel-hint" style={{ marginTop: 10, marginBottom: 0 }}>{wallet.connectHint}</p>}
      <div className="wallet-accounts">
        {error && (
          <div className="error-box">
            {error}
            {!installed && (
              <>
                {' '}
                <a href={wallet.installUrl} target="_blank" rel="noopener noreferrer">Install it</a> and reload the page.
              </>
            )}
          </div>
        )}
        {accounts.map((a) => (
          <AccountBlock key={a} wallet={wallet} address={a} />
        ))}
      </div>
    </div>
  );
}