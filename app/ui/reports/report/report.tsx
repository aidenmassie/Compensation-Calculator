'use client'

import { Page, Font, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import {Table, TR, TH, TD} from '@ag-media/react-pdf-table';

import { formatDateToLocal, calculateCommissionRate, calculateBonusFunding, calculateReserve,
  calculateTotalPAC, calculateTotalPC, calculateTotalCommission, calculateTotalBonus, calculateTotalReserve, calculateNetPay, 
  getAgentRate, convertNumberToDate} from '@/app/lib/utils';
import postgres from 'postgres';
import { Agents, PayPeriods, Transactions } from '@/app/lib/definitions';


const attributes1 = (agent) => [
  { idx: 1, name: 'Agent Name', value: `${agent.name}`},
  { idx: 2, name: 'Agent Number', value: `${agent.id}`},
]

const attributes2 = (agent) => [
  { idx: 1, name: 'Agent Tier', value: `${agent.tier}`},
  { idx: 2, name: 'Commission Rate', value: `${getAgentRate(agent)*100}%`},
  { idx: 3, name: 'Reserve Rate', value: `25%`},
 ]

const attributes3 = (reportFilters,payPeriods) => [
  { idx: 1, name: 'Start', value: `${reportFilters.selectedPayPeriods ? payPeriods.filter(payPeriod => reportFilters.selectedPayPeriods.includes(payPeriod.id))[0].startDate.toLocaleDateString() : 'N/A'}`},
  { idx: 2, name: 'End', value: `${reportFilters.selectedPayPeriods ? payPeriods.filter(payPeriod => reportFilters.selectedPayPeriods.includes(payPeriod.id))[0].endDate.toLocaleDateString() : 'N/A'}`},
  { idx: 3, name: 'Paydate', value: `${reportFilters.selectedPayPeriods ? payPeriods.filter(payPeriod => reportFilters.selectedPayPeriods.includes(payPeriod.id))[0].payDate.toLocaleDateString() : 'N/A'}`},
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
  { idx: 9, name: 'PAC'},
  { idx: 10, name: 'Earned Commission'},
  { idx: 11, name: 'Production Credit'},
  { idx: 12, name: 'Policy Credit'},
]

const table_cells = (data,agent) => [
  { idx: 1, value: `${data.client_id}`},
  { idx: 2, value: `${agent.name}`},
  { idx: 3, value: `${data.trade_rep}`},
  { idx: 4, value: `${convertNumberToDate(data.trade_date).toLocaleDateString()}`},
  { idx: 5, value: `${convertNumberToDate(data.post_date).toLocaleDateString()}`},
  { idx: 6, value: `${data.description}`},
  { idx: 7, value: `${data.business}`},
  { idx: 8, value: `$${Number(data.gdc).toLocaleString('en-US')}`},
  { idx: 9, value: `$${Number(data.earned_amount.toLocaleString()).toLocaleString('en-US')}`},
  { idx: 10, value: `$${Number(calculateCommissionRate(agent,data)).toLocaleString('en-US')}`},
  { idx: 11, value: `${Number(data.production_credit).toLocaleString('en-US')}`},
  { idx: 12, value: `${Number(data.policy_credit).toLocaleString('en-US')}`},
]

const payments1 = (agent, reportData) => [
  { idx: 1, text: 'Gross Commissions', value: `${(Math.round(((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`},
  { idx: 2, text: 'Deposit to Reserves', value: `${(Math.round((((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -0.25) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`},
  { idx: 3, text: 'Withdrawl from Reserves', value: `${(Math.round((((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) < 0 
      ? (reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -1
      :
      0) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`},
  { idx: 4, text: 'Net Pay', value: `${(Math.round((((Math.round(((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) + Number.EPSILON) * 100) / 100)
    +
    (Math.round((((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -0.25) + Number.EPSILON) * 100) / 100)
    +
    (Math.round((((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) < 0 
      ? (reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -1
      :
      0) + Number.EPSILON) * 100) / 100)) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`}
]

const payments2 = (agent, reportData) => [
  { idx: 1, text: 'Total Production Credit for Commission Period', value: `${Math.round(((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.production_credit), 0) + Number.EPSILON) * 100) / 100}`},
  { idx: 2, text: 'Total Item Policy Credit for Commission Period', value: `${Math.round(((reportData.filter(
    transaction => transaction.agent_id == agent.id) || []).reduce(
      (accum, item) => Number(accum) + Number(item.policy_credit), 0) + Number.EPSILON) * 100) / 100}`},
]

const bonus_pool = [
  {
    idx: 1
  }
]

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    fontSize: '12px',
    padding: '8px',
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
    fontSize: '8px',
    margin: '10px',
  },
  td: {
    backgroundColor: '#04176b',
    fontWeight: 'bold',
    alignContent: 'center',
    // display: 'flex',
    // flexDirection: 'column',
    // flexWrap: "wrap",
    color: '#ffffff',
    padding: 2,
    height: '40px',
  },
  inline: {
    display: 'flex',
    flexDirection: 'row',
  }
});

const ReportPDF = (
  {
    reportData,
    agents,
    reportFilters,
    payPeriods
  }
  :
  {
    reportData: postgres.RowList<Transactions[]>,
    agents: postgres.RowList<Agents[]>,
    reportFilters: any,
    payPeriods: postgres.RowList<PayPeriods[]>,
  }
  ) => (

  <Document>
    {((reportFilters.agentId == 'all' ? agents : agents.filter(agent => agent.id == reportFilters.agentId)) || []).map((agent) => (
      <Page size="A4" orientation="landscape" style={styles.page}>

        {/* The header */}
        <View style={styles.header1}>
          <Text>Platinum Insurance and Financial Services, LLC</Text>
          <Text style={styles.header2}>
            Weekly Commission Pay Statement
          </Text>
        </View>

        <View style={styles.line}></View>

        {/* The agent values */}
        <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center'}}>
          <View style={{display: 'flex', flexDirection: 'column', padding: '16px'}}>
            {attributes1(agent).map((attribute) => (
              <Text key={attribute.idx} style={{fontWeight: 'bold'}}>{attribute.name}: <Text style={{fontWeight: 'normal'}}>{attribute.value}</Text></Text>
            ))}
          </View>
          <View style={{display: 'flex', flexDirection: 'column', padding: '16px'}}>
            {attributes2(agent).map((attribute) => (
                <Text key={attribute.idx} style={{fontWeight: 'bold'}}>{attribute.name}: <Text style={{fontWeight: 'normal'}}>{attribute.value}</Text></Text>
            ))}
          </View>
          <View style={{display: 'flex', flexDirection: 'column', padding: '16px'}}>
            {attributes3(reportFilters,payPeriods).map((attribute) => (
                <Text key={attribute.idx} style={{fontWeight: 'bold'}}>{attribute.name}: <Text style={{fontWeight: 'normal'}}>{attribute.value}</Text></Text>
            ))}
          </View>
        </View>


        {/* The transactions */}
        <Text style={{fontWeight: 'bold'}}>Transaction Details:</Text>

        <View style={styles.inline}>
          <Table style={[styles.table,{width: '90%'}]}>
              <TH>
                {table_headers.map((header) => (
                  <TD key={header.idx} style={styles.td}>{header.name}</TD>
                ))}
              </TH>
              {(reportData.filter(transaction => transaction.agent_id == agent.id) || []).map((data) => (
                <TR>
                  {table_cells(data,agent).map((cell) => (
                    <TD key={cell.idx} style={[styles.td, {color: 'black', backgroundColor: '#ffffff', fontWeight: 'normal'}]}>{cell.value}</TD>
                  ))}
                </TR>
              ))}
            </Table>
  
          <View style={{width: '2%'}}></View>
      
            <Table style={[styles.table,{width: '8%'}]}>
              <TH>
                <TD style={styles.td} key={null}>Bonus Pool</TD>
              </TH>
              {(reportData.filter(transaction => transaction.agent_id == agent.id) || []).map((data, idx) => (
                <TR>
                  <TD style={[styles.td, {color: 'black', backgroundColor: '#ffffff', fontWeight: 'normal'}]} key={idx}>{(Math.round(((data.earned_amount * 0.10) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}</TD>
                </TR>
              ))}
            </Table>
        </View>

        {/* The payments */}
        {payments1(agent,reportData).map((payment) => (
          <View key={payment.idx} style={[styles.inline,{width: '80%'}, payment.idx == 1 || payment.idx == 4 ? styles.header3 : {padding: '4px'}]}> 
              <Text>{payment.text}:</Text>
              <Text style={{marginLeft: 'auto', marginRight: 0}}>{Number(payment.value) !== 0 ? `$${payment.value}` : '--'}</Text>
          </View>
        ))}

        {payments2(agent,reportData).map((payment) => (
          <View key={payment.idx} style={[styles.inline, {width: '80%'},{padding: '4px'}]}> 
              <Text>{payment.text}:</Text>
              <Text style={{marginLeft: 'auto', marginRight: 0}}>{Number(payment.value) !== 0 ? `$${payment.value}` : '--'}</Text>
          </View>
        ))}
      </Page>
    ))}
  </Document>
)

export default ReportPDF;