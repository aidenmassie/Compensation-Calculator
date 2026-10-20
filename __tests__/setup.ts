import { beforeEach, afterEach, vi, beforeAll } from 'vitest'
import { cleanup } from '@testing-library/react'

export const mock_bonus_qualifiers = [
    {
        id: 'Q000',
        quarter: 1,
        year: 2026,
        qualifier_pc: 21000
    },
    {
        id: 'Q001',
        quarter: 2,
        year: 2026,
        qualifier_pc: 25000
    },
    {
        id: 'Q002',
        quarter: 3,
        year: 2026,
        qualifier_pc: 22000
    },
    {
        id: 'Q003',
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
        id: 'R001',
        agent_id: 'A001',
        name: 'Agent 1',
        tier: 'Senior',
        balance: 1000,
        payout: 500,
        termination_date: null,
        first_payout_date: null,
        second_payout_date: null,
    },
    {
        id: 'R002',
        agent_id: 'A002',
        name: 'Agent 2',
        tier: 'Junior',
        balance: 500,
        payout: 250,
        termination_date: null,
        first_payout_date: null,
        second_payout_date: null,
    },
    {
        id: 'R003',
        agent_id: 'A003',
        name: 'Agent 3',
        tier: 'Junior',
        balance: 2500,
        payout: 1250,
        termination_date: new Date('2026-07-14'),
        first_payout_date: null,
        second_payout_date: null,
    },
    {
        id: 'R004',
        agent_id: 'A004',
        name: 'Agent 4',
        tier: 'Junior',
        balance: 720,
        payout: 360,
        termination_date: null,
        first_payout_date: null,
        second_payout_date: null,
    },
]

export const mock_pay_periods = [
    {
        id: 'P000',
        start_date: new Date('2026-01-01'),
        end_date: new Date('2026-01-07'),
        pay_date: new Date('2026-01-08'),
        label: 'Pay Period 1',
        creation_date: new Date('2026-01-01'),
    },
    {
        id: 'P001',
        start_date: new Date('2026-01-08'),
        end_date: new Date('2026-01-14'),
        pay_date: new Date('2026-01-15'),
        label: 'Pay Period 2',
        creation_date: new Date('2026-01-01'),
    },
    {
        id: 'P003',
        start_date: new Date('2026-06-08'),
        end_date: new Date('2026-06-14'),
        pay_date: new Date('2026-06-15'),
        label: 'Pay Period 3',
        creation_date: new Date('2026-06-01'),
    },
]

export const mock_transactions = [
    {
        id: 'T001',
        agent_id: 'A001',
        client_id: '0',
        transaction_type: '1P',
        trade_date: 46030, // 1/8/26
        post_date: 46037, // 1/15/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 30000,
        production_credit: 48000,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
    {
        id: 'T002',
        client_id: '0',
        agent_id: 'A002',
        transaction_type: '1P',
        trade_date: 46030, // 1/8/26
        post_date: 46037, // 1/15/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 25000,
        production_credit: 40000,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
    {
        id: 'T003',
        client_id: '0',
        agent_id: 'A004',
        transaction_type: '1P',
        trade_date: 46030, // 1/8/26
        post_date: 46037, // 1/15/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 10000,
        production_credit: 16000,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
    {
        id: 'T004',
        agent_id: 'A004',
        client_id: '0',
        transaction_type: '1P',
        trade_date: 46030, // 1/8/26
        post_date: 46037, // 1/15/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 30000,
        production_credit: 4000,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
    {
        id: 'T005',
        agent_id: 'A002',
        client_id: '0',
        transaction_type: '1P',
        trade_date: 46253, // 8/19/26
        post_date: 46260, // 8/26/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 30000,
        production_credit: 5000,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
    {
        id: 'T006',
        client_id: '0',
        agent_id: 'A001',
        transaction_type: '1P',
        trade_date: 46253, // 8/19/26
        post_date: 46260, // 8/26/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 25000,
        production_credit: 5,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
    {
        id: 'T007',
        client_id: '0',
        agent_id: 'A004',
        transaction_type: '1P',
        trade_date: 46253, // 8/19/26
        post_date: 46260, // 8/26/26
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 10000,
        production_credit: 250,
        pay_period_id: 'P000',
        policy_credit: 0,
        business: '',
        trade_rep: '',
    },
]

export const mock_payments = [
    {
        id: 'P001',
        agent_id: 'A001',
        name: 'Agent 1',
        pay_period_id: null,
        label: null,
        amount: '1500.0',
        date: new Date('2026-02-16'),
        method: 'Direct Deposit',
        notes: 'This is a note.'
    },
    {
        id: 'P002',
        agent_id: 'A001',
        name: 'Agent 1',
        pay_period_id: null,
        label: null,
        amount: '75.0',
        date: new Date('2026-03-03'),
        method: 'Check',
        notes: null
    },
    {
        id: 'P003',
        agent_id: 'A002',
        name: 'Agent 2',
        pay_period_id: null,
        label: null,
        amount: '100.0',
        date: new Date('2026-03-04'),
        method: 'Check',
        notes: null
    },
]

export const mock_YTD = [
    {
        sum: 20000
    },
]

beforeAll(() => {
    // Credit to felixbores for this fix regarding userEvent timeouts: https://github.com/testing-library/user-event/issues/1115#issuecomment-2392754702
    vi.stubGlobal('jest', { advanceTimersByTime: vi.advanceTimersByTime.bind(vi) });
})

beforeEach(() => {
})

afterEach(() => {
    cleanup()
    vi.resetAllMocks()
})