// Tests for the quarterly bonus pool distribution component.
// The focus for the tests are:
// 1. Is the correct header information displayed?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import BonusPoolDistribution from '../../app/ui/bonus-pool/bonus-pool-distribution'
import { mock_bonus_qualifiers, mock_agents, mock_transactions } from '../setup'

describe('Shows header information', () => {
    test('Bonus pool distribution displays correct header information', async () => {
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('Q1 2026 Bonus Pool Distribution')).toBeDefined()
    })
    test('Bonus pool distribution displays total bonus pool information', async () => {
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('$6,500.00')).toBeDefined()
    })
    test('Bonus pool distribution displays qualifying agents information', async () => {
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('2 Agents')).toBeDefined()
    })
    test('Bonus pool distribution displays contributing agents information', async () => {
        render(<BonusPoolDistribution bonus_qualifier={mock_bonus_qualifiers[0]} agents={mock_agents} transactions={mock_transactions}/>)
        expect(screen.getByText('3 Agents')).toBeDefined()
    })
})