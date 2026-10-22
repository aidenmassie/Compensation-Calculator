'use client'

import { Page, Font, Text, View, Document } from '@react-pdf/renderer';
import { styles } from './styles/styles';

import { getQuarter, generateReport, createBonusDistribution } from '@/app/lib/utils';
import { Agents, PayPeriods, Transactions, BonusQualifers, ReportFilters, ReserveBalancesTable } from '@/app/lib/definitions';

import postgres from 'postgres';
import AgentDisplay from './agent-display';
import AgentPayment from './agent-payment';
import AgentTable from './agent-table';
import AgentPool from './agent.pool';
import AgentReserve from './agent-reserve';

Font.registerHyphenationCallback((word) => [word]);

const ReportPDF = (
  {
    agents,
    reportFilters,
    payPeriods,
    transactions,
    bonusQualifiers,
    reserveBalances
  }
    :
    {
      agents: postgres.RowList<Agents[]>,
      reportFilters: ReportFilters,
      payPeriods: postgres.RowList<PayPeriods[]>,
      transactions: postgres.RowList<Transactions[]>,
      bonusQualifiers: postgres.RowList<BonusQualifers[]>,
      reserveBalances: postgres.RowList<ReserveBalancesTable[]>
    }
) => {

  const agentSelection =
    reportFilters.agent_id == 'all'
      ?
      agents
      :
      agents?.filter(
        agent => agent.agent_id == reportFilters.agent_id)

  const payPeriod = payPeriods.filter(payPeriod => payPeriod.id == reportFilters.pay_period)[0]
  const reportData = generateReport(reportFilters, transactions)

  const quarter = payPeriod ? getQuarter(payPeriod.pay_date) : -1
  const year = payPeriod ? (payPeriod.pay_date).getFullYear() : 0
  const bonus_qualifier = bonusQualifiers.filter(qualifier => 
    qualifier.quarter == quarter
    && qualifier.year == year)[0]
  
  const bonus_pool = bonus_qualifier ? createBonusDistribution(agents, transactions, bonus_qualifier) : []

  return (
    <Document>
      {
        agentSelection.map((agent, idx) =>
        {
          const agent_transactions = reportData.filter((transaction: any) => transaction.agent_id == agent.agent_id)
          const agent_bonus = bonus_pool.filter(bonus => bonus.name == agent.name)[0]
          const agent_reserve = reserveBalances.filter(balance => balance.agent_id == agent.agent_id)[0]
  
          return (
          <Page key={idx} size="A4" orientation="landscape" style={styles.page}>

            {/* The header */}
            <View style={styles.header1}>
              <Text>Platinum Insurance and Financial Services, LLC</Text>
              <Text style={styles.header2}>
                Weekly Commission Pay Statement
              </Text>
            </View>

            {/* The agent values */}
            <AgentDisplay agent={agent} payPeriod={payPeriod} reserveBalance={agent_reserve}/>

            {/* The transactions */}
            <AgentTable agent={agent} transactions={agent_transactions} reportFilters={reportFilters} />

            {/* The payments */}
            <AgentPayment agent={agent} transactions={agent_transactions} reserveBalance={agent_reserve} />

            {/* The bonus pool */}
            <>
              {
                bonus_qualifier
                ?
                agent_bonus
                ?
                <AgentPool agent={agent} bonusQualifier={bonus_qualifier} bonusPool={bonus_pool} />
                :
                <View style={[styles.inline, { width: '80%' }, styles.header3]}>
                  <Text>Agent not part of bonus pool.</Text>
                </View>
                :
                <View style={[styles.inline, { width: '80%' }, styles.header3]}>
                < Text>No bonus qualifier was set.</Text>
                </View>
              }
            </>

            {/* The reserve */}
            <AgentReserve agent={agent} transactions={agent_transactions} reserveBalance={agent_reserve}/>
          </Page>
        )})
      }
    </Document>)
}

export default ReportPDF;