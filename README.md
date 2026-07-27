# Wallet Deck

A small multi-chain balance dashboard. Detects **MetaMask** and **TronLink**,
lists their accounts (with copy-address buttons), and shows balances on the
configured networks. Also includes a manual "any address, any network"
lookup panel.

- Connected wallets default to **testnets**: Sepolia, BSC Testnet, Polygon
  Amoy (via MetaMask) and Tron Nile (via TronLink).
- The manual lookup panel offers 18 networks out of the box (EVM mainnets +
  testnets, plus Tron mainnet/Shasta).
- No wallet SDKs required — EVM balances come from a raw `eth_getBalance`
  JSON-RPC call, Tron balances from TronGrid's public `getaccount` endpoint.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`) in a
browser that has MetaMask and/or TronLink installed.

```bash
npm run build     # production build, output in dist/
npm run preview   # preview the production build locally
```

## Project layout

```
src/
  config.js               ← NETWORKS + WALLETS — the only file you edit to extend
  lib/balances.js          balance-fetching logic (EVM + Tron)
  components/
    WalletCard.jsx         detect + connect a wallet, list its accounts
    AccountBlock.jsx        one address + copy button + its balance rows
    BalanceRow.jsx           one network's balance for one address
    ManualLookup.jsx        network select + address input + fetch button
  App.jsx                  page layout
  main.jsx                 React root
  styles.css               dark console theme
```

## Adding a network

Push a new object into `NETWORKS` in `src/config.js`:

```js
{ id: 'my-chain', label: 'My Chain', chain: 'My Chain Mainnet', type: 'evm',
  rpcUrl: 'https://my-rpc-url', symbol: 'TOK', decimals: 18,
  explorer: 'https://my-explorer/address/', color: '#ffffff',
  walletDefault: false }
```

`type` must be `'evm'` or `'tron'` (or a new type you also teach
`fetchBalance` in `src/lib/balances.js` how to handle). Set
`walletDefault: true` if it should also appear under a connected wallet's
account card — otherwise it only shows up in the manual lookup dropdown.

## Adding a wallet

Push a new object into `WALLETS` in `src/config.js` with `id`, `name`,
`icon`, `chainType`, `installUrl`, `isInstalled()`, and an async
`getAccounts()` that resolves to an array of address strings.

## Notes

- Public RPC endpoints are used by default (publicnode.com, TronGrid). They
  can rate-limit under heavy use — swap in your own Infura/Alchemy/TronGrid
  keys in `config.js` if that happens. Each balance row fails independently,
  so one bad endpoint won't break the rest of the page.
- TronLink only ever exposes the currently *active* account, unlike MetaMask
  which can expose several — that's a wallet limitation, not a bug here.
