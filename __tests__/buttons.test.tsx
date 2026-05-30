import { expect, test, describe, vi, afterEach } from 'vitest'
import { render } from 'vitest-browser-react'
import { waitFor } from '@testing-library/react'

import { CreateAgent, CreatePayment } from '@/app/ui/buttons'

describe('renders create agent button', async () => {
    test('renders text', async () => {
        const { getByText } = await render(CreateAgent())
        await waitFor(() => expect.element(getByText('Add Agent')).toBeInTheDocument());
    })
    test('links to create agent form', async () => {
        const { getByRole } = await render(CreateAgent())
        await waitFor(() => expect.element(getByRole('link', {name: 'Add Agent'})).toHaveAttribute('href', '/management/create'));
    })
})

describe('renders create payment button', async () => {
    test('renders text', async () => {
        const { getByText } = await render(CreatePayment())
        await waitFor(() => expect.element(getByText('Add Payment')).toBeInTheDocument());
    })
    test('links to create payment form', async () => {
        const { getByRole } = await render(CreatePayment())
        await waitFor(() => expect.element(getByRole('link', {name: 'Add Payment'})).toHaveAttribute('href', '/payment-log/create'));
    })
})