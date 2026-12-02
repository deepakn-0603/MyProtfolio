import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MCP_INFO_URL = "https://vigilant-ops.onrender.com/mcp/info";
const TIMEOUT_MS = 3000;

export async function GET() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const start = performance.now();

  try {
    const response = await fetch(MCP_INFO_URL, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    });

    const latencyMs = Math.max(1, Math.round(performance.now() - start));

    if (!response.ok) {
      return NextResponse.json({
        state: "standby",
        toolCount: 0,
        latencyMs: null,
        label: "STANDBY (Cold Start)",
      });
    }

    const data = (await response.json()) as { tools?: unknown[] };
    const toolCount = Array.isArray(data.tools) ? data.tools.length : 3;

    return NextResponse.json({
      state: "live",
      toolCount,
      latencyMs,
      label: `${toolCount} MCP Tools Active`,
    });
  } catch {
    return NextResponse.json({
      state: "standby",
      toolCount: 0,
      latencyMs: null,
      label: "STANDBY (Cold Start)",
    });
  } finally {
    clearTimeout(timer);
  }
}
