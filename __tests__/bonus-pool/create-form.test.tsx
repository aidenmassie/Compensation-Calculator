// Tests for the bonus qualifier create form component.
// The focus for the tests are:
// 1. Is the correct header information displayed?

import { expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import CreateForm from '../../app/ui/bonus-pool/create-form'
import { mock_bonus_qualifiers } from '../setup'

import { CreateBonusQualifier, BonusQualifierState } from '@/app/lib/actions'

vi.mock('../../app/lib/actions', () => ({
    createBonusQualifier: (prevState: BonusQualifierState,  formData: formData) => {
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

        mock_bonus_qualifiers.push(
            {
                id: '1',
                quarter: quarter,
                year: year,
                qualifier_pc: qualifier_pc,
            }
        )
    },
}));

describe('Shows header information', () => {
    test('Bonus pool management displays correct header information', async () => {
        render(<CreateForm />)
        expect(screen.getByText('Create Bonus Qualifier')).toBeDefined()
    })
    test('Bonus pool management displays correct header information', async () => {
        render(<CreateForm />)
        expect(screen.getByText('Create Bonus Qualifier')).toBeDefined()
    })
})