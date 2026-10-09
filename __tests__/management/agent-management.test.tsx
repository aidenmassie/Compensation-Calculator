// Tests for the Agent Management component.
// The focus for the tests are:
// 1. Display header information.
// 2. Display a button that links to agent creation

import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

import AgentManagement from '../../app/ui/management/agent-management'
import { mock_agents, mock_transactions } from '../setup'

test('Agent management displays correct header information', () => {
    render(<AgentManagement agent={mock_agents} transactions={mock_transactions}/>)

    expect(screen.getByText('Agent Management')).toBeDefined()
})

// test('Agent management has agent creation button', () => {
//     render(<AgentManagement />)

//     screen.getByText('Create Agent').click()

//     expect(screen.getByText('Create New Agent')).toBeDefined()
// })