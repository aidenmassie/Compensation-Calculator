// Test suite for the Generate Report component.
// The focus for the tests are:
// 1. Does the component display the correct header information?
// 2. Does the component correctly filter the pay period selection either by all or by quarter?

import { beforeAll, afterAll, expect, test, describe, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event';

import GenerateReport from '../../app/ui/reports/generate-report'
import { mock_agents, mock_pay_periods, mock_transactions, mock_bonus_qualifiers, mock_reserve_balances} from '../setup'

const mock_active_agents = mock_agents.filter(agent => 
    agent.status == 'Active')

describe.skip('Generate report component displays correct header information', () => {
    test(`"Report Generation" is header title`, () => {
        render(<GenerateReport agents={mock_active_agents} payPeriods={mock_pay_periods} transactions={mock_transactions} bonusQualifiers={mock_bonus_qualifiers} reserveBalances={mock_reserve_balances}/>)

        expect(screen.getByText('Report Generation')).toBeDefined()
    })
})

describe.skip('Generate report component pay period display options', async () => {
    beforeAll(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-06-15'))
    })

    afterAll(() => {
        vi.useRealTimers()
    })

    const user = userEvent.setup({ delay: null });
    test('Quarter option only display pay periods in the quarter', async () => {

        render(<GenerateReport agents={mock_active_agents} payPeriods={mock_pay_periods} transactions={mock_transactions} bonusQualifiers={mock_bonus_qualifiers} reserveBalances={mock_reserve_balances}/>)

        const button = screen.getByRole('radio', { name: 'Current Quarter Only' })
        await user.click(button);

        // 4 for agents, 1 for "locked" pay period report option, and 1 default for pay period option
        expect(screen.getAllByRole('option').length).toBe(7)
    })

    test('Quarter option only display pay periods in the quarter', async () => {

        render(<GenerateReport agents={mock_active_agents} payPeriods={mock_pay_periods} transactions={mock_transactions} bonusQualifiers={mock_bonus_qualifiers} reserveBalances={mock_reserve_balances}/>)

        const button = screen.getByRole('radio', { name: 'All' })
        await user.click(button);

        // 4 for agents, 1 for "locked" pay period report option, and 1 default for pay period option
        expect(screen.getAllByRole('option').length).toBe(9)
    })
})