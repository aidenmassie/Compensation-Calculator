// Tests for the Agent Management component.
// The focus for the tests are:
// 1. Display header information.
// 2. Display pay period drop-down menu

import { expect, test, describe } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event';

import ReportManagement from '../../app/ui/management/report-management'

import { mock_pay_periods } from '../setup'

describe('Shows header information', () => {
    test('Report management displays correct header information', async () => {
        render(<ReportManagement payPeriods={mock_pay_periods}/>)
        expect(screen.getByText('Report Management')).toBeDefined()
    })
})
describe('Excel file uploading process', async () => {
    test('Pay period selection starts to default option', async () => {
        render(<ReportManagement payPeriods={mock_pay_periods}/>)
        expect(screen.getByRole('option', {name: 'Select Pay Period'}).selected).toBe(true)
    })

    test('Uploading not available before selecting pay periods', async () => {
        render(<ReportManagement payPeriods={mock_pay_periods}/>)
        expect(screen.getByText('Please select or create a pay period above before uploading your report file!')).toBeDefined()
    })

    test('Uploading available after selecting pay periods', async () => {
        const user = userEvent.setup();

        render(<ReportManagement payPeriods={mock_pay_periods}/>)

        await user.selectOptions(screen.getByRole('combobox'), 'A')

        expect(screen.getByText('Click to upload your weekly Allstate report.')).toBeDefined()
    })
})