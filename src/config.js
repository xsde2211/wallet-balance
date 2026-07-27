// ============================================================
// CONFIG — this is the only file you need to touch to extend.
// ============================================================

// Add a network by pushing a new object here:
// { id, label, chain, type: 'evm' | 'tron', rpcUrl, symbol, decimals, explorer, color, walletDefault? }
//
// `walletDefault: true` means it also shows up under a connected wallet's
// own account card. Every network (default or not) is always offered in
// the "look up any address" panel.
export const NETWORKS = [
  // --- shown by default under connected wallets (testnets) ---
  { id: 'sepolia',         label: 'Sepolia',           chain: 'Ethereum Testnet',  type: 'evm',  rpcUrl: 'https://ethereum-sepolia-rpc.publicnode.com',      symbol: 'ETH',  decimals: 18, explorer: 'https://sepolia.etherscan.io/address/',    color: '#8b8cf5', walletDefault: true },
  { id: 'bsc-testnet',     label: 'BSC Testnet',       chain: 'BNB Smart Chain',   type: 'evm',  rpcUrl: 'https://bsc-testnet-rpc.publicnode.com',           symbol: 'tBNB', decimals: 18, explorer: 'https://testnet.bscscan.com/address/',     color: '#f0b90b', walletDefault: true },
  { id: 'polygon-amoy',    label: 'Polygon Amoy',      chain: 'Polygon Testnet',   type: 'evm',  rpcUrl: 'https://polygon-amoy-bor-rpc.publicnode.com',      symbol: 'POL',  decimals: 18, explorer: 'https://amoy.polygonscan.com/address/',    color: '#a78bfa', walletDefault: true },
  { id: 'tron-nile',       label: 'Tron Nile',         chain: 'Tron Testnet',      type: 'tron', rpcUrl: 'https://nile.trongrid.io',                         symbol: 'TRX',  decimals: 6,  explorer: 'https://nile.tronscan.org/#/address/',     color: '#ff6b6b', walletDefault: true },

  // --- everything else: manual lookup only ---
  { id: 'ethereum',        label: 'Ethereum',          chain: 'Ethereum Mainnet',  type: 'evm',  rpcUrl: 'https://ethereum-rpc.publicnode.com',              symbol: 'ETH',  decimals: 18, explorer: 'https://etherscan.io/address/',            color: '#667eea' },
  { id: 'bsc',             label: 'BNB Smart Chain',   chain: 'BSC Mainnet',       type: 'evm',  rpcUrl: 'https://bsc-rpc.publicnode.com',                   symbol: 'BNB',  decimals: 18, explorer: 'https://bscscan.com/address/',             color: '#f3ba2f' },
  { id: 'polygon',         label: 'Polygon',           chain: 'Polygon Mainnet',   type: 'evm',  rpcUrl: 'https://polygon-bor-rpc.publicnode.com',           symbol: 'POL',  decimals: 18, explorer: 'https://polygonscan.com/address/',         color: '#8247e5' },
  { id: 'arbitrum',        label: 'Arbitrum One',      chain: 'Arbitrum Mainnet',  type: 'evm',  rpcUrl: 'https://arbitrum-one-rpc.publicnode.com',          symbol: 'ETH',  decimals: 18, explorer: 'https://arbiscan.io/address/',             color: '#28a0f0' },
  { id: 'arbitrum-sepolia',label: 'Arbitrum Sepolia',  chain: 'Arbitrum Testnet',  type: 'evm',  rpcUrl: 'https://arbitrum-sepolia-rpc.publicnode.com',      symbol: 'ETH',  decimals: 18, explorer: 'https://sepolia.arbiscan.io/address/',     color: '#6cc4f5' },
  { id: 'optimism',        label: 'Optimism',          chain: 'OP Mainnet',        type: 'evm',  rpcUrl: 'https://optimism-rpc.publicnode.com',              symbol: 'ETH',  decimals: 18, explorer: 'https://optimistic.etherscan.io/address/', color: '#ff0420' },
  { id: 'base',            label: 'Base',              chain: 'Base Mainnet',      type: 'evm',  rpcUrl: 'https://base-rpc.publicnode.com',                  symbol: 'ETH',  decimals: 18, explorer: 'https://basescan.org/address/',            color: '#0052ff' },
  { id: 'base-sepolia',    label: 'Base Sepolia',      chain: 'Base Testnet',      type: 'evm',  rpcUrl: 'https://base-sepolia-rpc.publicnode.com',          symbol: 'ETH',  decimals: 18, explorer: 'https://sepolia.basescan.org/address/',    color: '#6699ff' },
  { id: 'avalanche',       label: 'Avalanche C-Chain', chain: 'Avalanche Mainnet', type: 'evm',  rpcUrl: 'https://avalanche-c-chain-rpc.publicnode.com',     symbol: 'AVAX', decimals: 18, explorer: 'https://snowtrace.io/address/',            color: '#e84142' },
  { id: 'avalanche-fuji',  label: 'Avalanche Fuji',    chain: 'Avalanche Testnet', type: 'evm',  rpcUrl: 'https://avalanche-fuji-c-chain-rpc.publicnode.com',symbol: 'AVAX', decimals: 18, explorer: 'https://testnet.snowtrace.io/address/',    color: '#f2797a' },
  { id: 'gnosis',          label: 'Gnosis Chain',      chain: 'Gnosis Mainnet',    type: 'evm',  rpcUrl: 'https://gnosis-rpc.publicnode.com',                symbol: 'xDAI', decimals: 18, explorer: 'https://gnosisscan.io/address/',           color: '#3e6957' },
  { id: 'linea',           label: 'Linea',             chain: 'Linea Mainnet',     type: 'evm',  rpcUrl: 'https://linea-rpc.publicnode.com',                 symbol: 'ETH',  decimals: 18, explorer: 'https://lineascan.build/address/',         color: '#61dfff' },
  { id: 'opbnb',           label: 'opBNB',             chain: 'opBNB Mainnet',     type: 'evm',  rpcUrl: 'https://opbnb-rpc.publicnode.com',                 symbol: 'BNB',  decimals: 18, explorer: 'https://opbnbscan.com/address/',           color: '#f2b90c' },
  { id: 'tron',            label: 'Tron',              chain: 'Tron Mainnet',      type: 'tron', rpcUrl: 'https://api.trongrid.io',                          symbol: 'TRX',  decimals: 6,  explorer: 'https://tronscan.org/#/address/',          color: '#ef2b2d' },
  { id: 'tron-shasta',     label: 'Tron Shasta',       chain: 'Tron Testnet',      type: 'tron', rpcUrl: 'https://api.shasta.trongrid.io',                   symbol: 'TRX',  decimals: 6,  explorer: 'https://shasta.tronscan.org/#/address/',   color: '#ff9d9d' },

  // Each row fetches independently and shows "error" rather than breaking
  // the page, so it's safe to keep adding chains even if you're not 100%
  // sure of an RPC URL yet.
];

// Add a wallet by pushing a new object here:
// { id, name, icon, chainType: 'evm' | 'tron', installUrl, isInstalled(), getAccounts() }
// getAccounts() must resolve to an array of address strings.
// Add a wallet by pushing a new object here:
// { id, name, icon, chainType: 'evm' | 'tron', installUrl, connectHint, isInstalled(), getAccounts() }
// getAccounts() must resolve to an array of address strings.
export const WALLETS = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '\u{1F98A}',
    chainType: 'evm',
    installUrl: 'https://metamask.io/download/',
    connectHint: 'MetaMask only shares accounts you tick in its popup — check every account you want to see, then connect.',
    isInstalled() {
      if (!window.ethereum) return false;
      if (Array.isArray(window.ethereum.providers)) return window.ethereum.providers.some((p) => p.isMetaMask);
      return !!window.ethereum.isMetaMask;
    },
    _provider() {
      if (Array.isArray(window.ethereum.providers)) {
        return window.ethereum.providers.find((p) => p.isMetaMask) || window.ethereum;
      }
      return window.ethereum;
    },
    async getAccounts() {
      const provider = this._provider();
      // Force the account-picker to open (instead of silently reusing a
      // previous single-account grant), so the user can select multiple
      // accounts to expose to this page.
      try {
        await provider.request({
          method: 'wallet_requestPermissions',
          params: [{ eth_accounts: {} }],
        });
      } catch (e) {
        // If the user dismisses the permission prompt, fall through and
        // try eth_requestAccounts anyway — it'll return whatever is
        // already authorized instead of failing outright.
      }
      const accounts = await provider.request({ method: 'eth_requestAccounts' });
      if (!accounts || !accounts.length) throw new Error('MetaMask returned no accounts.');
      return accounts;
    },
  },
  {
    id: 'tronlink',
    name: 'TronLink',
    icon: '\u{1F53A}',
    chainType: 'tron',
    installUrl: 'https://www.tronlink.org/',
    connectHint: 'TronLink only exposes the currently active account (a wallet limitation, not this app) — switch accounts inside TronLink, then hit Reconnect to check another.',
    isInstalled() {
      return !!(window.tronLink || window.tronWeb);
    },
    async getAccounts() {
      if (window.tronLink) {
        await window.tronLink.request({ method: 'tron_requestAccounts' });
      }
      const tronWeb = await waitForTronWeb();
      const addr = tronWeb && tronWeb.defaultAddress && tronWeb.defaultAddress.base58;
      if (!addr) {
        throw new Error('Unlock TronLink and select an account, then try again. (TronLink only exposes the currently active account.)');
      }
      return [addr];
    },
  },
];

function waitForTronWeb(timeoutMs = 4000) {
  return new Promise((resolve) => {
    const start = Date.now();
    (function poll() {
      if (window.tronWeb && window.tronWeb.ready) return resolve(window.tronWeb);
      if (Date.now() - start > timeoutMs) return resolve(window.tronWeb || null);
      setTimeout(poll, 150);
    })();
  });
}
