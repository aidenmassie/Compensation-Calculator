import { beforeEach, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

export const mock_bonus_qualifiers = [
    {
        id: 'A',
        quarter: 1,
        year: 2026,
        qualifier_pc: 20000
    },
    {
        id: 'B',
        quarter: 2,
        year: 2026,
        qualifier_pc: 25000
    },
    {
        id: 'C',
        quarter: 3,
        year: 2026,
        qualifier_pc: 22000
    },
    {
        id: 'D',
        quarter: 4,
        year: 2026,
        qualifier_pc: 18000
    },
]

export const mock_agents = [
    {
        id: '1',
        agent_id: 'A001',
        name: 'Agent 1',
        tier: 'Senior',
        hire_date: new Date('2026-01-01'),
        status: 'Active',
        termination_date: null,
    },
    {
        id: '2',
        agent_id: 'A002',
        name: 'Agent 2',
        tier: 'Junior',
        hire_date: new Date('2026-01-01'),
        status: 'Active',
        termination_date: null,
    },
    {
        id: '3',
        agent_id: 'A003',
        name: 'Agent 3',
        tier: 'Junior',
        hire_date: new Date('2026-01-01'),
        status: 'Terminated',
        termination_date: new Date('2026-07-14'),
    },
    {
        id: '4',
        agent_id: 'A004',
        name: 'Agent 4',
        tier: 'Junior',
        hire_date: new Date('2026-01-01'),
        status: 'Active',
        termination_date: null,
    },
]

export const mock_reserve_balances = [
    {
        id: '0',
        agent_id: 'A003',
        name: 'Agent 3',
        tier: 'Junior',
        balance: 2500,
        termination_date: new Date('2026-07-14'),
        first_payout_date: null,
        second_payout_date: null,
    }
]

export const mock_pay_periods = [
    {
        id: 'A000',
        start_date: new Date(2026, 0, 1),
        end_date: new Date(2026, 0, 7),
        pay_date: new Date(2026, 0, 8),
        label: 'A',
        creation_date: new Date(2026, 1, 1),
    },
    {
        id: 'B000',
        start_date: new Date(2026, 0, 8),
        end_date: new Date(2026, 0, 14),
        pay_date: new Date(2026, 0, 15),
        label: 'B',
        creation_date: new Date(2026, 1, 1),
    },
]

export const mock_transactions = [
    {
        transaction_id: '0',
        agent_id: 'A000',
        client_id: '0',
        transaction_type: '1P',
        trade_date: new Date("2026-01-07"),
        post_date: new Date("2026-01-14"),
        description: 'This is a transaction.',
        earned_amount: 30000,
        pay_period_id: '0',
        gdc: 1800.0,
        production_credit: 75,
    },
    {
        id: '0',
        pay_period_id: '0',
        client_id: '0',
        agent_id: 'A001',
        transaction_type: '1P',
        trade_date: new Date("2026-01-07"),
        post_date: new Date("2026-01-14"),
        description: 'This is a transaction.',
        gdc: 1,
        earned_amount: 25000,
        production_credit: 75,
    },
    {
        id: '0',
        pay_period_id: '0',
        client_id: '0',
        agent_id: 'A002',
        transaction_type: '1P',
        trade_date: new Date("2026-01-07"),
        post_date: new Date("2026-01-14"),
        description: 'This is a transaction.',
        gdc: 1,
        earned_amount: 10000,
        production_credit: 0,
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