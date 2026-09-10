'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { fetchAgentById } from './data';
import { calculateCommissionRate, calculateBonusFunding } from './utils';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const AgentFormSchema = z.object({
  id: z.string(),
  name: z.string().min(1, {
    error: "Please enter a name."
  }),
  tier: z.enum(['Junior', 'Senior', 'Agent', 'Executive'], {
    error: (issue) => issue.input === undefined
      ? "Please select a tier."
      : "Not a string."
  }),
  reserveBalance: z.coerce.number().gt(1, {
    message: 'Please enter a non-negative amount greater than 1.'
  }),
  ytdPC: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  qtdPC: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  hireDate: z.coerce.date(),
  status: z.enum(['Active', 'Terminated'], {
    error: (issue) => issue.input === undefined
      ? "Please select a status."
      : "Not a string."
  }),
  terminationDate: z.coerce.date(),
  firstReservePayment: z.coerce.number(),
  firstReservePayoutPaid: z.coerce.boolean(),
  firstReservePayoutDate: z.coerce.date(),
  secondReservePayment: z.coerce.number(),
  secondReservePayoutPaid: z.coerce.boolean(),
  secondReservePayoutDate: z.coerce.date(),
});

const PaymentFormSchema = z.object({
  id: z.string(),
  agentId: z.string(),
  payPeriodId: z.string(),
  amount: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  paymentDate: z.coerce.date(),
  paymentMethod: z.enum(['Direct Deposit', 'Check', 'Wire Transfer', 'Cash', 'Other'], {
    error: (issue) => issue.input === undefined
      ? "Please select a payment method."
      : "Not a string."
  }),
  notes: z.string(),
});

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

const CreateAgent = AgentFormSchema.omit({
  id: true, ytdPC: true, qtdPC: true, status: true,
  terminationDate: true, firstReservePayment: true, firstReservePayoutPaid: true, firstReservePayoutDate: true,
  secondReservePayment: true, secondReservePayoutPaid: true, secondReservePayoutDate: true,
});
const UpdateAgent = AgentFormSchema.omit({
  id: true, ytdPC: true, qtdPC: true,
  terminationDate: true, firstReservePayment: true, firstReservePayoutPaid: true, firstReservePayoutDate: true,
  secondReservePayment: true, secondReservePayoutPaid: true, secondReservePayoutDate: true,
});


const CreatePayment = PaymentFormSchema.omit({ id: true, paymentDate: true });
const UpdatePayment = PaymentFormSchema.omit({ id: true, agentId: true, payPeriodId: true, paymentDate: true });

const CreateBonusQualifier = BonusQualifierSchema.omit({id: true});

export type AgentState = {
  errors?: {
    id?: string[];
    name?: string[];
    tier?: string[];
    reserveBalance?: string[];
    ytdPC?: string[];
    qtdPC?: string[];
    hireDate?: string[];
    status?: string[];
    terminationDate?: string[];
  };
  message?: string | null;
};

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

export async function createAgent(prevState: AgentState, formData: FormData) {

  const validatedFields = CreateAgent.safeParse({
    name: formData.get('name'),
    tier: formData.get('tier'),
    reserveBalance: formData.get('reserveBalance'),
    hireDate: formData.get('hireDate'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Agent.',
    };
  }

  const { name, tier, reserveBalance, hireDate } = validatedFields.data;
  const reservePayment = reserveBalance * 0.5;

  try {
    await sql`
      INSERT INTO agents (name, tier, "hireDate", "reserveBalance", "firstReservePayment", "secondReservePayment")
      VALUES (${name}, ${tier}, ${hireDate}, ${reserveBalance}, ${reservePayment}, ${reservePayment})
      `;
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Agent.',
    };
  }

  revalidatePath('/compensation/management');
  redirect('/compensation/management');
}

export async function updateAgent(id: string, prevState: AgentState, formData: FormData) {
  const validatedFields = UpdateAgent.safeParse({
    name: formData.get('name'),
    tier: formData.get('tier'),
    reserveBalance: formData.get('reserveBalance'),
    hireDate: formData.get('hireDate'),
    status: formData.get('status'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Update Agent.',
    };
  }

  const { name, tier, reserveBalance, hireDate, status } = validatedFields.data;
  const terminationDate = (status == 'Terminated' ? new Date().toISOString().split('T')[0] : null);

  try {
    await sql`
      UPDATE agents
      SET name = ${name}, tier = ${tier}, "reserveBalance" = ${reserveBalance}, "hireDate" = ${hireDate}, status = ${status}, "terminationDate" = ${terminationDate}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.log(error)
    return {
      message: 'Database Error: Failed to Update Agent.',
    };
  }
  revalidatePath('/compensation/management');
  redirect('/compensation/management');
}

export async function payoutAgent(id: string, payout: number, prevState: AgentState) {

  const date = new Date().toISOString().split('T')[0];

  try {
    if (payout == 1) {
      await sql`
      UPDATE agents
      SET "firstReservePayoutPaid" = 'true', "firstReservePayoutDate" = ${date}
      WHERE id = ${id}
    `;
    }
    else {
      await sql`
      UPDATE agents
      SET "secondReservePayoutPaid" = 'true', "secondReservePayoutDate" = ${date}
      WHERE id = ${id}
      `;
    }
  } catch (error) {
    console.log(error)
    return {
      message: 'Database Error: Failed to Pay Agent.',
    };
  }
  revalidatePath('/compensation/reserve-payouts');
}

export async function createPayment(prevState: PaymentState, formData: FormData) {

  const validatedFields = CreatePayment.safeParse({
    agentId: formData.get('agentId'),
    payPeriodId: formData.get('payPeriodId'),
    amount: formData.get('amount'),
    paymentMethod: formData.get('paymentMethod'),
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Payment.',
    };
  }

  const { agentId, payPeriodId, amount, paymentMethod, notes } = validatedFields.data;
  const payId = (payPeriodId == '' ? null : payPeriodId);
  const payNotes = (notes == '' ? null : notes);
  const date = new Date().toISOString().split('T')[0];

  try {
    await sql`
      INSERT INTO payments ("agentId", "payPeriodId", amount, "paymentDate", "paymentMethod", notes)
      VALUES (${agentId}, ${payId}, ${amount}, ${date}, ${paymentMethod}, ${payNotes})
      `;
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Payment.',
    };
  }

  revalidatePath('/compensation/payment-log');
  redirect('/compensation/payment-log');
}

export async function deletePayment(id: string) {
  await sql`DELETE FROM payments WHERE id = ${id}`;
  revalidatePath('/compensation/payment-log');
}

export async function deleteBonusQualifier(id: string) {
  await sql`DELETE FROM bonus_qualifiers WHERE id = ${id}`;
  revalidatePath('/compensation-calculator/bonus-pool');
}

export async function updatePayment(id: string, prevState: PaymentState, formData: FormData) {
  const validatedFields = UpdatePayment.safeParse({
    amount: formData.get('amount'),
    paymentMethod: formData.get('paymentMethod'),
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Update Payment.',
    };
  }

  const { amount, paymentMethod, notes } = validatedFields.data;

  try {
    await sql`
      UPDATE payments
      SET amount = ${amount}, "paymentMethod" = ${paymentMethod}, notes = ${notes}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.log(error)
    return {
      message: 'Database Error: Failed to Update Payment.',
    };
  }
  revalidatePath('/compensation/payment-log');
  redirect('/compensation/payment-log');
}

export async function createTransaction(id: string, formData) {

  const agent_id = formData[1];
  const client_id = formData[0];
  const trade_rep = formData[3];
  const transaction_type = formData[4];
  const trade_date = formData[5].toISOString().split('T')[0]
  const post_date = formData[6].toISOString().split('T')[0]
  const description = formData[8]
  const business = formData[9]
  const gdc = formData[11]
  const earned_amount = formData[17]
  const production_credit = formData[20]
  const policy_credit = formData[21]

  // const reservePayment = reserveBalance * 0.5;

  try {
    await sql`
      INSERT INTO transactions (pay_period_id, agent_id, client_id, trade_rep, transaction_type, post_date, trade_date, description, business, gdc, earned_amount, production_credit, policy_credit)
      VALUES (${id}, ${agent_id}, ${client_id}, ${trade_rep}, ${transaction_type}, ${post_date}, ${trade_date}, ${description}, ${business}, ${gdc}, ${earned_amount}, ${production_credit}, ${policy_credit})
      `;
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Transaction.',
    };
  }

  revalidatePath('/compensation/dashboard');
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