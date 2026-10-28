'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
    id: z.string(),
    agent_id: z.string(),
    name: z.string(),
    tier: z.string(),
    hire_date: z.coerce.date(),
    status: z.string(),
    termination_date: z.coerce.date()
});

const CreateAgent = FormSchema.omit({ id: true, status: true, termination_date: true });
const UpdateAgent = FormSchema.omit({ id: true, agent_id: true });

export type CreateState = {
    errors?: {
        agent_id?: string[];
        name?: string[];
        tier?: string[];
        hire_date?: string[];
    };
    message?: string | null;
};

export type UpdateState = {
    errors?: {
        name?: string[];
        tier?: string[];
        hire_date?: string[];
        status?: string[];
        termination_date?: string[];
    };
    message?: string | null;
};

export async function createAgent(prevState: CreateState, formData: FormData) {

    const validatedFields = CreateAgent.safeParse({
        agent_id: formData.get('agent_id'),
        name: formData.get('name'),
        tier: formData.get('tier'),
        hire_date: formData.get('hire_date'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing fields. Failed to create agent.',
        };
    }

    const { agent_id, name, tier, hire_date } = validatedFields.data;

    try {
        await sql`
        WITH inserted_agent AS
            (INSERT INTO agents (agent_id, name, tier, hire_date) VALUES (${agent_id}, ${name}, ${tier}, ${hire_date}) RETURNING agent_id)
        INSERT INTO reserve_balances (agent_id)
            SELECT agent_id
            FROM inserted_agent
    `;
    } catch (error) {
        return {
            message: 'Database error. Failed to create agent.',
        };
    }

    revalidatePath('/compensation-calculator/management');
    redirect('/compensation-calculator/management');
}

export async function updateAgent(id: string, prevState: UpdateState, formData: FormData) {
    const validatedFields = UpdateAgent.safeParse({
        name: formData.get('name'),
        tier: formData.get('tier'),
        hire_date: formData.get('hire_date'),
        status: formData.get('status'),
        termination_date: formData.get('termination_date')
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing fields. Failed to update agent.',
        };
    }

    const { name, tier, status, termination_date } = validatedFields.data;
    const terminationDate = (status == 'Terminated' ? termination_date : null);

    try {
        await sql`
        UPDATE agents
        SET name = ${name}, tier = ${tier}, status = ${status}, termination_date = ${terminationDate}
        WHERE id = ${id}
    `;
    } catch (error) {
        return {
            message: 'Database error: Failed to update agent.',
        };
    }
    revalidatePath('/compensation-calculator/management');
    redirect('/compensation-calculator/management');
}

export async function payoutAgent(id: string, payout: number) {

    const date = new Date().toISOString().split('T')[0];

    if (payout == 1) {
    await sql`
      UPDATE reserve_balances
        SET first_payout_date = ${date}, balance = balance - payout
      WHERE agent_id = ${id}
    `;
    }
    else {
    await sql`
      UPDATE reserve_balances
        SET second_payout_date = ${date}, balance = balance - payout
      WHERE agent_id = ${id}
      `;
    }

    revalidatePath('/compensation-calculator/reserve-payouts');
}