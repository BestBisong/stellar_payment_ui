import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { NotFoundError } from "@stellar/stellar-sdk";

const loadAccount = vi.hoisted(() => vi.fn());
vi.mock("../../lib/horizon.js", () => ({ getServer: () => ({ loadAccount }) }));

import { useStellarAccount } from "../useStellarAccount.js";

const PUBLIC_KEY = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";

describe("useStellarAccount errors", () => {
  beforeEach(() => loadAccount.mockReset());

  it("explains a 404 from Horizon and recovers once the account is funded", async () => {
    loadAccount.mockRejectedValueOnce(new NotFoundError("Not Found", { status: 404, title: "Resource Missing" }));
    const { result } = renderHook(() => useStellarAccount(PUBLIC_KEY));

    await waitFor(() => expect(result.current.error).toBe("Account not found on this network (may need funding)"));
    expect(result.current.loading).toBe(false);

    loadAccount.mockResolvedValueOnce({ balances: [{ asset_type: "native", balance: "10000.0000000" }] });
    await act(() => result.current.refresh());
    expect(result.current.error).toBeNull();
    expect(result.current.nativeBalance.balance).toBe("10000.0000000");
  });

  it("keeps the original message for other failures", async () => {
    loadAccount.mockRejectedValueOnce(new Error("Network Error"));
    const { result } = renderHook(() => useStellarAccount(PUBLIC_KEY));
    await waitFor(() => expect(result.current.error).toBe("Network Error"));

    loadAccount.mockRejectedValueOnce(
      Object.assign(new Error("Service Unavailable"), { response: { status: 503 } })
    );
    await act(() => result.current.refresh());
    expect(result.current.error).toBe("Service Unavailable");
  });
});
