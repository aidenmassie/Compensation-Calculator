// Tests for the compensation calculation functions.
// The focus for the tests are:
// 1. Calculate different commissions based off agent's status

import { expect, test, describe } from 'vitest'

import { calculateBonusFunding, calculateCommissionRate } from '../../app/lib/utils'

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
        earned_amount: 1706.33,
        pc: 75,
    },
    {
        transaction_id: '0',
        pay_period_id: '0',
        client_id: '0',
        agent_id: 'A000',
        transaction_type: '1P',
        trade_date: new Date("2026-01-07"),
        post_date: new Date("2026-01-14"),
        description: 'This is a transaction.',
        gdc: 1,
        earned_amount: 0.01,
        pc: 75,
    },
        {
        transaction_id: '0',
        pay_period_id: '0',
        client_id: '0',
        agent_id: 'A000',
        transaction_type: '1P',
        trade_date: new Date("2026-01-07"),
        post_date: new Date("2026-01-14"),
        description: 'This is a transaction.',
        gdc: 1,
        earned_amount: 108.78,
        pc: 0,
    },
]
const agents = [
    {  
        id: 'A000',
        name: 'Jeff',
        tier: 'Partner',
        reserveBalance: 2000,
        ytdPC: 32000,
        qtdPC: 8000,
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
    {  
        id: 'A001',
        name: 'Jane',
        tier: 'Senior',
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
        {  
        id: 'A002',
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
        id: 'A003',
        name: 'Joseph',
        tier: 'Associate',
        reserveBalance: 0,
        ytdPC: 800,
        qtdPC: 200,
        hireDate: new Date("2026-01-01"),
        status: 'Active',
        terminationDate: null,
        firstReservePayment: 0,
        firstReservePayoutPaid: false,
        firstReservePayoutDate: null,
        secondReservePayment: 0,
        secondReservePayoutPaid: false,
        secondReservePayoutDate: null,
    },
]

describe('Commission rate calculation', () => {
    test('Calculates commission with 95% rate for partner agents', () => {
        expect(calculateCommissionRate(agents[0], transactions[0])).toBe(1621.01)
    })

    test('Calculates commission with 80% rate for senior agents', () => {
        expect(calculateCommissionRate(agents[1], transactions[0])).toBe(1365.06)
    })

    test('Calculates commission with 70% rate for junior agents', () => {
        expect(calculateCommissionRate(agents[2], transactions[0])).toBe(1194.43)
    })

    test('Calculates commission with 60% rate for associate agents', () => {
        expect(calculateCommissionRate(agents[3], transactions[0])).toBe(1023.8)
    })

    test('Commission rounds to 0.01 in small cases', () => {
        expect(calculateCommissionRate(agents[2], transactions[1])).toBe(0.01)
    })
})

describe('Bonus funding calculation', () => {
    test('Calculates bonus funds with PC != 0', () => {
        expect(calculateBonusFunding(transactions[0])).toBe(170.63)
    })
    test('Does not calculate bonus funds with PC == 0', () => {
        expect(calculateBonusFunding(transactions[2])).toBe(0)
    })
})