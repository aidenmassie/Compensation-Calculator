// Test suite for the Agent Management component.
// The focus for the tests are:
// 1. Does the component display the correct agent information (id, termination date, etc.)?
// 2. Does the component include the correct due date information?
// 2. Does the component include the correct days information?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import AgentPayout from '../../app/ui/reserve-payouts/agent-payout'

import { mock_reserve_balances } from '../setup'

describe.skip('Agent payout shows correct agent and balance information', () => {

    test('Agent name, id, tier, and termination date are shown', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getByText('Agent 3')).toBeDefined()
        expect(screen.getByText('Agent ID: A003 • Junior')).toBeDefined()
        expect(screen.getByText('Terminated: 2026-07-14')).toBeDefined()
    })
    test('Agent balance is shown', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getByText('$2,500.00')).toBeDefined()
        expect(screen.getAllByText('$1,250.00')).toBeDefined()
    })
})

describe('Agent payout shows correct due date', () => {
    test('Payout due dates are correctly calculated', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getAllByText('Due Date: 2027-01-14')).toBeDefined()
        expect(screen.getAllByText('Due Date: 2027-07-14')).toBeDefined()
    })
})

describe('Agent payout calculates correct days until payout date', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        
    })
    afterEach(() => {
        vi.useRealTimers()
    })

    test('Date is prior to payout date', async () => {
        vi.setSystemTime(new Date('2027-01-07'))

        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getAllByText('Due in 7 days')).toBeDefined()
    })
    test('Date is on payout date', async () => {
        vi.setSystemTime(new Date('2027-01-14'))

        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getAllByText('Due in 0 days')).toBeDefined()
    })
    test('Date is after payout date', async () => {
        vi.setSystemTime(new Date('2027-01-21'))

        render(<AgentPayout reserveBalance={mock_reserve_balances[0]}/>)

        expect(screen.getAllByText('Overdue by 7 days')).toBeDefined()
    })
})