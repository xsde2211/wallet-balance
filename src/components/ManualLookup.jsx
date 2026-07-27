import { useMemo, useState } from 'react';
import { NETWORKS } from '../config.js';
import { fetchBalance } from '../lib/balances.js';

export default function ManualLookup() {
  const grouped = useMemo(() => {
    const groups = {};
    NETWORKS.forEach((n) => {
      const label = n.type === 'evm' ? 'EVM networks' : 'Tron networks';
      groups[label] = groups[label] || [];
      groups[label].push(n);
    });
    return groups;
  }, []);

  const [networkId, setNetworkId] = useState(NETWORKS[0].id);
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const currentNetwork = NETWORKS.find((n) => n.id === networkId);

  async function handleFetch() {
    const network = NETWORKS.find((n) => n.id === networkId);
    const trimmed = address.trim();
    if (!trimmed) {
      setStatus('error');
      setError('Enter an address first.');
      setResult(null);
      return;
    }
    setStatus('loading');
    setError('');
    try {
      const value = await fetchBalance(network, trimmed);
      setResult({ network, address: trimmed, value });
      setStatus('done');
    } catch (e) {
      setError(e.message || String(e));
      setStatus('error');
      setResult(null);
    }
  }

  return (
    <>
      <div className="manual-form">
        <label>
          Network
          <select value={networkId} onChange={(e) => setNetworkId(e.target.value)}>
            {Object.entries(grouped).map(([label, nets]) => (
              <optgroup label={label} key={label}>
                {nets.map((n) => (
                  <option value={n.id} key={n.id}>
                    {n.label} ({n.symbol})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label>
          Address
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x... (EVM) or T... (Tron)"
          />
        </label>
        <button className="btn-primary" disabled={status === 'loading'} onClick={handleFetch}>
          {status === 'loading' ? 'Fetching…' : 'Fetch balance'}
        </button>
      </div>
      <div className="manual-result">
        {status === 'error' && <div className="error-box">{error}</div>}
        {status === 'loading' && <div className="loading-box">Fetching balance on {currentNetwork.label}…</div>}
        {result && (
          <div className="manual-result-card">
            <span className="led lit" style={{ '--led-color': result.network.color }}></span>
            <span className="mono">{result.address}</span>
            <span className="mono balance-value">
              {result.value} {result.network.symbol}
            </span>
            <a
              className="explorer-link"
              href={result.network.explorer + encodeURIComponent(result.address)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on explorer &#8599;
            </a>
          </div>
        )}
      </div>
    </>
  );
}
