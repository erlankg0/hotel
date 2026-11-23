import type { CellKey } from '../../model/type';
import { TableCell } from '@/shared/ui/table';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/ui/input-group';
import { Euro, Pencil, RotateCcw } from 'lucide-react';
import { calcDerived } from '../../lib/utils';
import { Button } from '@/shared/ui/button';
import { memo } from 'react';

type OccupancyCellProps = {
    cellKey: CellKey;
    basePrice: string | undefined;
    multiplier: number;
    manualValue: string | undefined;
    onManualEnable: (cellKey: CellKey, derived: number | null) => void;
    onManualChange: (cellKey: CellKey, value: string) => void;
    onManualReset: (cellKey: CellKey) => void;
};


export const OccupancyCell = memo(function OccupancyCell({
    cellKey,
    basePrice,
    multiplier,
    manualValue,
    onManualEnable,
    onManualChange,
    onManualReset,
}: OccupancyCellProps) {
    const derived = calcDerived(basePrice, multiplier);
    const isManual = manualValue !== undefined;

    return (
        <TableCell className="border-l px-2 py-2 text-center">
            {isManual ? (
                <div className="flex items-center gap-1">
                    <InputGroup>
                        <InputGroupInput
                            autoFocus
                            type="number"
                            min="0"
                            step="0.01"
                            value={manualValue}
                            onChange={(e) => onManualChange(cellKey, e.target.value)}
                        />
                        <InputGroupAddon align="inline-end">
                            <Euro className="size-3 text-muted-foreground" />
                        </InputGroupAddon>
                    </InputGroup>
                    <Button type="button" size="icon" variant="ghost" onClick={() => onManualReset(cellKey)}>
                        <RotateCcw className="size-3.5" />
                    </Button>
                </div>
            ) : (
                <button
                    type="button"
                    className="group w-full rounded-md px-2 py-1 hover:bg-muted/60"
                    onClick={() => onManualEnable(cellKey, derived)}
                >
                    <div className="font-semibold tabular-nums">
                        {derived == null ? '—' : `${derived.toFixed(2)} €`}
                    </div>
                    <div className="mt-1 flex items-center justify-center gap-1 text-[10px] tabular-nums text-muted-foreground">
                        {derived != null ? `× ${multiplier}` : 'нет базы'}
                        <Pencil className="size-2.5 opacity-0 group-hover:opacity-100" />
                    </div>
                </button>
            )}
        </TableCell>
    );
});