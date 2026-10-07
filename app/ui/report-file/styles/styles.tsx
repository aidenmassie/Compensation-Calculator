import { StyleSheet } from '@react-pdf/renderer';

export const styles = StyleSheet.create({
  page: {
    backgroundColor: 'white',
    fontSize: '12px',
    padding: '8px',
  },
  header1: {
    textAlign: 'center',
    color: 'white',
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
    color: 'white',
    backgroundColor: '#101b30',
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
    color: 'white',
    padding: 2,
    height: '40px',
  },
  inline: {
    display: 'flex',
    flexDirection: 'row',
  }
});