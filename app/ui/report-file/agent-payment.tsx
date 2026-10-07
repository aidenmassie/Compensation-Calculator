import { Page, Font, Text, View, Document } from '@react-pdf/renderer';
import { styles } from './styles/styles';

import { getSummedProperty } from '@/app/lib/utils';

import { Agents, Transactions } from '@/app/lib/definitions';



const AgentPayment = (
    {
        transactions
    }
    :
    {
        transactions: Array<Transactions>
    }
) => {

    const earned_amount = getSummedProperty(transactions, 'earned_amount')
    const production_credit = getSummedProperty(transactions, 'production_credit')
    const policy_credit = getSummedProperty(transactions, 'policy_credit')

    const payments1 = [
    {
        text: 'Gross Commissions',
        value: `${earned_amount.toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Deposit to Reserves',
        value: `${(earned_amount * -0.25).toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Withdrawl from Reserves',
        value: `${(
            earned_amount < 0
            ?
            earned_amount * -1
            :
            0
        ).toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
        text: 'Net Pay',
        value: `${(
        earned_amount
        +
        earned_amount * -0.25
        +
        (
            earned_amount < 0
            ?
            earned_amount * -1
            :
            0
        )
        ).toLocaleString(
        undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}}`
    }
    ]

    const payments2 = [
    {
        text: 'Total Production Credit for Commission Period',
        value: `${production_credit}`
    },
    {
        text: 'Total Item Policy Credit for Commission Period',
        value: `${policy_credit}`
    },
    ]

    return (
        <>
        {
            payments1.map((payment, idx) => (
                <View key={idx} style={[styles.inline, { width: '80%' }, idx == 0 || idx == 3 ? styles.header3 : { padding: '4px' }]}>
                    <Text>{payment.text}:</Text>
                    <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{Number(payment.value) !== 0 ? `$${payment.value}` : '--'}</Text>
                </View>
            ))
        }
        
        {
            payments2.map((payment, idx) => (
                <View key={idx} style={[styles.inline, { width: '80%' }, { padding: '4px' }]}>
                    <Text>{payment.text}:</Text>
                    <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{Number(payment.value) !== 0 ? `${payment.value}` : '--'}</Text>
                </View>
            ))
        } 
        </>
    )
}

export default AgentPayment