// Test suite for the Agent Management component.
// The focus for the tests are:
// 1. Does the component display the correct agent information (id, termination date, etc.)?
// 2. Does the component include the correct due date information?
// 3. Does the component include the correct days information?
// 4. Does the component block the second payout until the first payout is done?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import AgentPayout from '../../app/ui/reserve-payouts/agent-payout'

import { mock_reserve_balances } from '../setup'

describe('Agent payout shows correct agent and balance information', () => {

    test('Agent name, id, tier, and termination date are shown', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

        expect(screen.getByText('Agent 3')).toBeDefined()
        expect(screen.getByText('Agent ID: A003 • Junior')).toBeDefined()
        expect(screen.getByText('Terminated: 2026-07-14')).toBeDefined()
    })
    test('Agent balance is shown', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

        expect(screen.getByText('$2,500.00')).toBeDefined()
        expect(screen.getAllByText('$1,250.00')).toBeDefined()
    })
})

describe('Agent payout shows correct due date', () => {
    test('Payout due dates are correctly calculated', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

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

        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

        expect(screen.getAllByText('Due in 7 days')).toBeDefined()
    })
    test('Date is on payout date', async () => {
        vi.setSystemTime(new Date('2027-01-14'))

        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

        expect(screen.getAllByText('Due in 0 days')).toBeDefined()
    })
    test('Date is after payout date', async () => {
        vi.setSystemTime(new Date('2027-01-21'))

        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

        expect(screen.getAllByText('Overdue by 7 days')).toBeDefined()
    })
})

describe('Agent payout blocks second payout option until first payout completes', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2027-01-07'))
    })
    afterEach(() => {
        vi.useRealTimers()
    })

    test('Second payout option is initially blocked', async () => {
        render(<AgentPayout reserveBalance={mock_reserve_balances[2]}/>)

        expect(screen.getAllByText('Awaiting completion of 6-month payout')).toBeDefined()
    })
    test('Second payout option unlocks after first payout completion', async () => {
        render(<AgentPayout reserveBalance={ {...mock_reserve_balances[2], first_payout_date: new Date('2027-01-07')} }/>)

        expect(screen.getAllByText('Date: 2027-01-07')).toBeDefined()
    })
    test("'All paid' text appears after both payouts completion", async () => {
        render(<AgentPayout reserveBalance={ {...mock_reserve_balances[2], first_payout_date: new Date('2027-01-07'), second_payout_date: new Date('2027-01-07')} }/>)

        expect(screen.getAllByText('All payouts complete!')).toBeDefined()
    })
})