// Test suite for the Data Overview component.
// The focus for the tests are:
// 1. Does the component show the correct information displayed for each sub-components?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import DataOverview from '../../app/ui/reports/data-overview'

import { mock_agents, mock_pay_periods, mock_transactions } from '../setup'

describe('Data overview displays correct pay period/report information', () => {

    test('Total agents', async () => {
        render(<DataOverview agents={mock_agents} payPeriods={mock_pay_periods} transactions={mock_transactions}/>)
        expect(screen.getByText('4')).toBeDefined()
    })
    test('Total transactions', async () => {
        render(<DataOverview agents={mock_agents} payPeriods={mock_pay_periods} transactions={mock_transactions}/>)
        expect(screen.getByText('7')).toBeDefined()
    })
    test('Total pay periods', async () => {
        render(<DataOverview agents={mock_agents} payPeriods={mock_pay_periods} transactions={mock_transactions}/>)
        expect(screen.getByText('3')).toBeDefined()
    })
    test('Total commissions', async () => {
        render(<DataOverview agents={mock_agents} payPeriods={mock_pay_periods} transactions={mock_transactions}/>)
        expect(screen.getByText('$117,500.00')).toBeDefined()
    })
})