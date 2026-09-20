// Tests for the bonus distribution functions.
// The focus for the tests are:

import { expect, test, describe } from 'vitest'

import { createBonusDistribution } from '../../app/lib/utils'
import { mock_bonus_qualifiers, mock_agents, mock_transactions } from '../setup'


test('Bonus distribution', () => {
    expect(createBonusDistribution(
        mock_agents,
        mock_transactions,
        mock_bonus_qualifiers[0]
    )).toEqual(
        [
            {
                id: 'A001',
                share: 3542.50,
            },
            {
                id: 'A002',
                share: 2957.50,
            },
            {
                id: 'A004',
                share: 2957.50,
            },
        ]
    )
})