// Test suite for the transaction-related functions in lib/utils.
// The focus for the tests are:
// 1. Given an agent and transaction, is the commission of the transaction calculated correctly?
// 2. Given an agent and transaction, is the bonus funding of the transaction calculated correctly?
// 3. Given an agent and transaction, is the reserve of the transaction calculated correctly?

import { beforeEach, afterEach, expect, test, describe, vi } from 'vitest'

import { calculateCommission, calculateBonusFunding, calculateReserve } from '../../app/lib/utils'

import { mock_agents, mock_transactions, mock_reserve_balances } from '../setup'

const junior_agent = mock_agents[1]
const junior_transaction = mock_transactions[1]
const junior_reserve = mock_reserve_balances[1]

const senior_agent = mock_agents[0]
const senior_transaction = mock_transactions[0]

describe('Calculates commission of a transaction', () => {
    test('Calculates 70% commission with junior agent', () => {
        expect(calculateCommission(junior_agent, junior_transaction)).toStrictEqual(17500)
    })
    test('Calculates 80% commission with senior agent', () => {
        expect(calculateCommission(senior_agent, senior_transaction)).toStrictEqual(24000)
    })
    test('Calculates 95% commission with partner agent', () => {
        expect(calculateCommission({ ...senior_agent, tier: 'Partner' }, senior_transaction)).toStrictEqual(28500)
    })
    test('Calculates no commission with mismatched agent and transaction', () => {
        expect(calculateCommission(junior_agent, senior_transaction)).toStrictEqual(0)
    })
})


describe('Calculates bonus funding of a transaction', () => {
    test('Calculates 10% bonus with non-partner agent', () => {
        expect(calculateBonusFunding(senior_agent, senior_transaction)).toStrictEqual(3000)
    })
    test('Calculates no bonus with partner agent', () => {
        expect(calculateBonusFunding({ ...senior_agent, tier: 'Partner' }, senior_transaction)).toStrictEqual(0)
    })
    test('Calculates no bonus when production credit is 0', () => {
        expect(calculateBonusFunding(senior_agent, { ...senior_transaction, production_credit: 0 })).toStrictEqual(0)
    })
    test('Calculates no bonus with mismatched agent and transaction', () => {
        expect(calculateBonusFunding(junior_agent, senior_transaction)).toStrictEqual(0)
    })
})


describe('Calculates reserve of a transaction', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        
    })
    afterEach(() => {
        vi.useRealTimers()
    })

    test('Calculates 10% reserve for agents started within 180 days', () => {
        vi.setSystemTime(new Date('2026-01-07'))
    
        expect(calculateReserve(junior_agent, junior_transaction, junior_reserve)).toStrictEqual(1750)
    })
    test('Calculates 25% reserve for agents started after 180 days', () => {
        vi.setSystemTime(new Date('2026-08-07'))
    
        expect(calculateReserve(junior_agent, junior_transaction, junior_reserve)).toStrictEqual(4375)
    })
    test('Calculates 0 reserve for agents with 2500 balance', () => {
        vi.setSystemTime(new Date('2026-01-07'))

        expect(calculateReserve(junior_agent, junior_transaction, { ...junior_reserve, balance: 2500, payout: 750} )).toStrictEqual(0)
    })
    test('Calculates no reserve with partner agent', () => {
        expect(calculateReserve({ ...junior_agent, tier: 'Partner' }, junior_transaction, junior_reserve)).toStrictEqual(0)
    })
    test('Calculates no reserve with mismatched agent, transaction, and reserve', () => {
        expect(calculateReserve(junior_agent, senior_transaction, junior_reserve)).toStrictEqual(0)
        expect(calculateReserve(junior_agent, junior_transaction, {...junior_reserve, agent_id: 'A000'})).toStrictEqual(0)
        expect(calculateReserve(senior_agent, junior_transaction, {...junior_reserve, agent_id: 'A000'})).toStrictEqual(0)
    })
})