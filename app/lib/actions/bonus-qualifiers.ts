'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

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

export type BonusQualifierState = {
  errors?: {
    id?: string[];
    quarter?: string[];
    year?: string[];
    qualifier_pc?: string[];
  };
  message?: string | null;
}

export async function createBonusQualifier(prevState: BonusQualifierState, formData: FormData) {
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

export async function deleteBonusQualifier(id: string) {
  await sql`DELETE FROM bonus_qualifiers WHERE id = ${id}`;
  revalidatePath('/compensation-calculator/bonus-pool');
}
