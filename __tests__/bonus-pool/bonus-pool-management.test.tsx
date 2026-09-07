// Tests for the quarterly bonus pool management component.
// The focus for the tests are:
// 1. Is the correct header information displayed?
// 2. Does the component's view bonus pool status section work?

import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

import BonusPoolManagement from '../../app/ui/bonus-pool/bonus-pool-management'

test('Bonus pool management displays correct header information', () => {
    render(<BonusPoolManagement bonus_qualifiers={[]}/>)

    expect(screen.getByText('Quarterly Bonus Pool Management')).toBeDefined()
})

test('Bonus pool management\'s view bonus pool status section work', () => {
    render(<BonusPoolManagement bonus_qualifiers={[]}/>)

    expect(screen.getByText('View Bonus Pool Status:')).toBeDefined()
})