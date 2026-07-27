// ============================================================
// Balance fetching — dispatches by network.type. To support a
// chain family that isn't plain EVM or Tron, add a branch here
// (and set that `type` on the new NETWORKS entries in config.js).
// ============================================================

export async function fetchBalance(network, address) {
  if (network.type === 'evm') return fetchEvmBalance(network, address);
  if (network.type === 'tron') return fetchTronBalance(network, address);
  throw new Error('Unsupported network type: ' + network.type);
}

async function fetchEvmBalance(network, address) {
  const res = await fetch(network.rpcUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_getBalance', params: [address, 'latest'] }),
  });
  if (!res.ok) throw new Error(`RPC error (${res.status})`);
  const json = await res.json();
  if (json.error) throw new Error(json.error.message || 'RPC error');
  return formatUnits(BigInt(json.result), network.decimals);
}

async function fetchTronBalance(network, address) {
  const res = await fetch(network.rpcUrl + '/wallet/getaccount', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address, visible: true }),
  });
  if (!res.ok) throw new Error(`API error (${res.status})`);
  const json = await res.json();
  const sun = json.balance || 0; // unactivated / zero-balance accounts return no balance field
  return formatUnits(BigInt(sun), network.decimals);
}

export function formatUnits(bigAmount, decimals) {
  const negative = bigAmount < 0n;
  const abs = negative ? -bigAmount : bigAmount;
  const divisor = 10n ** BigInt(decimals);
  const whole = abs / divisor;
  let frac = (abs % divisor).toString().padStart(decimals, '0');
  frac = frac.slice(0, 6).replace(/0+$/, '');
  const result = frac ? `${whole}.${frac}` : whole.toString();
  return (negative ? '-' : '') + result;
}
