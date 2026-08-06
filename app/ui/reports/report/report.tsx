'use client'

import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

import { calculateCommissionRate, calculateBonusFunding, calculateReserve } from '@/app/lib/utils';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#E4E4E4'
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1
  }
});

const ReportPDF = ({reportData,agents,reportFilters}) => (
        <Document>
            <Page size="A4" style={styles.page}>
            <View style={styles.section}>
                <Text>Platinum Insurance and Financial Services, LLC</Text>

                {((reportFilters.agentId == 'all' ? agents : agents.filter(agent => agent.id == reportFilters.agentId)) || []).map((agent) => (
                  <View style={styles.section}>
                    <Text>{agent.name}</Text>
                    <Text>{agent.id}</Text>
                    <Text>{agent.tier} Agent</Text>
                                    {(reportData.filter(transaction => transaction.agent_id == agent.id) || []).map((data) => (
                  <Text>
                    {data.client_id} | {data.transaction_type} | {data.description} | {data.gdc} | {calculateCommissionRate(agent, data.gdc)} | {calculateBonusFunding(agent, data.earned_amount, data.production_credit)} | {calculateReserve(agent, calculateCommissionRate(agent, data.gdc))}
                  </Text>
              ))}
                  <Text>Pay Summary</Text>
                  </View>
                ))}
            </View>
            </Page>
        </Document>
)

export default ReportPDF;