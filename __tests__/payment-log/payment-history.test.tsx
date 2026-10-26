// Test suite for the payment history components.
// The focus for the tests are:
// 1. Does the component display the correct header information?
// 2. Does the component show a no payments text when no payments are logged?
// 3. Does the component show all logged payments

import { expect, test, describe } from 'vitest'
import { render, screen } from '@testing-library/react'

import PaymentHistory from '../../app/ui/payment-log/payment-history'

import { mock_payments } from '../setup'

describe('Payment history component displays correct header information', () => {
    test(`"Payment History" is header title`, () => {
        render(<PaymentHistory payments={[]} />)

        expect(screen.getByText('Payment History')).toBeDefined()
    })
})

describe('Payment history component displays payment log contents', () => {
    test('No payments text displayed with no payments', () => {
        render(<PaymentHistory payments={[]} />)

        expect(screen.getByText('No payments logged!')).toBeDefined()
    })
    test('All logged payments are displayed', () => {
        render(<PaymentHistory payments={mock_payments} />)

        expect(screen.getByText('2026-02-16')).toBeDefined()
        expect(screen.getByText('2026-03-03')).toBeDefined()
        expect(screen.getByText('2026-03-04')).toBeDefined()
    })
})