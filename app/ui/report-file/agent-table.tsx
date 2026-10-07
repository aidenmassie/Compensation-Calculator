import { Page, Font, Text, View, Document } from '@react-pdf/renderer';
import { Table, TR, TH, TD } from '@ag-media/react-pdf-table';
import { styles } from './styles/styles';

import { calculateCommissionRate, convertNumberToDate, getRoundedNumber } from '@/app/lib/utils';

import { Agents, Transactions } from '@/app/lib/definitions';

const table_headers = [
    { name: 'Client ID' },
    { name: 'Rep Name' },
    { name: 'Trade Rep. Code' },
    { name: 'Trade Date' },
    { name: 'Post Date' },
    { name: 'Description' },
    { name: 'Business Category' },
    { name: 'GDC' },
    { name: 'PAC' },
    { name: 'Earned Comm.' },
    { name: 'Prod. Credit' },
    { name: 'Policy Credit' },
]

const AgentTable = (
    {
        agent,
        transactions
    }
        :
        {
            agent: Agents,
            transactions: Array<Transactions>
        }
) => {

    const table_cells = (transaction: Transactions) => [
    { value: `${transaction.client_id}` },
    { value: `${agent.name}` },
    { value: `${transaction.trade_rep}` },
    { value: `${convertNumberToDate(transaction.trade_date).toLocaleDateString()}` },
    { value: `${convertNumberToDate(transaction.post_date).toLocaleDateString()}` },
    { value: `${transaction.description}` },
    { value: `${transaction.business}` },
    { value: `$${Number(transaction.gdc).toLocaleString('en-US')}` },
    { value: `$${Number(transaction.earned_amount.toLocaleString()).toLocaleString('en-US')}` },
    { value: `$${Number(calculateCommissionRate(agent, transaction)).toLocaleString('en-US')}` },
    { value: `${Number(transaction.production_credit).toLocaleString('en-US')}` },
    { value: `${Number(transaction.policy_credit).toLocaleString('en-US')}` },
    ]

    const profit = (transaction: Transactions) => [
        { value: `${getRoundedNumber(transaction.earned_amount - calculateCommissionRate(agent, transaction) - (transaction.earned_amount * 0.1))}` },
    ]

    return (
        <>
            <Text style={{ fontWeight: 'bold' }}>Transaction Details:</Text>

            <View style={styles.inline}>
                <Table style={[styles.table, { width: '84%' }]}>
                    <TH>
                        {table_headers.map((header, idx) => (
                            <TD key={idx} style={styles.td}>{header.name}</TD>
                        ))}
                    </TH>
                    {transactions.map((transaction) => (
                        <TR>
                            {table_cells(transaction).map((cell, idx) => (
                                <TD key={idx} style={[styles.td, { color: 'black', backgroundColor: 'white', fontWeight: 'normal' }]}>{cell.value}</TD>
                            ))}
                        </TR>
                    ))}
                </Table>

                <View style={{ width: '1%' }}></View>

                <Table style={[styles.table, { width: '7%' }]}>
                    <TH>
                        <TD style={styles.td} key={null}>Bonus Pool</TD>
                    </TH>
                    {transactions.map((data, idx) => (
                        <TR>
                            <TD style={[styles.td, { color: 'black', backgroundColor: 'white', fontWeight: 'normal' }]} key={idx}>{(Math.round(((data.earned_amount * 0.10) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}</TD>
                        </TR>
                    ))}
                </Table>

                <View style={{ width: '1%' }}></View>

                <Table style={[styles.table, { width: '7%' }]}>
                    <TH>
                        <TD style={styles.td} key={null}>Profit</TD>
                    </TH>
                    {transactions.map((transaction) => (
                        <TR>
                            {profit(transaction).map((cell, idx) => (
                                <TD key={idx} style={[styles.td, { color: 'black', backgroundColor: 'white', fontWeight: 'normal' }]}>{cell.value}</TD>
                            ))}
                        </TR>
                    ))}
                </Table>
            </View>
        </>
    )
}

export default AgentTable