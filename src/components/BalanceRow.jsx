import { useEffect, useState } from 'react';
import { fetchBalance } from '../lib/balances.js';

export default function BalanceRow({ network, address }) {
  const [status, setStatus] = useState('loading'); // loading | ok | error
  const [value, setValue] = useState('…');
  const [errMsg, setErrMsg] = useState('');

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setValue('…');
    fetchBalance(network, address)
      .then((v) => {
        if (!cancelled) {
          setValue(v);
          setStatus('ok');
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setErrMsg(e.message || String(e));
          setValue('error');
          setStatus('error');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [network.id, address]);

  return (
    <div className="balance-row">
      <span
        className={`led ${status === 'ok' ? 'lit' : ''} ${status === 'error' ? 'error' : ''}`}
        style={{ '--led-color': network.color }}
      ></span>
      <span className="net-label">{network.label}</span>
      <span className="mono balance-value" title={errMsg}>{value}</span>
      <span className="net-symbol">{network.symbol}</span>
    </div>
  );
}
