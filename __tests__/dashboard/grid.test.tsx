// Test suite for the dashboard payment log components.
// The focus for the tests are:
// 1. Does the component show the correct information displayed for each sub-components?

import { beforeAll, afterAll, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import Grid from '../../app/ui/dashboard/grid'

import { mock_agents, mock_transactions, mock_reserve_balances, mock_pay_periods, mock_bonus_qualifiers } from '../setup'

describe('Grid displays correct information', () => {
    beforeAll(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-03-01'))
    })

    afterAll(() => {
        vi.useRealTimers()
    })

    test('Active agents', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('3 Agents')).toBeDefined()
    })
    test('YTD Production', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('$95,000.00')).toBeDefined()
    })
    test('QTD production', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('$160,000.00')).toBeDefined()
    })
    test('Total commissions', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('7 Transactions')).toBeDefined()
    })
    test('Reserve held', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('$4,720.00')).toBeDefined()
    })
    test.skip('Bonus pool', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('2')).toBeDefined()
    })
    test('Average PC', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('37,751.67 PC')).toBeDefined()
    })
    test.skip('Profit', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('2')).toBeDefined()
    })
    test('Bonus Qualifiers', async () => {
        render(<Grid agents={mock_agents} transactions={mock_transactions} 
            reserve_balances={mock_reserve_balances} pay_periods={mock_pay_periods} bonus_qualifiers={mock_bonus_qualifiers} />)
        expect(screen.getByText('4 Qualifiers')).toBeDefined()
    })
})