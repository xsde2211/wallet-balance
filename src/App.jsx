import { WALLETS } from './config.js';
import WalletCard from './components/WalletCard.jsx';
import ManualLookup from './components/ManualLookup.jsx';

export default function App() {
  return (
    <>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">&#9670;</span>Wallet Deck
        </div>
        <div className="subtitle">multi-chain balance console — react</div>
      </header>
      <main>
        <section className="panel">
          <h2 className="panel-title">Connected wallets</h2>
          <p className="panel-hint">MetaMask on Sepolia / BSC Testnet / Polygon Amoy · TronLink on Tron Nile</p>
          <div className="wallets-grid">
            {WALLETS.map((w) => (
              <WalletCard key={w.id} wallet={w} />
            ))}
          </div>
        </section>
        <section className="panel">
          <h2 className="panel-title">Look up any address</h2>
          <p className="panel-hint">Any network in the config, connected wallet or not</p>
          <ManualLookup />
        </section>
      </main>
      <footer className="footer">
        <p>
          Everything is driven by the <code>NETWORKS</code> and <code>WALLETS</code> arrays in{' '}
          <code>src/config.js</code>. Push a new network object to add a chain (mark it{' '}
          <code>walletDefault: true</code> to also show it under connected wallets), or add a wallet
          object with its own <code>isInstalled()</code> / <code>getAccounts()</code>. Public RPC
          endpoints are used by default — swap in your own (Infura / Alchemy / a TronGrid key) if you
          hit rate limits.
        </p>
      </footer>
    </>
  );
}
