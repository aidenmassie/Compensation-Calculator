// Tests for the quarterly bonus pool management component.
// The focus for the tests are:
// 1. Is the correct header information displayed?
// 2. Does the component's view bonus pool status section work?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import BonusPoolManagement from '../../app/ui/bonus-pool/bonus-pool-management'
import { mock_bonus_qualifiers } from '../setup'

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

describe('Shows most recent and upcoming qualifier', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    test('Bonus pool management displays missing recent and upcoming qualifier', async () => {
        vi.setSystemTime(new Date(2026, 12, 1))

        render(<BonusPoolManagement bonus_qualifiers={mock_bonus_qualifiers}/>)

        expect(screen.getByText('Latest bonus qualifier not set!')).toBeDefined()
        expect(screen.getByText('Upcoming bonus qualifier not set!')).toBeDefined()
    })

    test('Bonus pool management displays recent bonus qualifier', async () => {
        vi.setSystemTime(new Date(2027, 0, 1))

        render(<BonusPoolManagement bonus_qualifiers={  [...mock_bonus_qualifiers, { id: 'E', quarter: 1, year: 2027, qualifier_pc: 25000}]  }/>)

        expect(screen.getByText('Quarter 1 2027')).toBeDefined()
        expect(screen.getByText('Upcoming bonus qualifier not set!')).toBeDefined()
    })

    test('Bonus pool management displays upcoming bonus qualifier', async () => {
        vi.setSystemTime(new Date(2027, 0, 1))

        render(<BonusPoolManagement bonus_qualifiers={  [...mock_bonus_qualifiers, { id: 'E', quarter: 2, year: 2027, qualifier_pc: 25000}]  }/>)

        expect(screen.getByText('Latest bonus qualifier not set!')).toBeDefined()
        expect(screen.getByText('Quarter 2 2027')).toBeDefined()
    })
})