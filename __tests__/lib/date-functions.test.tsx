// Tests for the date-related functions in lib/utils.
// The focus for the tests are:
// 1. Given a number/date, is the resulting date/number calculated correctly using the Excel formula?

import { expect, test, describe } from 'vitest'

import { convertNumberToDate, convertDateToNumber, getFirstPayoutDate, getSecondPayoutDate, getQuarter } from '../../app/lib/utils'

describe('Tests for Excel calculations', () => {
    test('Converts a number to a date', () => {
        expect(convertNumberToDate(44948)).toStrictEqual(new Date(2023, 1, 22))
        expect(convertNumberToDate(44134)).toStrictEqual(new Date(2020, 10, 30))
    })
    test('Converts a date to a number', () => {
        expect(convertDateToNumber(new Date(2023, 1, 22))).toStrictEqual(44948)
        expect(convertDateToNumber(new Date(2020, 10, 30))).toStrictEqual(44134)
    })
})

describe('Tests for reserve payout dates', () => {
    test('Calculates the first payout date from termination date', () => {
        expect(getFirstPayoutDate(new Date(2025, 5, 6))).toStrictEqual(new Date(2025, 11, 6))
    })
    test('Calculates the second payout date from termination date', () => {
        expect(getSecondPayoutDate(new Date(2025, 5, 6))).toStrictEqual(new Date(2026, 5, 6))
    })
    test('Handles leap dates correctly', () => {
        expect(getFirstPayoutDate(new Date(2024, 1, 29))).toStrictEqual(new Date(2024, 7, 29))
        expect(getSecondPayoutDate(new Date(2024, 1, 29))).toStrictEqual(new Date(2025, 1, 28))
    })
})

describe('Tests for getting yearly quarters', () => {
    test('Calculates the first quarter', () => {
        expect(getQuarter(new Date(2025, 0, 1))).toStrictEqual(1)
        expect(getQuarter(new Date(2025, 2, 31))).toStrictEqual(1)
    })
    test('Calculates the second quarter', () => {
        expect(getQuarter(new Date(2025, 3, 1))).toStrictEqual(2)
        expect(getQuarter(new Date(2025, 5, 30))).toStrictEqual(2)
    })
    test('Calculates the third quarter', () => {
        expect(getQuarter(new Date(2025, 6, 1))).toStrictEqual(3)
        expect(getQuarter(new Date(2025, 8, 30))).toStrictEqual(3)
    })
    test('Calculates the fourth quarter', () => {
        expect(getQuarter(new Date(2025, 9, 1))).toStrictEqual(4)
        expect(getQuarter(new Date(2025, 11, 31))).toStrictEqual(4)
    })
})