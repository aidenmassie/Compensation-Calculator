// Tests for the compensation calculation functions.
// The focus for the tests are:
// 1. Given a transaction, is the commission calculated correctly?
// 2. Given a transaction, is the bonus funding calculated correctly?
// 3. Given a transaction, is the reserve calculated correctly?
// 4. Given a number, is the date calculated correctly?

import { expect, test, describe } from 'vitest'

import { convertNumberToDate, calculateBonusFunding, calculateCommissionRate, convertDateToNumber } from '../../app/lib/utils'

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
        id: '0',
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
        id: '0',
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
        reserve_balance: 2000,
        ytd_PC: 32000,
        qtd_PC: 8000,
        hire_date: new Date("2026-01-01"),
        status: 'Active',
        termination_date: null,
        first_reserve_payment: 1000,
        first_reserve_payout_paid: false,
        first_reserve_payout_date: null,
        second_reserve_payment: 1000,
        second_reserve_payout_paid: false,
        second_reserve_payout_date: null,
    },
    {  
        id: 'A001',
        name: 'Jane',
        tier: 'Senior',
        reserve_balance: 2000,
        ytd_PC: 5000,
        qtd_PC: 1000,
        hire_date: new Date("2026-01-01"),
        status: 'Active',
        termination_date: null,
        first_reserve_payment: 1000,
        first_reserve_payout_paid: false,
        first_reserve_payout_date: null,
        second_reserve_payment: 1000,
        second_reserve_payout_paid: false,
        second_reserve_payout_date: null,
    },
    {  
        id: 'A002',
        name: 'John',
        tier: "Junior",
        reserve_balance: 1250,
        ytd_PC: 1000,
        qtd_PC: 500,
        hire_date: new Date("2026-01-01"),
        status: 'Active',
        termination_date: null,
        first_reserve_payment: 625,
        first_reserve_payout_paid: false,
        first_reserve_payout_date: null,
        second_reserve_payment: 625,
        second_reserve_payout_paid: false,
        second_reserve_payout_date: null,
    },
    {  
        id: 'A003',
        name: 'Joseph',
        tier: 'Associate',
        reserve_balance: 0,
        ytd_PC: 800,
        qtd_PC: 200,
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

describe('Excel calculations', () => {
    test('Converts a number to a date', () => {
        expect(convertNumberToDate(44948)).toStrictEqual(new Date(2023, 1, 22))
        expect(convertNumberToDate(44134)).toStrictEqual(new Date(2020, 10, 30))
    })
    test('Converts a date to a number', () => {
        expect(convertDateToNumber(new Date(2023, 1, 22))).toStrictEqual(44948)
        expect(convertDateToNumber(new Date(2020, 10, 30))).toStrictEqual(44134)
    })
})

// describe('Commission rate calculation', () => {
//     test('Calculates commission with 95% rate for partner agents', () => {
//         expect(calculateCommissionRate(agents[0], transactions[0])).toBe(1621.01)
//     })

//     test('Calculates commission with 80% rate for senior agents', () => {
//         expect(calculateCommissionRate(agents[1], transactions[0])).toBe(1365.06)
//     })

//     test('Calculates commission with 70% rate for junior agents', () => {
//         expect(calculateCommissionRate(agents[2], transactions[0])).toBe(1194.43)
//     })

//     test('Calculates commission with 60% rate for associate agents', () => {
//         expect(calculateCommissionRate(agents[3], transactions[0])).toBe(1023.8)
//     })

//     test('Commission rounds to 0.01 in small cases', () => {
//         expect(calculateCommissionRate(agents[2], transactions[1])).toBe(0.01)
//     })
// })

// describe('Bonus funding calculation', () => {
//     test('Calculates bonus funds with PC != 0', () => {
//         expect(calculateBonusFunding(agents[0], transactions[0])).toBe(170.63)
//     })
//     test('Does not calculate bonus funds with PC == 0', () => {
//         expect(calculateBonusFunding(agents[0], transactions[2])).toBe(0)
//     })
// })

// describe('Reserve calculation', () => {
//     test('Calculates bonus funds with PC != 0', () => {
//         expect(calculateBonusFunding(agents[0], transactions[0])).toBe(170.63)
//     })
//     test('Does not calculate bonus funds with PC == 0', () => {
//         expect(calculateBonusFunding(agents[0], transactions[2])).toBe(0)
//     })
// })