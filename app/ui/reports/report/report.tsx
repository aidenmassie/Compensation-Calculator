'use client'

import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import {Table, TR, TH, TD} from '@ag-media/react-pdf-table';

import { formatDateToLocal, calculateCommissionRate, calculateBonusFunding, calculateReserve,
  calculateTotalPAC, calculateTotalPC, calculateTotalCommission, calculateTotalBonus, calculateTotalReserve, calculateNetPay } from '@/app/lib/utils';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#E4E4E4',
    fontSize: "10px",
  },
  header1: {
    textAlign: 'center',
    fontSize: "14px",
    fontWeight: 'bold',
  },
  header2: {
    color: '#9e9e9e',
    fontSize: "10px",
    fontWeight: 'normal',
  },
  header3: {
    fontSize: "12px",
    fontWeight: 'bold',
  },
  section: {
    margin: 5,
    padding: 5,
    flexGrow: 1
  },
  a: {
    flexDirection: "column",
  },
  b: {
    fontWeight: "bold",
    marginLeft: "auto",
    marginRight: 0,
  },
  table: {
    width: "100%",
    fontSize: "8px",
    margin: "10px 0",
  },
  td: {
    backgroundColor: '#04176b',
    color: '#E4E4E4',
    padding: 6,
  },
  netPay: {
    backgroundColor: '#acb2cb',
    fontWeight: 'bold',
    fontSize: "12px",
    padding: 6,
  }
});

const ReportPDF = ({reportData,agents,reportFilters}) => (
        <Document>
          {((reportFilters.agentId == 'all' ? agents : agents.filter(agent => agent.id == reportFilters.agentId)) || []).map((agent) => (
            <Page size="A4" orientation="landscape" style={styles.page}>
              <View style={styles.section}>
                <View style={styles.header1}>
                  <Text>Platinum Insurance and Financial Services, LLC</Text>
                  <Text style={styles.header2}>
                    Weekly Commission Pay Statement
                  </Text>
                </View>

                  <View style={styles.section}>
                    <Text style={{fontWeight: 'bold'}}>Agent:</Text>
                    <Text>{agent.name}</Text>
                    <Text style={{fontWeight: 'bold'}}>Rep Code:</Text>
                    <Text>{agent.id}</Text>
                    <Text style={{fontWeight: 'bold'}}>Commission Rate:</Text>
                    <Text>{agent.id}</Text>
                    <Text style={{fontWeight: 'bold'}}>Status:</Text>
                    <Text>{agent.tier} Agent</Text>
                    <Text style={{fontWeight: 'bold'}}>Transactions:</Text>
                    <Text>{(reportData.filter(transaction => transaction.agent_id == agent.id) || []).length}</Text>
    
                    <Text style={styles.header3}>Transaction Detail</Text>
                      <Table style={styles.table}>
                        <TH>
                          <TD style={styles.td}>Client Ref. ID</TD>
                          <TD style={styles.td}>Rep. Name</TD>
                          <TD style={styles.td}>Trade Rep. Code</TD>
                          <TD style={styles.td}>Transaction Type</TD>
                          <TD style={styles.td}>Trade/Activity Date</TD>
                          <TD style={styles.td}>Post Date</TD>
                          <TD style={styles.td}>Description</TD>
                          <TD style={styles.td}>Business Category</TD>
                          <TD style={styles.td}>GDC</TD>
                          <TD style={styles.td}>Earned Amount</TD>
                          <TD style={styles.td}>Production Cred.</TD>
                          <TD style={styles.td}>Policy Cred.</TD>
                          <TD style={styles.td}>Gross Comm.</TD>
                          <TD style={styles.td}>Bonus WH</TD>
                          <TD style={styles.td}>Reserve WH</TD>
                          <TD style={styles.td}>Net Pay</TD>
                        </TH>
                        {(reportData.filter(transaction => transaction.agent_id == agent.id) || []).map((data) => (
                          <TR>
                            <TD>{data.client_id}</TD>
                            <TD>{agent.name}</TD>
                            <TD>{data.trade_rep}</TD>
                            <TD>{data.transaction_type}</TD>
                            <TD>{formatDateToLocal(data.trade_date).toString()}</TD>
                            <TD>{formatDateToLocal(data.post_date).toString()}</TD>
                            <TD>{data.description}</TD>
                            <TD>{data.business}</TD>
                            <TD>${data.gdc}</TD>
                            <TD>{data.earned_amount}</TD>
                            <TD>{data.production_credit}</TD>
                            <TD>{data.policy_credit}</TD>
                            <TD>${calculateCommissionRate(agent, data.gdc)}</TD>
                            <TD>${calculateBonusFunding(agent, data.earned_amount, data.production_credit)}</TD>
                            <TD>${calculateReserve(agent, calculateCommissionRate(agent, data.gdc))}</TD>
                            <TD>${Math.round((calculateCommissionRate(agent, data.gdc) - calculateBonusFunding(agent, data.earned_amount, data.production_credit) - calculateReserve(agent, calculateCommissionRate(agent, data.gdc))) * 100) / 100}</TD>
                          </TR>
                        ))}
                      </Table>
                    <Text style={styles.header3}>Pay Summary</Text>
                    <Text style={{fontWeight: 'bold'}}>Total PAC ${
                    calculateTotalPAC(reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                    }</Text>
                    <Text style={{fontWeight: 'bold'}}>Total PC {
                    calculateTotalPC(reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                    }</Text> 
                    <Text style={{fontWeight: 'bold'}}>Gross Commission {
                    calculateTotalCommission(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                    }</Text> 
                    <Text style={{fontWeight: 'bold'}}>Bonus Pool Witholding (${
                    calculateTotalBonus(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                    })</Text> 
                    <Text style={{fontWeight: 'bold'}}>Reserve Withholding (${
                    calculateTotalReserve(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                    })</Text> 
                    <Text style={styles.netPay}>NET PAY <Text style={{marginRight: 0, marginLeft: "auto",}}>${
                      calculateNetPay(agent, reportData.filter(transaction => transaction.agent_id == agent.id) || [])
                      }</Text></Text>
                  </View>
              </View>
            </Page>
          ))}
        </Document>
)

export default ReportPDF;