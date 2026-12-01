// Actions for managing the payments database

'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
    id: z.string(),
    agent_id: z.string(),
    pay_period_id: z.string(),
    amount: z.coerce.number(),
    date: z.coerce.string(),
    method: z.string(),
    notes: z.string()
});

const CreatePayment = FormSchema.omit({ id: true });
const UpdatePayment = FormSchema.omit({ id: true, agent_id: true, pay_period_id: true, date: true });

export type CreateState = {
    errors?: {
        agent_id?: string[];
        pay_period_id?: string[];
        amount?: string[];
        date?: string[];
        method?: string[];
        notes?: string[];
    };
    message?: string | null;
};

export type UpdateState = {
    errors?: {
        amount?: string[];
        method?: string[];
        notes?: string[];
    };
    message?: string | null;
};

// Creates a new payment
export async function createPayment(prevState: CreateState, formData: FormData) {

    const validatedFields = CreatePayment.safeParse({
        agent_id: formData.get('agent_id'),
        pay_period_id: formData.get('pay_period_id'),
        amount: formData.get('amount'),
        date: formData.get('date'),
        method: formData.get('method'),
        notes: formData.get('notes'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing fields. Failed to create payment.',
        };
    }

    const { agent_id, pay_period_id, amount, date, method, notes } = validatedFields.data;
    // Need to do this to ensure "empty" pay period ids properly pass into the database
    const id = pay_period_id == '' ? null : pay_period_id

    try {
        await sql`
      INSERT INTO payments (agent_id, pay_period_id, amount, date, method, notes)
      VALUES (${agent_id}, ${id}, ${amount}, ${date}, ${method}, ${notes})
      `;
    } catch (error) {
        return {
            message: 'Database error: Failed to create payment.',
        };
    }

    revalidatePath('/compensation-calculator/payment-log');
    redirect('/compensation-calculator/payment-log');
}

// Updates an existing payment
export async function updatePayment(id: string, prevState: UpdateState, formData: FormData) {
  const validatedFields = UpdatePayment.safeParse({
    amount: formData.get('amount'),
    method: formData.get('method'),
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Update Payment.',
    };
  }

  const { amount, method, notes } = validatedFields.data;

  try {
    await sql`
      UPDATE payments
      SET amount = ${amount}, method = ${method}, notes = ${notes}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.log(error)
    return {
      message: 'Database Error: Failed to Update Payment.',
    };
  }
  revalidatePath('/compensation-calculator/payment-log');
  redirect('/compensation-calculator/payment-log');
}

export async function deletePayment(id: string) {
  await sql`DELETE FROM payments WHERE id = ${id}`;
  revalidatePath('/compensation-calculator/payment-log');
}