import { Page, Font, Text, View, Document } from '@react-pdf/renderer';
import { styles } from './styles/styles';

import { getSummedProperty, getAgentRate } from '@/app/lib/utils';

import { Agents, BonusQualifers, PayPeriods, Transactions } from '@/app/lib/definitions';

const AgentPool = (  
    {
        agent,
        bonusQualifier,
        bonusPool
    }
    :
    {
        agent: Agents,
        bonusQualifier: BonusQualifers
        bonusPool: any
    }
) => {

    const agent_pool = bonusPool.filter((pool: any) => pool.name == agent.name)[0]
    
    const pool = [
      {
        text: 'Bonus Pool Summary',
        value: ''
      },
      {
        text: 'Bonus Pool Quarterly Goal',
        value: `${bonusQualifier.qualifier_pc}`
      },
      {
        text: 'Current PC for Quarter',
        value: `${agent_pool.pc}`
      },
      {
        text: 'Qualified for Bonus',
        value: `${agent_pool.payout > 0 ? 'Y' : 'N'}`
      },
      {
        text: 'Current Total Bonus Pool',
        value: `${getSummedProperty(bonusPool, 'contribution')}`
      },
    ]

    return (
        <>
        {
            pool.map((pool, idx) => (
                <View key={idx} style={[styles.inline, { width: '80%' }, { padding: '4px' }]}>
                    <Text>{pool.text}:</Text>
                    <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{pool.value}</Text>
                </View>
            ))
        }
        </>
    )
}

export default AgentPool