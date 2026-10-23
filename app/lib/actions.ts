'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { convertDateToNumber } from './utils';
import { Agents, ReserveBalancesTable } from './definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
  id: z.string(),
  agent_id: z.string(),
  client_id: z.string(),
  transaction_type: z.string(),
  trade_date: z.coerce.number(),
  post_date: z.coerce.number(),
  description: z.string(),
  gdc: z.coerce.number(),
  earned_amount: z.coerce.number(),
  production_credit: z.coerce.number(),
  pay_period_id: z.string(),
  policy_credit: z.coerce.number(),
  business: z.string(),
  trade_rep: z.string(),
});

const LogSchema = z.object({
  id: z.string(),
  balance: z.coerce.number(),
  balance_change: z.coerce.number(),
  pay_period_id: z.string(),
  agent_id: z.string(),
});

const CreateTransaction = FormSchema.omit({ id: true, });
const CreateLog = LogSchema.omit({ id: true, });

export type CreateState = {
    errors?: {
        id?: string[];
        agent_id?: string[];
        client_id?: string[];
        transaction_type?: string[];
        trade_date?: string[];
        post_date?: string[];
        description?: string[];
        gdc?: string[];
        earned_amount?: string[];
        production_credit?: string[];
        pay_period_id?: string[];
        policy_credit?: string[];
        business?: string[];
        trade_rep?: string[];
    };
    message?: string | null;
};

export type CreateLogState = {
    errors?: {
      id?: string[];
      balance?: string[];
      balance_change?: string[];
      pay_period_id?: string[];
      agent_id?: string[];
    };
    message?: string | null;
};

export async function createTransaction(id: string, agents: Array<Agents>, reserve_balances: Array<ReserveBalancesTable>, formData: any) {

  const validatedFields = CreateTransaction.safeParse({
    agent_id: formData[1],
    client_id: formData[0],
    transaction_type: formData[4],
    // we may need to convert the trade/post date columns from date formats from older tables.
    trade_date: formData[5] instanceof Date ? convertDateToNumber(formData[5]) : formData[5],
    post_date: formData[6] instanceof Date ? convertDateToNumber(formData[6]) : formData[6],
    description: formData[8],
    gdc: formData[11],
    earned_amount: formData[17],
    production_credit: formData[20],
    pay_period_id: id,
    policy_credit: formData[21],
    business: formData[9],
    trade_rep: formData[3]
  });

  if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing fields. Failed to create payment.',
        };
    }

  const { agent_id, client_id, trade_rep, transaction_type, trade_date, post_date, description, business, gdc, earned_amount,
    production_credit, policy_credit
   } = validatedFields.data;

  const actual_trade_date = formData[5] instanceof Date ? convertDateToNumber(formData[5]) : formData[5]
  const actual_post_date = formData[6] instanceof Date ? convertDateToNumber(formData[6]) : formData[6]

  try {
    await sql`
      INSERT INTO transactions (pay_period_id, agent_id, client_id, trade_rep, transaction_type, post_date, trade_date, description, business, gdc, earned_amount, production_credit, policy_credit)
        VALUES (${id}, ${agent_id}, ${client_id}, ${trade_rep}, ${transaction_type}, ${actual_post_date}, ${actual_trade_date}, ${description}, ${business}, ${gdc}, ${earned_amount}, ${production_credit}, ${policy_credit})
        `;
  } catch (error) {
    return {
      message: 'Database error: Failed to create transaction.',
    };
  }

  revalidatePath('/compensation-calculator/management');
  // redirect('/compensation/management');
}


export async function createBonusLog(formData: any) {

    // const validatedFields = CreateLog.safeParse({
    //     balance: formData.get('balance'),
    //     balance_change: formData.get('balance_change'),
    //     pay_period_id: formData.get('pay_period_id'),
    //     agent_id: formData.get('agent_id'),
    // });

    // if (!validatedFields.success) {
    //     return {
    //         errors: validatedFields.error.flatten().fieldErrors,
    //         message: 'Missing fields. Failed to create bonus log.',
    //     };
    // }

    const balance = formData.balance
    const balance_change = formData.balance_change
    const pay_period_id = formData.pay_period_id
    const agent_id = formData.agent_id

    try {
        await sql`
      INSERT INTO reserve_logs (balance, balance_change, pay_period_id, agent_id)
      VALUES (${balance}, ${balance_change}, ${pay_period_id}, ${agent_id})
      `;
    } catch (error) {
        return {
            message: 'Database error: Failed to create bonus log.',
        };
    }
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}