'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { fetchAgentById } from './data';
import { calculateCommissionRate, calculateBonusFunding, calculateReserve } from './utils';
import { Agents, ReserveBalancesTable } from './definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });



const BonusQualifierSchema = z.object({
  id: z.string(),
  quarter: z.coerce.number().gt(-1, {
    message: 'Please enter a valid quarter.'
  }),
  year: z.coerce.number().gt(-1, {
    message: 'Please enter a valid year.'
  }),
  qualifier_pc: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative PC.'
  }),
});


const CreateBonusQualifier = BonusQualifierSchema.omit({id: true});

export type PaymentState = {
  errors?: {
    id?: string[];
    agentId?: string[];
    payPeriodId?: string[];
    amount?: string[];
    paymentDate?: string[];
    paymentMethod?: string[];
    notes?: string[];
  };
  message?: string | null;
}

export type BonusQualifierState = {
  errors?: {
    id?: string[];
    quarter?: string[];
    year?: string[];
    qualifier_pc?: string[];
  };
  message?: string | null;
}


export async function deletePayment(id: string) {
  await sql`DELETE FROM payments WHERE id = ${id}`;
  revalidatePath('/compensation/payment-log');
}

export async function deleteBonusQualifier(id: string) {
  await sql`DELETE FROM bonus_qualifiers WHERE id = ${id}`;
  revalidatePath('/compensation-calculator/bonus-pool');
}


export async function createTransaction(id: string, agents: Array<Agents>, reserve_balances: Array<ReserveBalancesTable>, formData: any) {

  const mock_transaction = {
    id: '',
    agent_id: formData[1],
    client_id: formData[0],
    transaction_type: formData[4],
    trade_date: formData[5],
    post_date: formData[6],
    description: formData[8],
    gdc: formData[11],
    earned_amount: formData[17],
    production_credit: formData[20],
    pay_period_id: id,
    policy_credit: formData[21],
    business: formData[9],
    trade_rep: formData[3]
  }
  const agent_id = formData[1]; // rep code from reference in excel table
  const client_id = formData[0]; // client reference in excel table
  const trade_rep = formData[3]; // trade rep code reference in excel table
  const transaction_type = formData[4]; // trans type in excel table
  const trade_date = formData[5]; // trade/activity date in excel table
  const post_date = formData[6]; // post date in excel table
  const description = formData[8] // description date in excel table
  const business = formData[9] // business category in excel table
  const gdc = formData[11] // gross dealer commission in excel table
  const earned_amount = formData[17] // earned_amount in excel table
  const production_credit = formData[20] // production credit in excel table
  const policy_credit = formData[21] // policy credit in excel table

  const agent = agents.filter(agent => agent.agent_id == agent_id)[0]
  const reserve_balance = reserve_balances.filter(balance => balance.agent_id == agent_id)[0]
  var to_add = 0;

  if (reserve_balance.balance < 2500) {
    to_add = calculateReserve(agent, mock_transaction)
  }

  console.log(mock_transaction)
  try {
    await sql`
      INSERT INTO transactions (pay_period_id, agent_id, client_id, trade_rep, transaction_type, post_date, trade_date, description, business, gdc, earned_amount, production_credit, policy_credit)
        VALUES (${id}, ${agent_id}, ${client_id}, ${trade_rep}, ${transaction_type}, ${post_date}, ${trade_date}, ${description}, ${business}, ${gdc}, ${earned_amount}, ${production_credit}, ${policy_credit})
        `;
  } catch (error) {
    return {
      message: 'Database error: Failed to create transaction.',
    };
  }

  revalidatePath('/compensation-calculator/management');
  // redirect('/compensation/management');
}

export async function createBonusQualifier(prevState: BonusQualifierState,  formData: formData) {
  const validatedFields = CreateBonusQualifier.safeParse({
    quarter: formData.get('quarter'),
    year: formData.get('year'),
    qualifier_pc: formData.get('qualifier_pc')
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Bonus Qualifier.',
    };
  }

  const { quarter, year, qualifier_pc } = validatedFields.data;

  try {
    await sql`
      INSERT INTO bonus_qualifiers (quarter, year, qualifier_pc)
      VALUES (${quarter}, ${year}, ${qualifier_pc})
      `;
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Bonus Qualifier.',
    };
  }

  revalidatePath('/compensation-calculator/bonus-pool');
  redirect('/compensation-calculator/bonus-pool');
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