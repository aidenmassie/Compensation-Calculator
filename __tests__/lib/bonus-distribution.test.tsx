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
                name: 'Agent 1',
                tier: 'Senior',
                pc: 48000,
                contribution: 3000.0,
                percentage: 0.545,
                payout: 3542.50,
            },
            {
                name: 'Agent 2',
                tier: 'Junior',
                pc: 40000,
                contribution: 2500.0,
                percentage: 0.455,
                payout: 2957.50,
            },
            {
                name: 'Agent 4',
                tier: 'Junior',
                pc: 16000,
                contribution: 1000.0,
                percentage: 0,
                payout: 0
            },
        ]
    )
})