// Tests for the Agent Management component.
// The focus for the tests are:
// 1. Display header information.
// 2. Display pay period drop-down menu

import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

import ReportManagement from '../../app/ui/management/reports/report-management'

test('Report management displays correct header information', async () => {
    render(<ReportManagement payPeriods={[]}/>)

    expect(screen.getByText('Report Management')).toBeDefined()
})