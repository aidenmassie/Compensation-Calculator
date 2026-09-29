// The focus for the tests are:
// 1. Display header information.

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import AgentPayout from '../../app/ui/reserve-payouts/agent-payout'

import { mock_reserve_balances } from '../setup'

console.log(mock_reserve_balances)
describe('Shows balance information', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })
    test('Agent Payout management displays correct agent information', async () => {
        vi.setSystemTime(new Date(2026, 6, 14))

        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)
        console.log(mock_reserve_balances)
        expect(screen.getByText('Agent 3')).toBeDefined()
        // expect(screen.getByText('Agent ID: A003 • Junior')).toBeDefined()
        // expect(screen.getByText('Terminated: 7/14/2026')).toBeDefined()
    })
    test('Agent Payout management displays correct balance information', async () => {
        vi.setSystemTime(new Date(2026, 6, 14))
        console.log(mock_reserve_balances)
        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getByText('$2,500.00')).toBeDefined()
        // expect(screen.getAllByText('$1,250.00')).toBeDefined()
        // expect(screen.getAllByText('Due Date: 1/14/2027')).toBeDefined()
        // expect(screen.getAllByText('Due Date: 7/14/2027')).toBeDefined()
    })
})