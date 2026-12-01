// Tests for the Agent Management component.
// The focus for the tests are:
// 1. Display header information.
// 2. Display reserve balances.

import { expect, test, describe } from 'vitest'
import { render, screen } from '@testing-library/react'

import TerminatedAgents from '../../app/ui/reserve-payouts/terminated-agents'

import { mock_reserve_balances } from '../setup'

const mock_terminationed_reserves = mock_reserve_balances.filter(reserve => 
    reserve.termination_date != null)

describe('Shows header information', () => {
    test('Reserve Payout management displays correct header information', async () => {
        render(<TerminatedAgents reserveBalances={[]}/>)
        expect(screen.getByText('Payout Management')).toBeDefined()
    })
})

describe('Agent payout shows correct agent and balance information', () => {

    test('Agent name, id, tier, and termination date are shown', async () => {
        render(<TerminatedAgents reserveBalances={mock_terminationed_reserves}/>)

        expect(screen.getByText('Agent 3')).toBeDefined()
        expect(screen.getByText('Agent ID: A003 • Junior')).toBeDefined()
        expect(screen.getByText('Terminated: 2026-07-14')).toBeDefined()
    })
    test('Agent balance is shown', async () => {
        render(<TerminatedAgents reserveBalances={mock_terminationed_reserves}/>)

        expect(screen.getByText('$2,500.00')).toBeDefined()
        expect(screen.getAllByText('$1,250.00')).toBeDefined()
    })
})