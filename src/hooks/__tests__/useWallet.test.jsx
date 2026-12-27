import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";

const adapter = (publicKey) => ({
  publicKey,
  available: true,
  connecting: false,
  error: null,
  connect: vi.fn(),
  disconnect: vi.fn(),
  signTransaction: vi.fn(),
});
const adapters = vi.hoisted(() => ({}));

vi.mock("../useFreighter.js", () => ({ useFreighter: () => adapters.freighter }));
vi.mock("../useAlbedo.js", () => ({ useAlbedo: () => adapters.albedo }));
vi.mock("../useXBull.js", () => ({ useXBull: () => adapters.xbull }));

import { useWallet } from "../useWallet.js";

Object.assign(adapters, {
  freighter: adapter("G_FREIGHTER"),
  albedo: adapter("G_ALBEDO"),
  xbull: adapter("G_XBULL"),
});

describe("useWallet selectWallet", () => {
  it("switches between every supported wallet", () => {
    const { result } = renderHook(() => useWallet());
    expect(result.current.supportedWallets).toEqual(["freighter", "albedo", "xbull"]);

    for (const type of result.current.supportedWallets) {
      act(() => result.current.selectWallet(type));
      expect(result.current.activeWalletType).toBe(type);
      expect(result.current.publicKey).toBe(adapters[type].publicKey);
    }
  });

  it("throws an error listing the supported wallets and keeps the active wallet", () => {
    const { result } = renderHook(() => useWallet("albedo"));

    // "toString" exists on every object, so a plain key lookup would accept it.
    for (const type of ["unknown", "toString", "", undefined]) {
      expect(() => act(() => result.current.selectWallet(type))).toThrow(
        `Unsupported wallet type "${type}". Supported wallets: freighter, albedo, xbull.`
      );
    }
    expect(result.current.activeWalletType).toBe("albedo");
    expect(result.current.publicKey).toBe("G_ALBEDO");
  });
});
