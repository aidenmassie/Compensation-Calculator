'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
    id: z.string(),
    start_date: z.coerce.date(),
    end_date: z.coerce.date(),
    label: z.string(),
    creation_date: z.coerce.date(),
});

const CreatePayPeriod = FormSchema.omit({ id: true, creation_date: true });

export type CreateState = {
    errors?: {
        start_date?: string[];
        end_date?: string[];
        label?: string[];
    };
    message?: string | null;
};


export async function createPayPeriod(prevState: CreateState, formData: FormData) {

    const validatedFields = CreatePayPeriod.safeParse({
        start_date: formData.get('start_date'),
        end_date: formData.get('end_date'),
        label: formData.get('label'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing fields. Failed to create pay period.',
        };
    }

    const { start_date, end_date, label } = validatedFields.data;

    const pay_date = new Date(end_date);
    pay_date.setDate(pay_date.getDate() + 10);

    const final_label = label || `${start_date.toISOString().split('T')[0]} to ${end_date.toISOString().split('T')[0]}`;
    const creation_date = new Date().toISOString().split('T')[0];

    try {
        await sql`
        INSERT INTO pay_periods (start_date, end_date, pay_date, label, creation_date)
        VALUES (${start_date}, ${end_date}, ${pay_date}, ${final_label}, ${creation_date})
    `;
    } catch (error) {
        return {
            message: 'Database error. Failed to create pay period.',
        };
    }

    revalidatePath('/compensation-calculator/management');
    redirect('/compensation-calculator/management');
}
