
// ARA 1505 Landlord Ledger — rent roll, arrears, repairs and notices for
// small landlords. Local, deterministic, zero dependencies.
// Educational planning tool: not legal advice, does not replace a lawyer.

export interface Repair { description: string; cost: number; urgent?: boolean }
export interface Unit {
  name: string; rent: number; paid: number; dueDay?: number;
  repairs?: Repair[]; noticeInDays?: number;
}
export interface Input { referenceDate?: string; units: Unit[] }
export interface Row {
  unit: string; status: string; rent: number; paid: number;
  balance: number; repairs: number;
}
export interface Result {
  expectedRent: number; receivedRent: number; arrears: number;
  repairCosts: number; urgentRepairs: number; netCash: number;
  collectionRate: number; unitCount: number; paidUnits: number;
  noticesSoon: number; flags: string[]; rows: Row[];
}

const r2 = (v: number): number => Math.round(v * 100) / 100;

export function analyze(input: Input): Result {
  if (!input || !Array.isArray(input.units) || input.units.length === 0)
    throw new Error("units must be a non-empty array");
  let expected = 0, received = 0, repairs = 0, urgent = 0, paidUnits = 0, notices = 0;
  const rows: Row[] = input.units.map((u) => {
    if (!u.name) throw new Error("each unit needs a name");
    if (!(u.rent >= 0) || !(u.paid >= 0)) throw new Error("rent and paid must be >= 0 for " + u.name);
    const rep = (u.repairs || []).reduce((s, x) => {
      if (!(x.cost >= 0)) throw new Error("repair cost must be >= 0");
      if (x.urgent) urgent += x.cost;
      return s + x.cost;
    }, 0);
    expected += u.rent; received += Math.min(u.paid, u.rent) + Math.max(0, u.paid - u.rent);
    repairs += rep;
    if (u.paid >= u.rent) paidUnits += 1;
    if (u.noticeInDays !== undefined && u.noticeInDays <= 30) notices += 1;
    const status = u.paid >= u.rent ? "paid" : u.paid > 0 ? "partial" : "unpaid";
    return { unit: u.name, status, rent: r2(u.rent), paid: r2(u.paid),
             balance: r2(u.rent - u.paid), repairs: r2(rep) };
  });
  const arrears = Math.max(0, expected - received);
  const collection = expected > 0 ? (received / expected) * 100 : 100;
  const flags: string[] = [];
  if (arrears === 0) flags.push("all_paid");
  if (collection < 90) flags.push("arrears_high");
  if (urgent > 0) flags.push("urgent_repairs");
  if (notices > 0) flags.push("notice_soon");
  if (repairs > received * 0.5 && repairs > 0) flags.push("repairs_heavy");
  return {
    expectedRent: r2(expected), receivedRent: r2(received), arrears: r2(arrears),
    repairCosts: r2(repairs), urgentRepairs: r2(urgent),
    netCash: r2(received - repairs), collectionRate: r2(collection),
    unitCount: input.units.length, paidUnits, noticesSoon: notices, flags, rows,
  };
}

export const DEMO_INPUT: Input = {
  referenceDate: "2026-12-18",
  units: [
    { name: "Apt 101", rent: 1850, paid: 1850, dueDay: 10, repairs: [] },
    { name: "Apt 102", rent: 1200, paid: 600, dueDay: 10,
      repairs: [{ description: "Leaking faucet", cost: 240, urgent: true }] },
    { name: "House B", rent: 2400, paid: 2400, dueDay: 5,
      repairs: [{ description: "Roof patch", cost: 780 }], noticeInDays: 45 },
    { name: "Studio C", rent: 950, paid: 0, dueDay: 15, noticeInDays: 12 },
  ],
};

export function demo(): Result { return analyze(DEMO_INPUT); }

export function graficoSeries(): { label: string; value: number }[] {
  return demo().rows.map((r) => ({ label: r.unit, value: r.paid }));
}
