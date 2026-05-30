'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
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

const CreateAgent = FormSchema.omit({ id: true, reserveBalance: true, ytdPC: true, qtdPC: true, hireDate: true, status: true, terminationDate: true });
const UpdateAgent = FormSchema.omit({ id: true, ytdPC: true, qtdPC: true, hireDate: true, terminationDate: true });

export type State = {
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

export async function createAgent(prevState: State, formData: FormData) {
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

export async function updateAgent(id: string, prevState: State, formData: FormData) {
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