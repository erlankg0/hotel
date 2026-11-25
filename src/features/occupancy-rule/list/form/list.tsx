"use client";

import { useOccupanciesQuery } from '@/entities/occupancy';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/ui/input-group';
import { Text } from '@/shared/ui/text';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function ListOccupancyRules() {
    const [search, setSearch] = useState<string>('');
    const { data, isLoading } = useOccupanciesQuery({ search: search, contractId: 'dcee784c-2130-4432-98bc-79313be9e0de' });


    return (
        <Card>
            <CardHeader>
                <div>
                    <Text tone={'default'}>Правила проживания</Text>
                    <Text tone={'default'}>Множители занятости для конкретных номеров</Text>
                </div>
                <Card>
                    <CardContent>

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
                <ul>
                    {data.map((i) => <li key={i.id}>{i.title}</li>)}
                </ul>

            </CardContent>
        </Card>
    )
}