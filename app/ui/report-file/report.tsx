'use client'

import { Page, Font, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import { Table, TR, TH, TD } from '@ag-media/react-pdf-table';

import { calculateCommissionRate, getAgentRate, convertNumberToDate } from '@/app/lib/utils';
import { Agents, PayPeriods, Transactions } from '@/app/lib/definitions';
import { report_filters } from '../reports/generate-report';

import postgres from 'postgres';

const attributes1 = (agent: Agents) => [
  { name: 'Agent Name', value: `${agent.name}` },
  { name: 'Agent Number', value: `${agent.agent_id}` },
]

const attributes2 = (agent: Agents) => [
  { name: 'Agent Tier', value: `${agent.tier}` },
  { name: 'Commission Rate', value: `${getAgentRate(agent) * 100}%` },
  { name: 'Reserve Rate', value: `25%` },
]

const attributes3 = (reportFilters, payPeriods: Array<PayPeriods>) => [
  { name: 'Start Date', value: `${ payPeriods.some(e => e.id === reportFilters.pay_period) ? payPeriods.find(e => e.id === reportFilters.pay_period).start_date.toLocaleDateString() : 'N/A'}` },
  { name: 'End Date', value: `${ payPeriods.some(e => e.id === reportFilters.pay_period) ? payPeriods.find(e => e.id === reportFilters.pay_period).end_date.toLocaleDateString() : 'N/A'}` },
  { name: 'Pay Date', value: `${ payPeriods.some(e => e.id === reportFilters.pay_period) ? payPeriods.find(e => e.id === reportFilters.pay_period).pay_date.toLocaleDateString() : 'N/A'}` },
]

const table_headers = [
  { name: 'Client ID' },
  { name: 'Rep Name' },
  { name: 'Trade Rep Code' },
  { name: 'Trade/Activity Date' },
  { name: 'Post Date' },
  { name: 'Description' },
  { name: 'Business Category' },
  { name: 'GDC' },
  { name: 'PAC' },
  { name: 'Earned Commission' },
  { name: 'Production Credit' },
  { name: 'Policy Credit' },
]

const table_cells = (data: Transactions, agent: Agents) => [
  { value: `${data.client_id}` },
  { value: `${agent.name}` },
  { value: `${data.trade_rep}` },
  { value: `${convertNumberToDate(data.trade_date).toLocaleDateString()}` },
  { value: `${convertNumberToDate(data.post_date).toLocaleDateString()}` },
  { value: `${data.description}` },
  { value: `${data.business}` },
  { value: `$${Number(data.gdc).toLocaleString('en-US')}` },
  { value: `$${Number(data.earned_amount.toLocaleString()).toLocaleString('en-US')}` },
  { value: `$${Number(calculateCommissionRate(agent, data)).toLocaleString('en-US')}` },
  { value: `${Number(data.production_credit).toLocaleString('en-US')}` },
  { value: `${Number(data.policy_credit).toLocaleString('en-US')}` },
]

const payments1 = (agent: Agents, reportData: Array<Transactions>) => [
  {
    text: 'Gross Commissions', value: `${(Math.round(((reportData.filter(
      transaction => transaction.agent_id == agent.agent_id) || []).reduce(
        (accum, item) => Number(accum) + Number(item.earned_amount), 0) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`
  },
  {
    text: 'Deposit to Reserves', value: `${(Math.round((((reportData.filter(
      transaction => transaction.agent_id == agent.agent_id) || []).reduce(
        (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -0.25) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`
  },
  {
    text: 'Withdrawl from Reserves', value: `${(Math.round((((reportData.filter(
      transaction => transaction.agent_id == agent.agent_id) || []).reduce(
        (accum, item) => Number(accum) + Number(item.earned_amount), 0) < 0
      ? (reportData.filter(
        transaction => transaction.agent_id == agent.agent_id) || []).reduce(
          (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -1
      :
      0) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`
  },
  {
    text: 'Net Pay', value: `${(Math.round((((Math.round(((reportData.filter(
      transaction => transaction.agent_id == agent.agent_id) || []).reduce(
        (accum, item) => Number(accum) + Number(item.earned_amount), 0) + Number.EPSILON) * 100) / 100)
      +
      (Math.round((((reportData.filter(
        transaction => transaction.agent_id == agent.agent_id) || []).reduce(
          (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -0.25) + Number.EPSILON) * 100) / 100)
      +
      (Math.round((((reportData.filter(
        transaction => transaction.agent_id == agent.agent_id) || []).reduce(
          (accum, item) => Number(accum) + Number(item.earned_amount), 0) < 0
        ? (reportData.filter(
          transaction => transaction.agent_id == agent.agent_id) || []).reduce(
            (accum, item) => Number(accum) + Number(item.earned_amount), 0) * -1
        :
        0) + Number.EPSILON) * 100) / 100)) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}`
  }
]

const payments2 = (agent: Agents, reportData: Array<Transactions>) => [
  {
    text: 'Total Production Credit for Commission Period', value: `${Math.round(((reportData.filter(
      transaction => transaction.agent_id == agent.agent_id) || []).reduce(
        (accum, item) => Number(accum) + Number(item.production_credit), 0) + Number.EPSILON) * 100) / 100}`
  },
  {
    text: 'Total Item Policy Credit for Commission Period', value: `${Math.round(((reportData.filter(
      transaction => transaction.agent_id == agent.agent_id) || []).reduce(
        (accum, item) => Number(accum) + Number(item.policy_credit), 0) + Number.EPSILON) * 100) / 100}`
  },
]

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#f5e9dd',
    fontSize: '12px',
    padding: '8px',
  },
  line: {
    borderTop: 'solid',
    borderTopWidth: '2px',
    borderTopColor: '#1c2e4c',
  },
  header1: {
    textAlign: 'center',
    color: '#efdfb8',
    backgroundColor: '#101b30',
    padding: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  header2: {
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
    backgroundColor: '#101b30',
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
    {
      ((reportFilters.agent_id == 'all' ? agents : agents?.filter(agent => agent.agent_id == reportFilters.agent_id))).map((agent,idx) => (
        <Page key={idx} size="A4" orientation="landscape" style={styles.page}>

          {/* The header */}
          <View style={styles.header1}>
            <Text>Platinum Insurance and Financial Services, LLC</Text>
            <Text style={styles.header2}>
              Weekly Commission Pay Statement
            </Text>
          </View>

          {/* The agent values */}
          <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
            <View style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
              {attributes1(agent).map((attribute, idx) => (
                <Text key={idx} style={{ fontWeight: 'bold' }}>{`${attribute.name}: `}
                  <Text style={{ fontWeight: 'normal' }}>{`${attribute.value}`}</Text>
                </Text>
              ))}
            </View>
            <View style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
              {attributes2(agent).map((attribute, idx) => (
                <Text key={idx} style={{ fontWeight: 'bold' }}>{`${attribute.name}: `}
                  <Text style={{ fontWeight: 'normal' }}>{`${attribute.value}`}</Text>
                </Text>
              ))}
            </View>
            <View style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
              {attributes3(reportFilters, payPeriods).map((attribute, idx) => (
                <Text key={idx} style={{ fontWeight: 'bold' }}>{`${attribute.name}: `}
                  <Text style={{ fontWeight: 'normal' }}>{`${attribute.value}`}</Text>
                </Text>
              ))}
            </View>
          </View>


          {/* The transactions */}
          <Text style={{ fontWeight: 'bold' }}>Transaction Details:</Text>

          <View style={styles.inline}>
            <Table style={[styles.table, { width: '90%' }]}>
              <TH>
                {table_headers.map((header,idx) => (
                  <TD key={idx} style={styles.td}>{header.name}</TD>
                ))}
              </TH>
              {(reportData.filter(transaction => transaction.agent_id == agent.agent_id) || []).map((data) => (
                <TR>
                  {table_cells(data, agent).map((cell,idx) => (
                    <TD key={idx} style={[styles.td, { color: '#bf9552', backgroundColor: '#faf3ea', fontWeight: 'normal' }]}>{cell.value}</TD>
                  ))}
                </TR>
              ))}
            </Table>

            <View style={{ width: '2%' }}></View>

            <Table style={[styles.table, { width: '8%' }]}>
              <TH>
                <TD style={styles.td} key={null}>Bonus Pool</TD>
              </TH>
              {(reportData.filter(transaction => transaction.agent_id == agent.agent_id) || []).map((data, idx) => (
                <TR>
                  <TD style={[styles.td, { color: '#bf9552', backgroundColor: '#faf3ea', fontWeight: 'normal' }]} key={idx}>{(Math.round(((data.earned_amount * 0.10) + Number.EPSILON) * 100) / 100).toLocaleString('en-US')}</TD>
                </TR>
              ))}
            </Table>
          </View>

          {/* The payments */}
          {payments1(agent, reportData).map((payment, idx) => (
            <View key={idx} style={[styles.inline, { width: '80%' }, idx == 1 || idx == 4 ? styles.header3 : { padding: '4px' }]}>
              <Text>{payment.text}:</Text>
              <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{Number(payment.value) !== 0 ? `$${payment.value}` : '--'}</Text>
            </View>
          ))}

          {payments2(agent, reportData).map((payment, idx) => (
            <View key={idx} style={[styles.inline, { width: '80%' }, { padding: '4px' }]}>
              <Text>{payment.text}:</Text>
              <Text style={{ marginLeft: 'auto', marginRight: 0 }}>{Number(payment.value) !== 0 ? `$${payment.value}` : '--'}</Text>
            </View>
          ))}
        </Page>
      ))
    }
  </Document>
)

export default ReportPDF;