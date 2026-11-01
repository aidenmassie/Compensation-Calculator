import { Text, View } from '@react-pdf/renderer';
import { styles } from './styles/styles';

import { getRoundedNumber, getAgentRate, getSummedProperty, getSummedPropertyWithModifier, getWithholdingPercentage } from '@/app/lib/utils';

import { Agents, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';

const AgentPayment = (
    {
        agent,
        transactions,
        reserveBalance
    }
    :
    {
        agent: Agents
        transactions: Array<Transactions>
        reserveBalance: ReserveBalancesTable
    }
) => {

    const earned_amount = getSummedProperty(transactions, 'earned_amount')
    const production_credit = getSummedProperty(transactions, 'production_credit')
    const policy_credit = getSummedProperty(transactions, 'policy_credit')

    const commissions = earned_amount * getAgentRate(agent)
    const reserve_deposit = commissions * getWithholdingPercentage(agent, reserveBalance)

    const profit = earned_amount - getRoundedNumber(commissions) - (0.10 * earned_amount)

    const payments1 = [
    {
        text: 'Gross Commissions',
        value: `${commissions.toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Deposit to Reserves',
        value: `${(
            commissions > 0
            ?
            -1 * reserve_deposit
            :
            0).toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Withdrawl from Reserves',
        value: `${(
            commissions < 0
            ?
            -1 * commissions
            :
            0
        ).toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Net Pay',
        value: `${(
        commissions
        +
        (
            commissions > 0
            ?
            -1 * reserve_deposit
            :
            0
        )
        +
        (
            commissions < 0
            ?
            -1 * commissions
            :
            0
        )
        ).toLocaleString(
        undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Profit',
        value: `${(profit
        ).toLocaleString(
        undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
    ]

    const payments2 = [
    {
        text: 'Total Production Credit for Commission Period',
        value: `${production_credit.toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Total Item Policy Credit for Commission Period',
        value: `${policy_credit.toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    ]

    return (
        <>
        {
            payments1.map((payment, idx) => (
                <View key={idx} style={[styles.inline, { width: '80%' }, idx == 0 || idx == 3 || idx == 4 ? styles.header3 : { padding: '4px' }]}>
                    <Text>{payment.text}:</Text>
                    <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{`${payment.value}`}</Text>
                </View>
            ))
        }
        
        {
            payments2.map((payment, idx) => (
                <View key={idx} style={[styles.inline, { width: '80%' }, { padding: '4px' }]}>
                    <Text>{payment.text}:</Text>
                    <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{`${payment.value}`}</Text>
                </View>
            ))
        } 
        </>
    )
}

export default AgentPayment