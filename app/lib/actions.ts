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
  hireDate: z.coerce.date(),
});

const CreateAgent = FormSchema.omit({ });

export type State = {
  errors?: {
    id?: string[];
    name?: string[];
    tier?: string[];
    hireDate?: string[];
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

    console.log(FormData)
    console.log(validatedFields)
    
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