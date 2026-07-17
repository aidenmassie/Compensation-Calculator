// Tests for the compensation calculation functions.
// The focus for the tests are:
// 1. Calculate different commissions based off agent's status

import { expect, test } from 'vitest'

import { calculateCommissionRate } from '../../app/lib/utils'

const transaction = {
    transaction_id: '0',
    pay_period_id: '0',
    client_id: '0',
    agent_id: 'A000',
    transaction_type: '1P',
    trade_date: new Date("2026-01-07"),
    post_date: new Date("2026-01-14"),
    description: 'This is a description',
    gdc: 1800.0,
    earned_amount: 380.0,
    pc: 75.0,
}
const agents = [
    {  
        id: 'A000',
        name: 'John',
        tier: "Junior",
        reserveBalance: 1250,
        ytdPC: 1000,
        qtdPC: 500,
        hireDate: new Date("2026-01-01"),
        status: 'Active',
        terminationDate: null,
        firstReservePayment: 625,
        firstReservePayoutPaid: false,
        firstReservePayoutDate: null,
        secondReservePayment: 625,
        secondReservePayoutPaid: false,
        secondReservePayoutDate: null,
    },
    {  
        id: 'A000',
        name: 'Jane',
        tier: "Senior",
        reserveBalance: 2000,
        ytdPC: 5000,
        qtdPC: 1000,
        hireDate: new Date("2026-01-01"),
        status: 'Active',
        terminationDate: null,
        firstReservePayment: 1000,
        firstReservePayoutPaid: false,
        firstReservePayoutDate: null,
        secondReservePayment: 1000,
        secondReservePayoutPaid: false,
        secondReservePayoutDate: null,
    },
]

test('Calculates commission with 60% rate for junior agents', () => {
    expect(calculateCommissionRate(agents[0], transaction)).toBe(1080.0)
})

test('Calculates commission with 70% rate for senior agents', () => {
    expect(calculateCommissionRate(agents[1], transaction)).toBe(1260.0)
})