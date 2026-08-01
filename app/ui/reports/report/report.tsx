'use client'

import { Page, Text, View, Document, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';

import { generateReport } from '@/app/lib/utils';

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

export const ReportPDF = (reportFilters, transactions, payPeriods) => (
        <Document>
            <Page size="A4" style={styles.page}>
            <View style={styles.section}>
                <Text>Platinum Insurance and Financial Services, LLC</Text>
            </View>
            {transactions?.map((transactions) => (
                <Text>
                    {transactions.client_id}
                </Text>
            ))}
            </Page>
        </Document>
);