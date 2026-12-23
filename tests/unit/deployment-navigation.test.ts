import { describe, expect, it, vi } from "vitest";
import { navigateSmokeHome } from "../../deploy/navigation.mjs";

describe("owned HTTPS smoke home navigation", () => {
  const origin = "https://localhost:4943";
  it("returns a successful navigation without retrying", async () => {
    const response = { status: 200 }, page = { goto: vi.fn().mockResolvedValue(response) }, retry = vi.fn();
    expect(await navigateSmokeHome(page, origin, retry)).toBe(response);
    expect(page.goto).toHaveBeenCalledExactlyOnceWith(origin, { waitUntil: "domcontentloaded" });
    expect(retry).not.toHaveBeenCalled();
  });
  it("recovers one network-change notification and records the recovery", async () => {
    const response = { status: 200 }, page = { goto: vi.fn().mockRejectedValueOnce(new Error("page.goto: net::ERR_NETWORK_CHANGED")).mockResolvedValueOnce(response) }, retry = vi.fn();
    expect(await navigateSmokeHome(page, origin, retry)).toBe(response);
    expect(page.goto).toHaveBeenCalledTimes(2);
    expect(retry).toHaveBeenCalledExactlyOnceWith({ reason: "ERR_NETWORK_CHANGED", attempt: 1 });
  });
  it("fails after a second network change and preserves the actual cause", async () => {
    const error = new Error("page.goto: net::ERR_NETWORK_CHANGED"), page = { goto: vi.fn().mockRejectedValue(error) }, retry = vi.fn();
    await expect(navigateSmokeHome(page, origin, retry)).rejects.toMatchObject({ message: "DEPLOY_HOME_NAVIGATION_ERR_NETWORK_CHANGED", cause: error });
    expect(page.goto).toHaveBeenCalledTimes(2);
    expect(retry).toHaveBeenCalledTimes(1);
  });
  it.each(["net::ERR_CERT_AUTHORITY_INVALID", "net::ERR_CONNECTION_REFUSED"])("does not retry or mask another failure: %s", async message => {
    const error = new Error(message), page = { goto: vi.fn().mockRejectedValue(error) }, retry = vi.fn();
    await expect(navigateSmokeHome(page, origin, retry)).rejects.toMatchObject({ cause: error });
    expect(page.goto).toHaveBeenCalledTimes(1);
    expect(retry).not.toHaveBeenCalled();
  });
});
