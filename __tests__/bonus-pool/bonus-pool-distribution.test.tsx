// Test suite for the Bonus Pool Distribution component.
// The focus for the tests are:
// 1. Does the component display the correct header information?
// 2. Does the component correctly calculate the bonus quarter for a given quarter?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import BonusPoolDistribution from '../../app/ui/bonus-pool/bonus-pool-distribution'
import { mock_bonus_qualifiers, mock_agents, mock_transactions } from '../setup'

describe('Shows header information', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    test('Bonus pool distribution displays correct header information', async () => {
        vi.setSystemTime(new Date('01-01-2026'))
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('Q1 2026 Bonus Pool Distribution')).toBeDefined()
    })
    test('Bonus pool distribution displays total bonus pool information', async () => {
        vi.setSystemTime(new Date('01-01-2026'))
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('$9,500.00')).toBeDefined()
    })
    test('Bonus pool distribution displays qualifying agents information', async () => {
        vi.setSystemTime(new Date('01-01-2026'))
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('2 Agents')).toBeDefined()
    })
    test('Bonus pool distribution displays contributing agents information', async () => {
        vi.setSystemTime(new Date('01-01-2026'))
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getAllByText('3 Agents')).toBeDefined()
    })
})