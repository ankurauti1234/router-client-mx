import { findValue } from './dataUtils'; // keep if you still use it elsewhere

export interface Session {
  id: string;
  router_id: string;          // was meterId
  hostname: string;
  hhid: string | null;
  member: string | null;
  device_type: string | null; // was deviceType
  platform: string | null;
  category: string | null;
  startTime: number;          // unix seconds
  endTime: number;            // unix seconds
  duration: number;           // seconds
  eventCount: number;
  events: any[];              // raw events in this session
}

export const groupEventsIntoSessions = (
  events: any[],
  gapThreshold = 120          // seconds
): Session[] => {
  if (!events || events.length === 0) return [];

  // Sort by timestamp ascending
  const sorted = [...events].sort((a, b) => {
    const ta = typeof a.timestamp === 'string' ? new Date(a.timestamp).getTime() : Number(a.timestamp) * 1000;
    const tb = typeof b.timestamp === 'string' ? new Date(b.timestamp).getTime() : Number(b.timestamp) * 1000;
    return ta - tb;
  });

  const sessions: Session[] = [];
  let currentSession: Session | null = null;

  const getPlatformName = (p: string | null) => {
    if (!p) return null;
    const trimmed = p.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        return JSON.parse(trimmed).platform || null;
      } catch (e) {}
    }
    return p;
  };

  for (const event of sorted) {
    // Normalize timestamp to unix seconds
    const tsSeconds = typeof event.timestamp === 'string'
      ? Math.floor(new Date(event.timestamp).getTime() / 1000)
      : Math.floor(Number(event.timestamp)); // assuming it's already seconds

    if (tsSeconds <= 0 || isNaN(tsSeconds)) continue; // skip invalid timestamps

    // We mostly care about connect/active events (type 10 probably)
    // You can adjust this condition based on your event types
    const isRelevantEvent = event.type_id === 10 || 
                           (event.event && ['connected', 'active'].includes(event.event.toLowerCase()));

    if (!isRelevantEvent) continue;

    // Fallback grouping key – ideally use MAC if you add it later
    const groupKey = `${event.router_id}__${event.hostname || 'unknown-host'}`;

    if (!currentSession) {
      currentSession = {
        id: `${groupKey}-${tsSeconds}`,
        router_id: event.router_id,
        hostname: event.hostname ?? '—',
        hhid: event.hhid ?? null,
        member: event.member ?? null,
        device_type: event.device_type ?? null,
        platform: getPlatformName(event.platform),
        category: event.category ?? null,
        startTime: tsSeconds,
        endTime: tsSeconds,
        duration: event.duration_sec ?? 0,
        eventCount: 1,
        events: [event],
      };
      continue;
    }

    const timeGap = tsSeconds - currentSession.endTime;

    const sameDevice =
      currentSession.router_id === event.router_id &&
      currentSession.hostname === (event.hostname ?? '—');

    if (sameDevice && timeGap <= gapThreshold) {
      // Extend current session
      currentSession.endTime = tsSeconds;
      currentSession.eventCount += 1;
      currentSession.events.push(event);

      // Prefer longer duration if available
      if (event.duration_sec && event.duration_sec > currentSession.duration) {
        currentSession.duration = event.duration_sec;
      } else {
        currentSession.duration = tsSeconds - currentSession.startTime;
      }
    } else {
      // Finalize previous session and start new one
      sessions.push(currentSession);

      currentSession = {
        id: `${groupKey}-${tsSeconds}`,
        router_id: event.router_id,
        hostname: event.hostname ?? '—',
        hhid: event.hhid ?? null,
        member: event.member ?? null,
        device_type: event.device_type ?? null,
        platform: getPlatformName(event.platform),
        category: event.category ?? null,
        startTime: tsSeconds,
        endTime: tsSeconds,
        duration: event.duration_sec ?? 0,
        eventCount: 1,
        events: [event],
      };
    }
  }

  // Don't forget the last session
  if (currentSession) {
    sessions.push(currentSession);
  }

  // Optional: sort sessions by start time descending (newest first)
  return sessions.sort((a, b) => b.startTime - a.startTime);
};