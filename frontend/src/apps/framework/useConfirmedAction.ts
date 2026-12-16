import { useEffect, useRef, useState } from "react";
import type { HomeAssistantAdapter, ServiceRequest } from "../../core/services/adapter";
import type { HassEntity } from "../../types/home-assistant";

export type ConfirmedActionPhase = "idle" | "pending" | "error";

export function useConfirmedAction(adapter: HomeAssistantAdapter, entityId: string) {
  const [phase, setPhase] = useState<ConfirmedActionPhase>("idle");
  const [error, setError] = useState("");
  const matcher = useRef<((entity: HassEntity | undefined) => boolean) | undefined>(undefined);
  const timer = useRef<number | undefined>(undefined);
  const clear = () => { if (timer.current) window.clearTimeout(timer.current); timer.current = undefined; matcher.current = undefined; setPhase("idle"); setError(""); };
  const fail = (message: string) => { if (timer.current) window.clearTimeout(timer.current); matcher.current = undefined; setPhase("error"); setError(message); timer.current = window.setTimeout(clear, 950); };
  useEffect(() => adapter.subscribe(() => { if (matcher.current?.(adapter.getEntity(entityId))) clear(); }), [adapter, entityId]);
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  const run = async ({ request, confirmed, timeoutMessage }: { request: ServiceRequest; confirmed: (entity: HassEntity | undefined) => boolean; timeoutMessage: string }) => {
    if (phase === "pending") return;
    matcher.current = confirmed;
    setPhase("pending");
    setError("");
    timer.current = window.setTimeout(() => { void adapter.refreshEntity(entityId).then((entity) => { if (confirmed(entity)) clear(); else fail(timeoutMessage); }).catch(() => fail("Could not verify the change with Home Assistant")); }, 10_000);
    const result = await adapter.callService(request);
    if (!result.success) fail(result.error ?? "Action failed");
  };
  return { phase, error, run };
}
