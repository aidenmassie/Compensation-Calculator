// Tests for the Data overview component.
// The focus for the tests are:
// 1. Display the number of agents.
// 2. Display the number of transactions.
// 3. Display the number of pay periods.
// 4. Display the total sum of commissions.

import { expect, test, describe } from 'vitest'
import { render, screen } from '@testing-library/react'
import postgres from 'postgres';

import { Agents, PayPeriods, Transactions } from '@/app/lib/definitions';


import DataOverview from '../../app/ui/reports/data-overview'

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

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

const agents =  [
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

describe('Data overview displays correct information', () => {
    render(<DataOverview 
        agents={agents}
        payPeriods={payPeriods}
        transactions={transactions}
    />)

    test.skip('Displays number of agents', () => {
        expect(screen.getByText('4')).toBeDefined()
    })
    test.skip('Displays number of transactions', () => {
        expect(screen.getByText('3')).toBeDefined()
    })
})