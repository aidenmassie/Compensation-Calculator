'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { fetchAgentById } from './data';
import { calculateCommissionRate, calculateBonusFunding, calculateReserve, convertDateToNumber } from './utils';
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

const CreateTransaction = FormSchema.omit({ id: true, });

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

  // const mock_transaction = {
  //   id: '',
  //   agent_id: formData[1],
  //   client_id: formData[0],
  //   transaction_type: formData[4],
  //   trade_date: formData[5] instanceof Date ? convertDateToNumber(formData[5]) : formData[5],
  //   post_date: formData[6] instanceof Date ? convertDateToNumber(formData[6]) : formData[6],
  //   description: formData[8],
  //   gdc: formData[11],
  //   earned_amount: formData[17],
  //   production_credit: formData[20],
  //   pay_period_id: id,
  //   policy_credit: formData[21],
  //   business: formData[9],
  //   trade_rep: formData[3]
  // }

  const { agent_id, client_id, trade_rep, transaction_type, trade_date, post_date, description, business, gdc, earned_amount,
    production_credit, policy_credit
   } = validatedFields.data;

  const actual_trade_date = formData[5] instanceof Date ? convertDateToNumber(formData[5]) : formData[5]
  const actual_post_date = formData[6] instanceof Date ? convertDateToNumber(formData[6]) : formData[6]
  // const agent_id = formData[1]; // rep code from reference in excel table
  // const client_id = formData[0]; // client reference in excel table
  // const trade_rep = formData[3]; // trade rep code reference in excel table
  // const transaction_type = formData[4]; // trans type in excel table
  // const trade_date = formData[5]; // trade/activity date in excel table
  // const post_date = formData[6]; // post date in excel table
  // const description = formData[8] // description date in excel table
  // const business = formData[9] // business category in excel table
  // const gdc = formData[11] // gross dealer commission in excel table
  // const earned_amount = formData[17] // earned_amount in excel table
  // const production_credit = formData[20] // production credit in excel table
  // const policy_credit = formData[21] // policy credit in excel table


  // const agent = agents.filter(agent => agent.agent_id == agent_id)[0]
  // const reserve_balance = reserve_balances.filter(balance => balance.agent_id == agent_id)[0]
  // var to_add = 0;

  // if (reserve_balance.balance < 2500) {
  //   to_add = calculateReserve(agent, mock_transaction)
  // }

  // console.log(mock_transaction)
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