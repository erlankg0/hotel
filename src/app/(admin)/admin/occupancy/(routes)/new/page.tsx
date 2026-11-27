'use client';

import { zodResolver } from '@hookform/resolvers/zod';

import {
    CreateForm,
    occupancySchema,
    useOccupancyCreate,
} from '@/features/occupancy';
import { Loader2 } from 'lucide-react';

import { CreateForm, occupancySchema, useOccupancyCreate } from '@/features/occupancy';
import { WrapperForm } from '@/shared/providers/form';
import { Button } from '@/shared/ui/button';
import { Page } from '@/widget/page';

import type {
    OccupancyCreateFromInput,
} from '@/features/occupancy';

export default function OccupancyPage() {
    const {
        create: createOccupancy,
        isPending
    } = useOccupancyCreate();


    const handleSubmit = async (dto: OccupancyCreateFromInput) => {
        await createOccupancy({
            adults: dto.adults,
            babies: dto.babies,
            children: dto.children,
            title: dto.title,
        });
    };

    return (
        <Page>
            <WrapperForm<OccupancyCreateFromInput>
                onSubmit={handleSubmit}
                options={{
                    mode: 'onChange',
                    resolver: zodResolver(occupancySchema),
                }}
            >
                <div className="mx-auto w-full space-y-6">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Создание правила размещения
                    </h1>

                    <div className="rounded-lg border bg-card p-6 shadow-sm">
                        <CreateForm />
                    </div>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            disabled={isPending}
                            className="min-w-28"
                        >
                            {isPending ? 'Сохранения...' : 'Сохранить'}
                        </Button>
                    </div>
                </div>
            </WrapperForm>
        </Page>
    );
}