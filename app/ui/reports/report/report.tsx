'use client'

import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import {Table, TR, TH, TD} from '@ag-media/react-pdf-table';

import { formatDateToLocal, calculateCommissionRate, calculateBonusFunding, calculateReserve,
  calculateTotalPAC, calculateTotalPC, calculateTotalCommission, calculateTotalBonus, calculateTotalReserve, calculateNetPay, 
  getAgentRate, getStartDate} from '@/app/lib/utils';

const attributes = (agent,reportFilters,payPeriods) => [
  { idx: 1, name: 'Agent Name', value: `${agent.name}`},
  { idx: 2, name: 'Agent Number', value: `${agent.id}`},
  { idx: 3, name: 'Agent Tier', value: `${agent.tier}`},
  { idx: 4, name: 'Commission Rate', value: `${getAgentRate(agent)*100}%`},
  { idx: 5, name: 'Reserve Rate', value: `25%`},
  { idx: 6, name: 'Start', value: `${reportFilters.selectedPayPeriods ? (payPeriods.filter(payPeriod => payPeriod.id == reportFilters.selectedPayPeriods[0]))[0].startDate.toLocaleDateString() : 'N/A'}`},
  { idx: 7, name: 'End', value: `${reportFilters.selectedPayPeriods ? (payPeriods.filter(payPeriod => payPeriod.id == reportFilters.selectedPayPeriods[0]))[0].endDate.toLocaleDateString() : 'N/A'}`},
  { idx: 8, name: 'Paydate', value: `${reportFilters.selectedPayPeriods ? (payPeriods.filter(payPeriod => payPeriod.id == reportFilters.selectedPayPeriods[0]))[0].payDate.toLocaleDateString() : 'N/A'}`},
]

const table_headers = [
  { idx: 1, name: 'Client ID'},
  { idx: 2, name: 'Rep Name'},
  { idx: 3, name: 'Trade Rep Code'},
  { idx: 4, name: 'Trade/Activity Date'},
  { idx: 5, name: 'Post Date'},
  { idx: 6, name: 'Description'},
  { idx: 7, name: 'Business Category'},
  { idx: 8, name: 'GDC'},
  { idx: 9, name: 'Earned Amount'},
  { idx: 10, name: 'Production Credit'},
  { idx: 11, name: 'Policy Credit'},
]

const table_cells = (data,agent) => [
  { idx: 1, value: `${data.client_id}`},
  { idx: 2, value: `${agent.name}`},
  { idx: 3, value: `${data.trade_rep}`},
  { idx: 4, value: `${data.trade_date.toLocaleDateString()}`},
  { idx: 5, value: `${data.post_date.toLocaleDateString()}`},
  { idx: 6, value: `${data.description}`},
  { idx: 7, value: `${data.business}`},
  { idx: 8, value: `$${data.gdc}`},
  { idx: 9, value: `${data.earned_amount}`},
  { idx: 10, value: `${data.production_credit}`},
  { idx: 11, value: `${data.policy_credit}`},
]

const payments = [
  { idx: 1, text: 'Gross Commissions', value: ''},
  { idx: 2, text: 'Deposit to Reserves', value: ''},
  { idx: 3, text: 'Withdrawl from Reserves', value: ''},
  { idx: 4, text: 'Net Pay', value: ''}
]

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    fontSize: "12px",
  },
  section: {
    padding: '4px',
  },
  line: {
    borderTop: 'solid',
    borderTopWidth: '2px',
    borderTopColor: '#240202',
  },
  header1: {
    textAlign: 'center',
    padding: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  header2: {
    color: '#9e9e9e',
    padding: '4px',
    fontSize: '16px',
    fontWeight: 'normal',
  },
  header3: {
    padding: '4px',
    fontWeight: 'bold',
    backgroundColor: '#acb2cb',
  },
  table: {
    width: "100%",
    fontSize: "8px",
    margin: "10px 0",
  },
  td: {
    backgroundColor: '#04176b',
    fontWeight: 'bold',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'row',
    color: '#ffffff',
    padding: 6,
  },
  inline: {
    display: 'flex',
    flexDirection: 'row',
  }
});

const ReportPDF = ({reportData,agents,reportFilters,payPeriods}) => (
  <Document>
    {((reportFilters.agentId == 'all' ? agents : agents.filter(agent => agent.id == reportFilters.agentId)) || []).map((agent) => (
      <Page size="A4" orientation="landscape" style={styles.page}>

        {/* The header */}
        <View style={styles.section}>
          <View style={styles.header1}>
            <Text>Platinum Insurance and Financial Services, LLC</Text>
            <Text style={styles.header2}>
              Weekly Commission Pay Statement
            </Text>
          </View>
        </View>

        <View style={styles.line}></View>

        {/* The agent values */}
        <View style={styles.section}>
            {attributes(agent,reportFilters,payPeriods).map((attribute) => (
              <Text key={attribute.idx}>{attribute.name}{attribute.value}</Text>
            ))}
            <Text style={{fontWeight: 'bold'}}>Agent:</Text>
          </View>

          {/* The transactions */}
          <View style={styles.section}>
            <Text>Transaction Detail</Text>
            <div style={styles.inline}>
              <Table style={styles.table}>
                <TH>
                  {table_headers.map((header) => (
                    <TD style={styles.td} key={header.idx}>{header.name}</TD>
                  ))}
                </TH>
                {(reportData.filter(transaction => transaction.agent_id == agent.id) || []).map((data) => (
                  <TR>
                    {table_cells(data,agent).map((cell) => (
                      <TD key={cell.idx}>{cell.value}</TD>
                    ))}
                  </TR>
                ))}
              </Table>

              <Table style={styles.table}>
                <TH>
                  <TD style={styles.td} key={null}>Bonus Pool</TD>
                </TH>
                {(reportData.filter(transaction => transaction.agent_id == agent.id) || []).map((data) => (
                  <TR>
                      <TD>test</TD>
                  </TR>
                ))}
              </Table>
            </div>
          </View>

          <View style={styles.section}> 
            <div style={styles.header3}> 
              <Text>Gross Commissions </Text>
              <Text style={{marginLeft: 'auto', marginRight: 0}}> {
              calculateTotalCommission(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
              }</Text>
            </div> 
            <Text>Deposit to Reserves -(${
              calculateTotalBonus(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
            })</Text>
            <Text>Withdraw from Reserves (${
              calculateTotalReserve(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
            })</Text> 
            <Text style={styles.header3}>
              Net Pay $
              <Text style={{marginLeft: 'auto', marginRight: 0}}>
                {
                  calculateNetPay(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                }
              </Text>
            </Text>

            <Text>Total PAC ${
              calculateTotalPAC(reportData.filter(transaction => transaction.agent_id == agent.id) || [])
            }</Text>
            <Text>Total PC {
              calculateTotalPC(reportData.filter(transaction => transaction.agent_id == agent.id) || [])
            }</Text> 
          </View>
        </Page>
      ))}
    </Document>
)

export default ReportPDF;