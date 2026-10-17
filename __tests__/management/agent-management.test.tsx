// Test suite for the Agent Management component.
// The focus for the tests are:
// 1. Does the component display the correct header information?
// 2. Does the component include the correct link for creating a new agent?
// 3. Does the component list all active agents and their correct information?
// 4. Does the component include the correct links for editing and creating active agents?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import AgentManagement from '../../app/ui/management/agent-management'

import { mock_agents, mock_transactions } from '../setup'
import { convertNumberToDate } from '@/app/lib/utils'

describe('Agent management component displays correct header information', () => {
    test(`"Agent Management" is header title`, () => {
        render(<AgentManagement agents={mock_agents} transactions={mock_transactions} />)

        expect(screen.getByText('Agent Management')).toBeDefined()
    })
})

describe('Agent management component displays active agent list', () => {
    const year = new Date().getFullYear()

    const active_agents = mock_agents.filter(agent =>
        agent.status != 'Terminated')
    const yearly_transactions = mock_transactions.filter(transaction =>
        convertNumberToDate(transaction.post_date).getFullYear() == year)

    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    test(`All active agent names are shown`, () => {
        render(<AgentManagement agents={active_agents} transactions={yearly_transactions} />)

        expect(screen.getByText('Agent 1')).toBeDefined()
        expect(screen.getByText('Agent 2')).toBeDefined()
        expect(screen.getByText('Agent 4')).toBeDefined()
    })
    test(`All active agent PC are correctly calculated`, () => {
        vi.setSystemTime(new Date('08-07-2026'))

        render(<AgentManagement agents={active_agents} transactions={yearly_transactions} />)

        // quarterly pc
        expect(screen.getByText('5.00')).toBeDefined()
        expect(screen.getByText('5,000.00')).toBeDefined()
        expect(screen.getByText('250.00')).toBeDefined()

        // ytd pc
        expect(screen.getByText('48,005.00')).toBeDefined()
        expect(screen.getByText('45,000.00')).toBeDefined()
        expect(screen.getByText('20,250.00')).toBeDefined()
    })
    test.skip('All active agent edit/view links are correct', () => {
        render(<AgentManagement agents={mock_agents} transactions={mock_transactions} />)
    })
})