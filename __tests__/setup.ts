import { beforeEach, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

export const mock_bonus_qualifiers = [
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
]

export const mock_agents = [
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
]

export const mock_YTD = [
    {
        sum: 20000
    },
]

beforeEach(() => {
})

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})