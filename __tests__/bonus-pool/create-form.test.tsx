// Tests for the bonus qualifier create form component.
// The focus for the tests are:
// 1. Is the correct header information displayed?

import { expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import CreateForm from '../../app/ui/bonus-pool/create-form'
import { mock_bonus_qualifiers } from '../setup'

vi.mock('../../app/lib/data', () => ({
    fetchBonusQualifers: () => Promise.resolve([
        {
            id: 'A',
            quarter: 1,
            year: 2026,
            qualifer_pc: 20000
        },
        {
            id: 'B',
            quarter: 2,
            year: 2026,
            qualifer_pc: 25000
        },
        {
            id: 'C',
            quarter: 3,
            year: 2026,
            qualifer_pc: 22000
        },
        {
            id: 'D',
            quarter: 4,
            year: 2026,
            qualifer_pc: 18000
        },
    ]),
}));

describe('Shows header information', () => {
    test('Bonus pool management displays correct header information', async () => {
        render(<CreateForm />)
        expect(screen.getByText('Create Bonus Qualifier')).toBeDefined()
    })
})