// Level 4 is locked while the brother's devices are on the home Wi-Fi.
//
// The lock is on unless the owner switched it off, which takes the five keys.
// Five keys also open it for ten minutes; that opening lives in memory only, so
// a restart is always locked again. It never replaces the five keys of the
// change itself. Who is online is read fresh every time and kept nowhere.
export const UNLOCK_MS = 10 * 60 * 1000;

// The names of everybody's devices that are on the home Wi-Fi in one reading.
export const devicesOn = (presence) =>
  (presence?.members ?? [])
    .filter((m) => m.configured)
    .flatMap((m) => (m.sources ?? []).filter((s) => s.source === "wifi").flatMap((s) => (s.devices ?? []).map((d) => ({ person: m.name, personYue: m.nameYue ?? m.name, label: d.label }))));

export class L4Lock {
  constructor({ store, household, session, now = () => Date.now() }) {
    Object.assign(this, { store, household, session, now });
    this.until = 0;
  }

  get on() {
    return this.store.read().settings.l4Lock !== false;
  }

  async setOn(value) {
    await this.store.update((s) => void (s.settings.l4Lock = Boolean(value)));
    if (value) this.until = 0;
  }

  unlock() {
    this.until = this.now() + UNLOCK_MS;
  }

  lock() {
    this.until = 0;
  }

  // A reading that fails is not "nobody is on": with people set up, the careful answer is locked.
  async state(ctx = null) {
    const open = this.until > this.now();
    const out = { on: this.on, unlockedUntil: open ? new Date(this.until).toISOString() : null, devices: [], known: true, locked: false };
    if (!out.on) return out;
    const people = this.household.state().members.filter((m) => m.devices.length > 0);
    if (!people.length) return out;
    try {
      const presence = await this.household.presence(ctx ?? (await this.session.context({ fresh: true })));
      out.known = presence.routerReadable;
      out.devices = devicesOn(presence);
    } catch {
      out.known = false;
    }
    out.locked = !open && (out.devices.length > 0 || !out.known);
    return out;
  }
}
