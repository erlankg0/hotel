import type { CellKey } from '../model/type';

function round2(n: number) {
    return Math.round(n * 100) / 100;
}


export const makeBaseKey = ({ roomId, periodId }: { roomId: string, periodId: string }) => `${roomId}:${periodId}`;
export const makeCellKey = ({ roomId, occupancyId, periodId }: { roomId: string, periodId: string, occupancyId: string }) => `${roomId}:${occupancyId}:${periodId}` as CellKey;

export function calcDerived(basePrice: string | undefined, multiplier: number) {
    const base = Number(basePrice);
    if (!Number.isFinite(base) || base <= 0) return null;
    return round2(base * multiplier);
}