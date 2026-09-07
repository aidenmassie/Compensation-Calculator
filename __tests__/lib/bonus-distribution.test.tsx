// Tests for the bonus distribution functions.
// The focus for the tests are:

import { expect, test, describe } from 'vitest'

import { createBonusDistribution } from '../../app/lib/utils'

const agents = [
    {  
        id: 'A000',
        name: 'Agent 1',
        tier: 'Junior',
        reserve_balance: 2000,
        ytd_PC: 48000,
        qtd_PC: 48000,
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
        id: 'A001',
        name: 'Agent 2',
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
        name: 'Agent 3',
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

const transactions = [
    {
        transaction_id: '0',
        pay_period_id: '0',
        client_id: '0',
        agent_id: 'A000',
        transaction_type: '1P',
        trade_date: new Date("2026-01-07"),
        post_date: new Date("2026-01-14"),
        description: 'This is a transaction.',
        gdc: 1800.0,
        earned_amount: 30000,
        pc: 75,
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
        pc: 75,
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
        pc: 0,
    },
]

test('Bonus distribution', () => {
    expect(createBonusDistribution(
        agents,
        transactions,
        20000
    )).toEqual(
        [
            {
                id: 'A000',
                share: 3542.50,
            },
            {
                id: 'A001',
                share: 2957.50,
            },
            {
                id: 'A002',
                share: 0.00,
            },
        ]
    )
})