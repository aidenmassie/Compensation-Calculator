import { expect, test, describe } from 'vitest'
import { render } from 'vitest-browser-react'

import NavLinks from '@/app/ui/navigation/nav-links'

describe('renders options', () => {
    test('renders management option', async () => {
        const { getByText } = await render(<NavLinks/>)
        await expect.element(getByText('Management')).toBeInTheDocument()
    })
    test('renders dashboard option', async () => {
        const { getByText } = await render(<NavLinks/>)
        await expect.element(getByText('Dashboard')).toBeInTheDocument()
    })
    test('renders reports option', async () => {
        const { getByText } = await render(<NavLinks/>)
        await expect.element(getByText('Reports')).toBeInTheDocument()
    })
    test('renders bonus pool option', async () => {
        const { getByText } = await render(<NavLinks/>)
        await expect.element(getByText('Bonus Pool')).toBeInTheDocument()
    })
    test('renders payment log option', async () => {
        const { getByText } = await render(<NavLinks/>)
        await expect.element(getByText('Payment Log')).toBeInTheDocument()
    })
    test('renders reserve payouts option', async () => {
        const { getByText } = await render(<NavLinks/>)
        await expect.element(getByText('Reserve Payouts')).toBeInTheDocument()
    })
})

describe('options describe link', () => {
    test('management option links to management route', async () => {
        const { getByRole } = await render(<NavLinks/>)
        await expect.element(getByRole('link', {name: 'Management'})).toHaveAttribute('href', '/management')
    })
    test('management option links to management route', async () => {
        const { getByRole } = await render(<NavLinks/>)
        await expect.element(getByRole('link', {name: 'Management'})).toHaveAttribute('href', '/management')
    })
    test('management option links to management route', async () => {
        const { getByRole } = await render(<NavLinks/>)
        await expect.element(getByRole('link', {name: 'Management'})).toHaveAttribute('href', '/management')
    })
    test('management option links to management route', async () => {
        const { getByRole } = await render(<NavLinks/>)
        await expect.element(getByRole('link', {name: 'Management'})).toHaveAttribute('href', '/management')
    })
    test('management option links to management route', async () => {
        const { getByRole } = await render(<NavLinks/>)
        await expect.element(getByRole('link', {name: 'Management'})).toHaveAttribute('href', '/management')
    })
})
