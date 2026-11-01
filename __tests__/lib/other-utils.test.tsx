// Test suite for miscellaneous  functions in lib/utils.
// The focus for the tests are:
// 1. Given an array of Javascript objects, is the summation of a given value calculated correctly?
// 2. Given an array of Javascript objects, is the summation of a given value, modified by a given percentage, calculated correctly?

import { beforeAll, afterAll, expect, test, describe, vi } from 'vitest'

import { getSummedProperty, getSummedPropertyWithModifier } from '../../app/lib/utils'

const mock_array = [
    {
        number: 10.38,
        string: 'a',
    },
    {
        number: 3.75,
        string: 'b',
    },
    {
        number: 1.01,
        string: 'c',
    },
]

describe('Calculates sum of value in array of JS objects', () => {
    test('Calculates just sum', () => {
        expect(getSummedProperty(mock_array, 'number')).toStrictEqual(15.14)
    })
    test('Calculates sum with modifier', () => {
        expect(getSummedPropertyWithModifier(mock_array, 'number', 0.41)).toStrictEqual(6.21)
    })
})