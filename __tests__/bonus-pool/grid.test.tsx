// Tests for the bonus pool grid components.
// The focus for the tests are:
// 1. Is the correct header information displayed for all components?

import { describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import Grid from '../../app/ui/bonus-pool/grid'
import { mock_bonus_qualifiers, mock_agents, mock_YTD } from '../setup'

vi.mock('../../app/lib/data', () => ({
    fetchBonusQualifers: () => Promise.resolve(mock_bonus_qualifiers),
    fetchQualifyingAgents: () => Promise.resolve(mock_agents),
    fetchSummedYTD: () => Promise.resolve(mock_YTD),
}));


describe('Shows loading and data states', async () => {
    test.skip('Loading information is displayed first', async () => {
        expect(screen.getByText('Loading...')).toBeDefined()
    })

    test('Bonus-elgibile header is displayed', () => {
        render(<Grid bonus_qualifiers={mock_bonus_qualifiers} qualifying_agents={mock_agents} YTD={mock_YTD} />)

        expect(screen.getByText('Bonus-Eligible Agents')).toBeDefined()
    })
    test('Configured quarters header is displayed', () => {
        render(<Grid bonus_qualifiers={mock_bonus_qualifiers} qualifying_agents={mock_agents} YTD={mock_YTD} />)

        expect(screen.getByText('Configured Quarters')).toBeDefined()
    })
    test('Bonus pool header is displayed', async () => {
        render(<Grid bonus_qualifiers={mock_bonus_qualifiers} qualifying_agents={mock_agents} YTD={mock_YTD} />)

        expect(screen.getByText('YTD Bonus Pool')).toBeDefined()
    })
})

describe('Shows data information', async () => {

    test('Bonus-elgibile agent total is displayed', async () => {
        render(<Grid bonus_qualifiers={mock_bonus_qualifiers} qualifying_agents={mock_agents} YTD={mock_YTD} />)

        expect(screen.getByText('2 Junior & Senior Agents')).toBeDefined()
    })
    test('Configured quarters total  is displayed', async () => {
        render(<Grid bonus_qualifiers={mock_bonus_qualifiers} qualifying_agents={mock_agents} YTD={mock_YTD} />)

        expect(screen.getByText('4 Quarters')).toBeDefined()
    })
    test('Bonus pool YTD total is displayed', async () => {
        render(<Grid bonus_qualifiers={mock_bonus_qualifiers} qualifying_agents={mock_agents} YTD={mock_YTD} />)

        expect(screen.getByText('$20000')).toBeDefined()
    })
})