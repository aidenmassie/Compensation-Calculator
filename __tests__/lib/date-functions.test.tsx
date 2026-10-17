// Test suite for the date-related functions in lib/utils.
// The focus for the tests are:
// 1. Given a number/date, is the resulting date/number calculated correctly using the Excel formula?
// 2. Given a termination date, is the first and second payout date calculated correctly?
// 3. Given a date, is the number of months/days since the date calculated correctly?

import { beforeAll, afterAll, expect, test, describe, vi } from 'vitest'

import { convertNumberToDate, convertDateToNumber, getFirstPayoutDate, getSecondPayoutDate, getQuarter, getDaysUntilDate, getMonthsSinceDate } from '../../app/lib/utils'

describe('Tests for Excel calculations', () => {
    test('Converts a number to a date', () => {
        expect(convertNumberToDate(46293)).toStrictEqual(new Date('2026-09-28'))
    })
    test('Converts a date to a number', () => {
        expect(convertDateToNumber(new Date('2026-09-28'))).toStrictEqual(46293)
    })
})

describe('Tests for reserve payout dates', () => {
    test('Calculates the first payout date from termination date', () => {
        expect(getFirstPayoutDate(new Date('2025-06-06'))).toStrictEqual(new Date('2025-12-06'))
    })
    test('Calculates the second payout date from termination date', () => {
        expect(getSecondPayoutDate(new Date('2025-06-06'))).toStrictEqual(new Date('2026-06-06'))
    })
    test('Handles leap dates correctly', () => {
        expect(getFirstPayoutDate(new Date('2024-02-29'))).toStrictEqual(new Date('2024-08-29'))
        expect(getSecondPayoutDate(new Date('2024-02-29'))).toStrictEqual(new Date('2025-02-28'))
    })
})

describe('Tests for getting yearly quarters', () => {
    test('Calculates the first quarter', () => {
        expect(getQuarter(new Date('2025-01-01'))).toStrictEqual(1)
        expect(getQuarter(new Date('2025-03-31'))).toStrictEqual(1)
    })
    test('Calculates the second quarter', () => {
        expect(getQuarter(new Date('2025-04-01'))).toStrictEqual(2)
        expect(getQuarter(new Date('2025-06-30'))).toStrictEqual(2)
    })
    test('Calculates the third quarter', () => {
        expect(getQuarter(new Date('2025-07-01'))).toStrictEqual(3)
        expect(getQuarter(new Date('2025-09-30'))).toStrictEqual(3)
    })
    test('Calculates the fourth quarter', () => {
        expect(getQuarter(new Date('2025-10-01'))).toStrictEqual(4)
        expect(getQuarter(new Date('2025-12-31'))).toStrictEqual(4)
    })
})

describe('Tests for getting days/months since date', () => {
    beforeAll(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-09-15'))
    })

    afterAll(() => {
        vi.useRealTimers()
    })

    test('Calculates the days since date', () => {
        expect(getDaysUntilDate(new Date('2026-09-30'))).toStrictEqual(15)
        expect(getDaysUntilDate(new Date('2026-09-15'))).toStrictEqual(0)
    })

    test('Calculates the months since date', () => {
        expect(getMonthsSinceDate(new Date('2026-01-12'))).toStrictEqual(8)
        expect(getMonthsSinceDate(new Date('2026-11-21'))).toStrictEqual(-2)
        expect(getMonthsSinceDate(new Date('2026-09-20'))).toStrictEqual(0)
    })
})