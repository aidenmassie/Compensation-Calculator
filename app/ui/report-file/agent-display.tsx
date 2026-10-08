import { Page, Font, Text, View, Document } from '@react-pdf/renderer';
import { styles } from './styles/styles';

import { getSummedProperty, getAgentRate, getWithholdingPercentage } from '@/app/lib/utils';

import { Agents, PayPeriods, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';
import { restoreFocus } from '@testing-library/user-event/dist/cjs/document/patchFocus.js';

const AgentDisplay = (  
    {
        agent,
        payPeriod,
        reserveBalance
    }
    :
    {
        agent: Agents,
        payPeriod: PayPeriods,
        reserveBalance: ReserveBalancesTable
    }
) => {
    
    const left_column = [
        { 
            name: 'Agent Name',
            value: `${agent.name}` 
        },
        { 
            name: 'Agent Number', 
            value: `${agent.agent_id}` 
        },
    ]

    const middle_column = [
      { 
        name: 'Agent Tier', 
        value: `${agent.tier}` 
      },
      { 
        name: 'Commission Rate', 
        value: `${getAgentRate(agent) * 100}%` 
      },
      { 
        name: 'Reserve Rate',
        value: `${getWithholdingPercentage(agent, reserveBalance) * 100}` 
      },
    ]

    const right_column = [
        { 
            name: 'Start Date', 
            value: `${ payPeriod ? payPeriod.start_date : 'N/A'}` 
        },
        { 
            name: 'End Date', 
            value: `${ payPeriod ? payPeriod.end_date : 'N/A'}` 
        },
        { 
            name: 'Pay Date', 
            value:`${ payPeriod ? payPeriod.pay_date : 'N/A'}` 
        },
    ]

    return (
        <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
            <View style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
                {left_column.map((attribute, idx) => (
                    <Text key={idx} style={{ fontWeight: 'bold' }}>{`${attribute.name}: `}
                        <Text style={{ fontWeight: 'normal' }}>{`${attribute.value}`}</Text>
                    </Text>
                ))}
            </View>
            <View style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
                {middle_column.map((attribute, idx) => (
                    <Text key={idx} style={{ fontWeight: 'bold' }}>{`${attribute.name}: `}
                        <Text style={{ fontWeight: 'normal' }}>{`${attribute.value}`}</Text>
                    </Text>
                ))}
            </View>
            <View style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
                {right_column.map((attribute, idx) => (
                    <Text key={idx} style={{ fontWeight: 'bold' }}>{`${attribute.name}: `}
                        <Text style={{ fontWeight: 'normal' }}>{`${attribute.value}`}</Text>
                    </Text>
                ))}
            </View>
        </View>
    )
}

export default AgentDisplay