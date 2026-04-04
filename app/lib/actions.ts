'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
  id: z.string().min(1,{
    error: "Please enter an id."
  }),
  name: z.string().min(1,{
    error: "Please enter a name."
  }),
  tier: z.enum(['Junior', 'Senior', 'Agent', 'Executive'],{
    error: (issue) => issue.input === undefined 
    ? "Please enter a tier." 
    : "Not a string." 
  }),
  reserveBalance: z.coerce.number().gt(0, {
    message: 'Please enter an amount greater than $0.'
  }),
  ytdPC: z.coerce.number().gt(0, {
    message: 'Please enter an amount greater than $0.'
  }),
  qtdPC: z.coerce.number().gt(0, {
    message: 'Please enter an amount greater than $0.'
  }),
  hireDate: z.coerce.date(),
  status: z.enum(['Active', 'Terminated'],{
    error: (issue) => issue.input === undefined 
    ? "Please enter a status." 
    : "Not a string." 
  }),
  terminationDate: z.coerce.date(),
});

const CreateAgent = FormSchema.omit({ });
const UpdateAgent = FormSchema.omit({ });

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
        id: formData.get('id'),
        name: formData.get('name'),
        tier: formData.get('tier'),
        hireDate: formData.get('hireDate'),
    });
    
    // If form validation fails, return errors early. Otherwise, continue.
    if (!validatedFields.success) {
        return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Missing Fields. Failed to Create Agent.',
        };
    }

    // Prepare data for insertion into the database
    const { id, name, tier, hireDate } = validatedFields.data;
    const date = hireDate.toISOString().split('T')[0];

    // Insert data into the database
    try {
        await sql`
        INSERT INTO agents (id, name, tier, "reserveBalance", "ytdPC", "qtdPC", "hireDate", status)
        VALUES (${id}, ${name}, ${tier}, 0, 0, 0, ${date}, 'Active')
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

export async function updateAgent(originalId: string, prevState: State, formData: FormData) {
  console.log(originalId)
  console.log(formData)
  const validatedFields  = UpdateAgent.safeParse({
    id: formData.get('id'),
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
 
  const { id, name, tier, reserveBalance, status } = validatedFields.data;
 
  try {
  await sql`
    UPDATE agents
    SET id = ${id}, name = ${name}, tier = ${tier}, "reserveBalance" = ${reserveBalance}, status = ${status}
    WHERE id = ${originalId}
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