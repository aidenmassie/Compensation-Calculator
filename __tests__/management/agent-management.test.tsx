// Tests for the Agent Management component.
// The focus for the tests are:
// 1. Display header information.
// 2. Display a button that links to agent creation

import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

import AgentManagement from '../../app/ui/management/agents/agent-management'

test.skip('Agent management displays correct header information', () => {
    render(<AgentManagement />)

    expect(screen.getByText('Agent Management')).toBeDefined()

    expect(screen.getByText('ID')).toBeDefined()
    expect(screen.getByText('Name')).toBeDefined()
    expect(screen.getByText('Tier')).toBeDefined()
    expect(screen.getByText('YTD PC')).toBeDefined()
    expect(screen.getByText('QTD PC')).toBeDefined()
    expect(screen.getByText('Actions')).toBeDefined()
})

// test('Agent management has agent creation button', () => {
//     render(<AgentManagement />)

//     screen.getByText('Create Agent').click()

//     expect(screen.getByText('Create New Agent')).toBeDefined()
// })