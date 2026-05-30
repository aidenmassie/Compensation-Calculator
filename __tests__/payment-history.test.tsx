import { expect, test, describe, vi, afterEach } from 'vitest'
import { render } from 'vitest-browser-react'
import { waitFor } from '@testing-library/react'

import PaymentHistory from '@/app/ui/payment-log/payment-history'
import { fetchPayments } from '@/app/lib/data'

vi.mock('@/app/lib/data', () => ({
    fetchPayments: vi.fn().mockResolvedValue([
        {
            id: '1',
            agentId: '1',
            agentName: 'John Doe',
            payPeriodId: null,
            payPeriodLabel: null,
            amount: 100.0,
            paymentDate: '2026-10-07',
            paymentMethod: 'Check',
            notes: 'This is a note.'
        },
    ]),
}));

describe('renders component basics', async () => {
    test('renders title', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('Payment History')).toBeInTheDocument());
    })
})

describe('renders payment list', async () => {

    test('renders name', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('John Doe')).toBeInTheDocument());
    })
    test('renders pay period label', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('N/A')).toBeInTheDocument());
    })
    test('renders amount', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('100')).toBeInTheDocument());
    })
    test('renders date', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('2026-10-07')).toBeInTheDocument());
    })
    test('renders method', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('Check')).toBeInTheDocument());
    })
    test('renders note', async () => {
        const { getByText } = await render(await PaymentHistory())
        await waitFor(() => expect.element(getByText('This is a note.')).toBeInTheDocument());
    })
})