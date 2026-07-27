import { useMemo, useState, useEffect, useRef } from "react";
import { NETWORKS } from "../config.js";
import BalanceRow from "./BalanceRow.jsx";

export default function AccountBlock({ wallet, address }) {
  const [copied, setCopied] = useState(false);

  const [accountName, setAccountName] = useState(
    () => localStorage.getItem(`account-name-${address}`) || "Unnamed Account"
  );

  const [editing, setEditing] = useState(false);

  const inputRef = useRef(null);

  const relevantNetworks = useMemo(
    () =>
      NETWORKS.filter(
        (network) =>
          network.type === wallet.chainType && network.walletDefault
      ),
    [wallet.chainType]
  );

  useEffect(() => {
    localStorage.setItem(`account-name-${address}`, accountName);
  }, [accountName, address]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);

      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Copy Address", address);
    }
  }

  function saveName() {
    const value = accountName.trim();

    setAccountName(value || "Unnamed Account");
    setEditing(false);
  }

  return (
    <div className="account-block">

      {/* Header */}

      <div className="account-header">

        {editing ? (
          <input
            ref={inputRef}
            className="account-name-input"
            value={accountName}
            onChange={(e) => setAccountName(e.target.value)}
            onBlur={saveName}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveName();
            }}
          />
        ) : (
          <>
            <h3
              className="account-title"
              onDoubleClick={() => setEditing(true)}
            >
              {accountName}
            </h3>

            <button
              className="edit-btn"
              onClick={() => setEditing(true)}
              title="Edit Account Name"
            >
              ✎
            </button>
          </>
        )}

      </div>

      {/* Address */}

      <div className="address-row">

        <span
          className="mono address"
          title={address}
        >
          {address}
        </span>

        <button
          className="copy-btn"
          onClick={copy}
        >
          {copied ? "✓ Copied" : "📋 Copy"}
        </button>

      </div>

      {/* Balances */}

      <div className="balance-grid">

        {relevantNetworks.map((network) => (
          <BalanceRow
            key={network.id}
            network={network}
            address={address}
          />
        ))}

      </div>

    </div>
  );
}