// Tests for the agent create form component.
// The focus for the tests are:
// 1. Is the correct header information displayed?

import { expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import CreateForm from '../../app/ui/management/agents/create-form'

describe('Shows header information', () => {
    test('Agent create form displays correct header information', async () => {
        render(<CreateForm />)
        expect(screen.getByText('Create Agent')).toBeDefined()
    })
})