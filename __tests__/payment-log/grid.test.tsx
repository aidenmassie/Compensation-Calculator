// Tests for the payment log grid components.
// The focus for the tests are:
// 1. Is the correct information displayed for each sub-components?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import Grid from '../../app/ui/payment-log/grid'

import { mock_payments } from '../setup'

describe('Grid displays correct payment information', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    test('Yearly payments', async () => {
        vi.setSystemTime(new Date(2026, 2, 1))
        render(<Grid payments={mock_payments}/>)
        expect(screen.getByText('$1,675.00')).toBeDefined()
    })
    test('Total payments', async () => {
        vi.setSystemTime(new Date(2026, 2, 1))
        render(<Grid payments={mock_payments}/>)
        expect(screen.getByText('3')).toBeDefined()
    })
    test('Monthly payments', async () => {
        vi.setSystemTime(new Date(2026, 2, 1))
        render(<Grid payments={mock_payments}/>)
        expect(screen.getByText('$175.00')).toBeDefined()
    })
    test('Unique agents', async () => {
        vi.setSystemTime(new Date(2026, 2, 1))
        render(<Grid payments={mock_payments}/>)
        expect(screen.getByText('2')).toBeDefined()
    })
})