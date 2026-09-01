// Tests for the bonus pool grid components.
// The focus for the tests are:
// 1. Is the correct header information displayed for all components?

import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

import Grid from '../../app/ui/bonus-pool/grid'

test('Grid components displays correct header information', () => {
    render(<Grid />)

    expect(screen.getByText('Bonus-Eligible Agents')).toBeDefined()
    expect(screen.getByText('Configured Quarters')).toBeDefined()
    expect(screen.getByText('YTD Bonus Pool')).toBeDefined()
})