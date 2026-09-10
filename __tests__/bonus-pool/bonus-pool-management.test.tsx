// Tests for the quarterly bonus pool management component.
// The focus for the tests are:
// 1. Is the correct header information displayed?
// 2. Does the component's view bonus pool status section work?

import { expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import BonusPoolManagement from '../../app/ui/bonus-pool/bonus-pool-management'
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
        render(<BonusPoolManagement bonus_qualifiers={mock_bonus_qualifiers}/>)
        expect(screen.getByText('Quarterly Bonus Pool Management')).toBeDefined()
    })

    test('Bonus pool management\'s view bonus pool status section work', async () => {
        render(<BonusPoolManagement bonus_qualifiers={mock_bonus_qualifiers}/>)
        expect(screen.getByText('View Bonus Pool Status:')).toBeDefined()
    })
})