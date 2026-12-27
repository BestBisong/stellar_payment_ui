import { useEffect, useState, useCallback } from "react";
import { getServer } from "../lib/horizon.js";

const ACCOUNT_NOT_FOUND = "Account not found on this network (may need funding)";

/** Turns a loadAccount failure into the message shown to users. */
function describeAccountError(err) {
  if (err?.response?.status === 404) return ACCOUNT_NOT_FOUND;
  return err?.message || "Failed to load account";
}

/**
 * This loads (and optionally polls) an account's balances from Horizon.
 *
 * @param {string} publicKey - the account to load, or null/undefined
 * @param {{ pollMs?: number }} options - pollMs: re-fetch interval, 0 = no polling
 */
export function useStellarAccount(publicKey, { pollMs = 0 } = {}) {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    if (!publicKey) {
      setAccount(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const acc = await getServer().loadAccount(publicKey);
      setAccount(acc);
    } catch (err) {
      setError(describeAccountError(err));
    } finally {
      setLoading(false);
    }
  }, [publicKey]);

  useEffect(() => {
    refresh();
    if (!pollMs) return;
    const id = setInterval(refresh, pollMs);
    return () => clearInterval(id);
  }, [refresh, pollMs]);

  const balances = account?.balances || [];
  const nativeBalance = balances.find((b) => b.asset_type === "native");

  return { account, balances, nativeBalance, loading, error, refresh };
}
