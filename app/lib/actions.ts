'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const AgentFormSchema = z.object({
  id: z.string(),
  name: z.string().min(1,{
    error: "Please enter a name."
  }),
  tier: z.enum(['Junior', 'Senior', 'Agent', 'Executive'],{
    error: (issue) => issue.input === undefined 
    ? "Please select a tier." 
    : "Not a string." 
  }),
  reserveBalance: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  ytdPC: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  qtdPC: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  hireDate: z.coerce.date(),
  status: z.enum(['Active', 'Terminated'],{
    error: (issue) => issue.input === undefined 
    ? "Please select a status." 
    : "Not a string." 
  }),
  terminationDate: z.coerce.date(),
});

const PaymentFormSchema = z.object({
  id: z.string(),
  agentId: z.string(),
  payPeriodId: z.string(),
  amount: z.coerce.number().gt(-1, {
    message: 'Please enter a non-negative amount.'
  }),
  paymentDate: z.coerce.date(),
  paymentMethod: z.enum(['Direct Deposit', 'Check', 'Wire Transfer', 'Cash', 'Other'],{
    error: (issue) => issue.input === undefined 
    ? "Please select a payment method." 
    : "Not a string." 
  }),
  notes: z.string(),
});

const CreateAgent = AgentFormSchema.omit({ id: true, reserveBalance: true, ytdPC: true, qtdPC: true, hireDate: true, status: true, terminationDate: true });
const UpdateAgent = AgentFormSchema.omit({ id: true, ytdPC: true, qtdPC: true, hireDate: true, terminationDate: true });
const CreatePayment = PaymentFormSchema.omit({ id: true, paymentDate: true });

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

export async function createAgent(prevState: AgentState, formData: FormData) {
    // Validate form using Zod
    const validatedFields = CreateAgent.safeParse({
        name: formData.get('name'),
        tier: formData.get('tier'),
    });
    
    // If form validation fails, return errors early. Otherwise, continue.
    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Missing Fields. Failed to Create Agent.',
      };
    }

    // Prepare data for insertion into the database
    const { name, tier } = validatedFields.data;
    const date = new Date().toISOString().split('T')[0];

    // Insert data into the database
    try {
      await sql`
      INSERT INTO agents (name, tier, "hireDate")
      VALUES (${name}, ${tier}, ${date})
      `;
    } catch (error) {
      // If a database error occurs, return a more specific error.
      return {
        message: 'Database Error: Failed to Create Agent.',
      };
    }
    
    // Revalidate the cache for the invoices page and redirect the user.
    revalidatePath('/management');
    redirect('/management');
}

export async function updateAgent(id: string, prevState: AgentState, formData: FormData) {
  const validatedFields  = UpdateAgent.safeParse({
    name: formData.get('name'),
    tier: formData.get('tier'),
    reserveBalance: formData.get('reserveBalance'),
    status: formData.get('status'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Update Agent.',
    };
  }

  const { name, tier, reserveBalance, status } = validatedFields.data;
  const date = (status == 'Terminated' ? new Date().toISOString().split('T')[0] : null);
 
  try {
    await sql`
      UPDATE agents
      SET name = ${name}, tier = ${tier}, "reserveBalance" = ${reserveBalance}, status = ${status}, "terminationDate" = ${date}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.log(error)
    return {
      message: 'Database Error: Failed to Update Agent.',
    };
  }
  revalidatePath('/management');
  redirect('/management');
}

export async function createPayment(prevState: PaymentState, formData: FormData) {
    // Validate form using Zod
    const validatedFields = CreatePayment.safeParse({
        agentId: formData.get('agentId'),
        payPeriodId: formData.get('payPeriodId'),
        amount: formData.get('amount'),
        paymentMethod: formData.get('paymentMethod'),
        notes: formData.get('notes'),
    });

    // If form validation fails, return errors early. Otherwise, continue.
    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Missing Fields. Failed to Create Payment.',
      };
    }

    // Prepare data for insertion into the database
    const { agentId, payPeriodId, amount, paymentMethod, notes } = validatedFields.data;
    const payId = (payPeriodId == '' ? null : payPeriodId);
    const payNotes = (notes == '' ? null : notes);
    const date = new Date().toISOString().split('T')[0];

    // Insert data into the database
    try {
      await sql`
      INSERT INTO payments ("agentId", "payPeriodId", amount, "paymentDate", "paymentMethod", notes)
      VALUES (${agentId}, ${payId}, ${amount}, ${date}, ${paymentMethod}, ${payNotes})
      `;
    } catch (error) {
      // If a database error occurs, return a more specific error.
      return {
        message: 'Database Error: Failed to Create Payment.',
      };
    }
    
    // Revalidate the cache for the invoices page and redirect the user.
    revalidatePath('/payment-log');
    redirect('/payment-log');
}