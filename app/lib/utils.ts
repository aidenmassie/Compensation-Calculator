import { Agents, Transactions } from "./definitions";

export const formatDateToLocal = (
  dateStr: string,
  locale: string = 'en-US',
) => {
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  const formatter = new Intl.DateTimeFormat(locale, options);
  return formatter.format(date);
};

export const getFirstPayoutDate = (
  terminationDate: Date,
) => {
  const firstPayoutDate = new Date(terminationDate);
  firstPayoutDate.setMonth(firstPayoutDate.getMonth() + 6);

  return firstPayoutDate
};

export const getSecondPayoutDate = (
  terminationDate: Date,
) => {
  const secondPayoutDate = new Date(terminationDate);
  secondPayoutDate.setMonth(terminationDate.getMonth() + 12);

  return secondPayoutDate
};

export const getDaysUntilDate = (
  date: Date,
) => {
  const today = new Date();
  const diff = (date.valueOf() - today.valueOf())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return days
};

export const calculateCommissionRate = (
  agent: Agents,
  transaction: Transactions,
) => {
  const rate = (
    agent.tier == 'Partner' ?
    0.95 : 
    agent.tier == 'Senior' ?
    0.80 :
    agent.tier == 'Junior' ?
    0.70 :
    0.60
  )

  var commission = transaction.earned_amount * rate 
  // Credit to yuyicman for this rounding code
  commission = Math.round((commission + Number.EPSILON) * 100) / 100

  return commission
};

export const calculateBonusFunding = (
  transaction: Transactions,
) => {  
  var fund = 0
  if (transaction.pc != 0) {
    fund = transaction.earned_amount * 0.10
    fund = Math.round((fund + Number.EPSILON) * 100) / 100
  }
  return fund
};