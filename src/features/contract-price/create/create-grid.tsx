'use client';

import { useContractPeriodsQuery } from '@/entities/contract-period';
import { useContractRoomsQuery } from '@/entities/contract-room';
import {
  Card,
  CardContent,
} from '@/shared/ui/card';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/shared/ui/input-group';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/shared/ui/table';
import { Baby, Euro, UserRound, Users } from 'lucide-react';
import { Fragment, useState } from 'react';

import { makeBaseKey, makeCellKey } from '../lib/utils';
import type { CellKey } from '../model/type';
import { GridSkeleton } from './skeleton-grid';
import { Header } from './ui/table-header';
import { OccupancyCell } from './ui/table-occupancy-cell';
import { TablePeriods } from './ui/table-periods';


export function CreateGrid({ id }: { id: string }) {
  const [basePrice, setBasePrice] = useState<Record<string, string>>({});
  const [manual, setManual] = useState<Record<CellKey, string>>({});
  const { data: periods, isLoading: isLoadingPeriods } = useContractPeriodsQuery({ id });
  const { data: rooms, isLoading: isLoadingRooms } = useContractRoomsQuery({ id });
  const isLoading = isLoadingPeriods || isLoadingRooms;

  const handleBasePriceChange = (baseKey: string, value: string) => {
    setBasePrice((current) => ({ ...current, [baseKey]: value }));
  };

  const handleManualEnable = (cellKey: CellKey, derived: number | null) => {
    setManual((current) => ({
      ...current,
      [cellKey]: derived != null ? String(derived) : '',
    }));
  };

  const handleManualChange = (cellKey: CellKey, value: string) => {
    setManual((current) => ({ ...current, [cellKey]: value }));
  };
  const handleManualReset = (cellKey: CellKey) => {
    setManual((current) => {
      const { [cellKey]: _removed, ...rest } = current;
      return rest;
    });
  };



  if (isLoading) {
    return <GridSkeleton />
  }

  return (
    <Card className="w-full">
      <Header />

      <CardContent className="pt-4">
        <div className="overflow-x-auto">
          <Table className="border-separate border-spacing-0">
            <TablePeriods periods={periods} />

            <TableBody>
              {rooms.map((room) => (
                <Fragment key={room.id}>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableCell
                      rowSpan={room.occupancyRules.length + 1}
                      className="sticky left-0 z-20 border-r bg-background align-top"
                    >
                      <div className="pt-2">
                        <p className="text-sm font-semibold">{room.roomCategory.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{room.roomCategory.shortTitle}</p>
                      </div>
                    </TableCell>

                    <TableCell className="sticky left-48 z-10 border-r bg-muted/95">
                      <div className="text-sm font-semibold">PP</div>
                      <div className="mt-1 text-[10px] text-muted-foreground">цена за человека</div>
                      <div className="mt-1 text-[10px] font-medium text-primary">база</div>
                    </TableCell>

                    {periods.map((period) => {
                      const baseKey = `${room.id}:${period.id}`;
                      return (
                        <TableCell key={period.id} className="border-l px-2 py-2">
                          <InputGroup>
                            <InputGroupInput
                              type="number"
                              min="0"
                              step="0.01"
                              placeholder="0,00"
                              value={basePrice[baseKey] ?? ''}
                              onChange={(e) => handleBasePriceChange(baseKey, e.target.value)}
                            />
                            <InputGroupAddon align="inline-end">
                              <Euro className="size-3 text-muted-foreground" />
                            </InputGroupAddon>
                          </InputGroup>
                        </TableCell>
                      );
                    })}
                  </TableRow>

                  {room.occupancyRules.map((occupancy) => (
                    <TableRow key={`${room.id}:${occupancy.id}`} className="bg-background">
                      <TableCell className="sticky left-48 z-10 border-r bg-background">
                        <div className="text-sm font-semibold">{occupancy.occupancy.title}</div>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                          <div className="inline-flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {occupancy.occupancy.adults}
                          </div>

                          <div className="inline-flex items-center gap-1">
                            <UserRound className="h-3 w-3" />
                            {occupancy.occupancy.children}
                          </div>

                          <div className="inline-flex items-center gap-1">
                            <Baby className="h-3 w-3" />
                            {occupancy.occupancy.babies}
                          </div>
                        </div>
                      </TableCell>

                      {periods.map((period) => {
                        const cellKey = makeCellKey({ roomId: room.id, occupancyId: occupancy.id, periodId: period.id });

                        return (
                          <OccupancyCell
                            key={period.id}
                            cellKey={cellKey}
                            basePrice={basePrice[makeBaseKey({ roomId: room.id, periodId: period.id })]}
                            multiplier={occupancy.multiplier}
                            manualValue={manual[cellKey]}
                            onManualEnable={handleManualEnable}
                            onManualChange={handleManualChange}
                            onManualReset={handleManualReset}
                          />
                        );
                      })}
                    </TableRow>
                  ))}
                </Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}