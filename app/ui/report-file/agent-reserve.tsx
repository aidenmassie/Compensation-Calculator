import { Page, Font, Text, View, Document } from '@react-pdf/renderer';
import { styles } from './styles/styles';

import { getAgentRate, getSummedProperty, getWithholdingPercentage } from '@/app/lib/utils';

import { Agents, BonusQualifers, Transactions, ReserveBalancesTable } from '@/app/lib/definitions';

const AgentReserve = (  
    {
        agent,
        transactions,
        reserveBalance
    }
    :
    {
        agent: Agents,
        transactions: Array<Transactions>
        reserveBalance: ReserveBalancesTable
    }
) => {

    const earned_amount = getSummedProperty(transactions, 'earned_amount')

    const reserve = [
      {
        text: 'Net Reserve Change',
        value: `${(getWithholdingPercentage(agent,reserveBalance) * (getAgentRate(agent) * earned_amount)).toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      },
    ]

    return (
        <>
        {
            reserve.map((reserve, idx) => (
                <View key={idx} style={[styles.inline, { width: '80%' }, { padding: '4px' }]}>
                    <Text>{reserve.text}:</Text>
                    <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{reserve.value}</Text>
                </View>
            ))
        }
        </>
    )
}

export default AgentReserve