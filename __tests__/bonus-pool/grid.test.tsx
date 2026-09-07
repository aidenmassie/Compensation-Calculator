// Tests for the bonus pool grid components.
// The focus for the tests are:
// 1. Is the correct header information displayed for all components?

import { describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

import Grid from '../../app/ui/bonus-pool/grid'

vi.mock('../../app/lib/data', () => ({
    fetchBonusQualifers: () => Promise.resolve([
        {
            id: 'A',
            quarter: 1,
            year: 2026,
            qualifer_pc: 20000
        },
        {
            id: 'B',
            quarter: 2,
            year: 2026,
            qualifer_pc: 25000
        },
        {
            id: 'C',
            quarter: 3,
            year: 2026,
            qualifer_pc: 22000
        },
        {
            id: 'D',
            quarter: 4,
            year: 2026,
            qualifer_pc: 18000
        },
    ]),
    fetchQualifyingAgents: () => Promise.resolve([
        {  
            id: 'A001',
            name: 'Agent 1',
            tier: 'Senior',
            reserve_balance: 2000,
            ytd_PC: 40000,
            qtd_PC: 40000,
            hire_date: new Date("2026-01-01"),
            status: 'Active',
            termination_date: null,
            first_reserve_payment: 0,
            first_reserve_payout_paid: false,
            first_reserve_payout_date: null,
            second_reserve_payment: 0,
            second_reserve_payout_paid: false,
            second_reserve_payout_date: null,
        },
        {  
            id: 'A002',
            name: 'Agent 2',
            tier: 'Junior',
            reserve_balance: 1250,
            ytd_PC: 16000,
            qtd_PC: 16000,
            hire_date: new Date("2026-01-01"),
            status: 'Active',
            termination_date: null,
            first_reserve_payment: 0,
            first_reserve_payout_paid: false,
            first_reserve_payout_date: null,
            second_reserve_payment: 0,
            second_reserve_payout_paid: false,
            second_reserve_payout_date: null,
        },
    ]),
    fetchSummedYTD: () => Promise.resolve(0),
}));


describe('Shows loading and data states', async () => {
    test.skip('Loading information is displayed first', async () => {
        expect(screen.getByText('Loading...')).toBeDefined()
    })

    test('Bonus-elgibile header is displayed', async () => {
        render(await Grid())

        expect(screen.getByText('Bonus-Eligible Agents')).toBeDefined()
    })
    test('Configured quarters header is displayed', async () => {
        render(await Grid())

        expect(screen.getByText('Configured Quarters')).toBeDefined()
    })
    test('Bonus pool header is displayed', async () => {
        render(await Grid())

        expect(screen.getByText('YTD Bonus Pool')).toBeDefined()
    })
})

describe('Shows data information', async () => {

    test('Bonus-elgibile agent total is displayed', async () => {
        render(await Grid())

        expect(screen.getByText('2 Junior & Senior Agents')).toBeDefined()
    })
    test('Configured quarters total  is displayed', async () => {
        render(await Grid())

        expect(screen.getByText('4 Quarters')).toBeDefined()
    })
    test('Bonus pool YTD total is displayed', async () => {
        render(await Grid())

        expect(screen.getByText('$0')).toBeDefined()
    })
})