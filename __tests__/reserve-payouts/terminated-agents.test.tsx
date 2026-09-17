// Tests for the Agent Management component.
// The focus for the tests are:
// 1. Display header information.
// 2. Display reserve balances.

import { expect, test, describe } from 'vitest'
import { render, screen } from '@testing-library/react'

import TerminatedAgents from '../../app/ui/reserve-payouts/terminated-agents'

import { mock_reserve_balances } from '../setup'

describe('Shows header information', () => {
    test('Reserve Payout management displays correct header information', async () => {
        render(<TerminatedAgents reserveBalances={[]}/>)
        expect(screen.getByText('Reserve Payout Management')).toBeDefined()
    })
})

describe('Shows reserve payout info', () => {
    test('No reserve balances shown', async () => {
        render(<TerminatedAgents reserveBalances={[]}/>)
        expect(screen.getByText('No terminated agents with reserve balances!')).toBeDefined()
    })
    test('Reserve balances shown', async () => {
        render(<TerminatedAgents reserveBalances={mock_reserve_balances}/>)
        expect(screen.getByText('Agent 3')).toBeDefined()
    })
})