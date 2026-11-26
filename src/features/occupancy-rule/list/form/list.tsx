"use client";

import { useOccupanciesQuery } from '@/entities/occupancy';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/ui/input-group';
import { Badge } from '@/shared/ui/badge';
import { Text } from '@/shared/ui/text';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Users, X } from 'lucide-react';
import { Label } from '@/shared/ui/label';

export function ListOccupancyRules() {
    const [search, setSearch] = useState<string>('');
    const { data, isLoading } = useOccupanciesQuery({ search: search, contractId: 'dcee784c-2130-4432-98bc-79313be9e0de' });


    return (
        <Card className={'p-4'}>
            <CardHeader className='p-1'>
                <div>
                    <Text tone={'default'}>Правила проживания</Text>
                    <Text tone={'default'}>Множители занятости для конкретных номеров</Text>
                </div>
                <Card className='bg-gray-200'>
                    <CardContent className={'flex flex-col justify-between gap-4 '}>
                        <p>Contract Room</p>
                        <Text>Standart room</Text>
                        <div className={'flex flex-row gap-3'}>
                            <Badge variant={'secondary'}>Max Guest 4</Badge>
                            <Badge variant={'green'}>3 adults 1 child</Badge>
                        </div>
                    </CardContent>
                </Card>
            </CardHeader>
            <CardContent>
                <div>
                    <InputGroup>
                        <InputGroupInput
                            placeholder={'Поиск размещений'}
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                            }}
                        />
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                    </InputGroup>
                </div>
            </CardContent>
            <Text>Выбраные размещения </Text>

            <Card >
                <CardContent>
                    {data.map((occupancy) => (
                        <div className="flex items-center justify-between gap-4 rounded-xl  bg-card">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <Users className="size-4 text-muted-foreground" />
                                </div>

                                <div className="min-w-0 space-y-1">
                                    <p className="font-medium text-sm">2 Adults</p>
                                    <p className="text-xs text-muted-foreground">
                                        2 adults · 0 children · 0 babies
                                    </p>
                                </div>
                            </div>

                            <div className="w-[110px] shrink-0 space-y-1.5">
                                <Label className="text-xs text-muted-foreground">
                                    Multiplier
                                </Label>

                                <InputGroup className="relative">
                                    <InputGroupInput
                                        type="number"
                                        step="0.05"
                                        min="0"
                                    />
                                    <InputGroupAddon>
                                        <X />
                                    </InputGroupAddon>
                                </InputGroup>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </Card>
    )
}