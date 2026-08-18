import { match } from "assert";
import { Agents, Transactions } from "./definitions";
import { fetchTransactions } from "./data";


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
  earned_amount: number,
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

  var commission = earned_amount * rate 
  // Credit to yuyicman for this rounding code
  commission = Math.round((commission + Number.EPSILON) * 100) / 100

  return commission
};

export const calculateBonusFunding = (
  agent: Agents,
  earned_amount: number,
  pc: number,
) => {  
  var fund = 0
  if (pc > 0 && agent.tier != 'Partner') {
    fund = earned_amount * 0.10
    fund = Math.round((fund + Number.EPSILON) * 100) / 100
  }
  return fund
};

export const calculateReserve = (
  agent: Agents,
  commission: number,
) => {  
  var reserve = 0
  if (agent.tier != 'Partner') {
    reserve = commission * 0.10
    reserve = Math.round((reserve + Number.EPSILON) * 100) / 100
  }
  return reserve
};

export const calculateTotalPAC = (
  transactions,
) => {  
  var sum = 0

  for (let index = 0; index < transactions.length; index++) {
    sum = sum + Number(transactions[index].gdc);
  }

  return Math.round((sum + Number.EPSILON) * 100) / 100
};

export const calculateTotalPC = (
  transactions,
) => {  
  var sum = 0

  for (let index = 0; index < transactions.length; index++) {
    sum = sum + Number(transactions[index].production_credit);
  }

  return Math.round((sum + Number.EPSILON) * 100) / 100
};

export const calculateTotalCommission = (
  agent,
  transactions,
) => {  
  var sum = 0

  for (let index = 0; index < transactions.length; index++) {
    sum = sum + calculateCommissionRate(agent, Number(transactions[index].production_credit));
  }

  return Math.round((sum + Number.EPSILON) * 100) / 100
};

export const calculateTotalBonus = (
  agent,
  transactions,
) => {  
  var sum = 0

  for (let index = 0; index < transactions.length; index++) {
    sum = sum + calculateBonusFunding(agent, Number(transactions[index].earned_amount), Number(transactions[index].production_credit));
  }

  return Math.round((sum + Number.EPSILON) * 100) / 100
};

export const calculateTotalReserve = (
  agent,
  transactions,
) => {  
  var sum = 0

  for (let index = 0; index < transactions.length; index++) {
    sum = sum + calculateReserve(agent, calculateCommissionRate(agent, Number(transactions[index].production_credit)));
  }

  return Math.round((sum + Number.EPSILON) * 100) / 100
};

export const calculateNetPay = (
  agent,
  transactions,
) => {  
  var sum = 0

  for (let index = 0; index < transactions.length; index++) {
    sum = sum + Math.round((calculateCommissionRate(agent, transactions[index].gdc) - calculateBonusFunding(agent, transactions[index].earned_amount, transactions[index].production_credit) - calculateReserve(agent, calculateCommissionRate(agent, transactions[index].gdc))) * 100) / 100;
  }

  return Math.round((sum + Number.EPSILON) * 100) / 100
};

export function generateReport (reportFilters, transactions, payPeriods)
{
  let filtered = transactions || []

  // Filter agent data
  if(reportFilters.agentId !== 'all') {
    filtered = filtered.filter(transaction => transaction.agent_id == reportFilters.agentId)
  }

  switch (reportFilters.reportType) {
    case 'pay_period':
      if (reportFilters.selectedPayPeriods.length > 0) {
        filtered = filtered.filter(transaction => reportFilters.selectedPayPeriods.includes(transaction.pay_period_id));
      }
      break;
      
      case 'monthly':
        if (reportFilters.month && reportFilters.year) {
          filtered = filtered.filter(transaction => 
            transaction.post_date.getMonth() == reportFilters.month
            &&
            transaction.post_date.getFullYear() == reportFilters.year
          );
        }
        break;
      
      case 'quarterly':
        if (reportFilters.quarter && reportFilters.year) {
          filtered = filtered.filter(transaction => 
            transaction.post_date.getFullYear() == reportFilters.year && (Math.floor((transaction.post_date.getMonth() + 3) / 3)) == reportFilters.quarter
          );
        }
        break;
      
      case 'annual':
        if (reportFilters.year) {
          filtered = filtered.filter(transaction => 
            transaction.post_date.getFullYear() == reportFilters.year
          );
        }
        break;
      
      case 'custom':
        if (reportFilters.startDate && reportFilters.endDate) {
          const start = new Date(reportFilters.startDate);
          const end = new Date(reportFilters.endDate);

          for (let index = 0; index < transactions.length; index++) {
            console.log(transactions[index].post_date)
          }
          filtered = filtered.filter(transaction => 
            new Date(transaction.post_date) >= start && new Date(transaction.post_date) <= end
          );
        }
        break;
    }

  return filtered
}