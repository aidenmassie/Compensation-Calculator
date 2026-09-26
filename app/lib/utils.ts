import { match } from "assert";
import { Agents, BonusQualifers, Transactions, PayPeriods } from "./definitions";
import { fetchTransactions } from "./data";


// export const formatDateToLocal = (
//   dateStr: string,
//   locale: string = 'en-US',
// ) => {
//   const date = new Date(dateStr);
//   const options: Intl.DateTimeFormatOptions = {
//     day: 'numeric',
//     month: 'short',
//     year: 'numeric',
//   };
//   const formatter = new Intl.DateTimeFormat(locale, options);
//   return formatter.format(date);
// };

// Returns the rate of an agent
export const getAgentRate = (
  agent: Agents,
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

  return rate;
};

// Converts a number to a date under the Excel formula.
export const convertNumberToDate = (
  number: number,
) => {
  var date = new Date(1899, 12, 30);
  date.setDate(date.getDate() + number);

  return date;
}

// Converts a date to a number under the Excel formula.
export const convertDateToNumber = (
  date: Date,
) => {
  const diff = (date.valueOf() - new Date(1899, 12, 30).valueOf())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return days;
}

// Gets the quarter a given date falls in
export const getQuarter = (
  date: Date,
) => {
  const month = date.getMonth()
  
  switch(month) {
    case 0:
    case 1:
    case 2:
      return 1;
    case 3:
    case 4:
    case 5:
      return 2;
    case 6:
    case 7:
    case 8:
      return 3;
    case 9:
    case 10:
    case 11:
      return 4;
  }

  return -1;
}

// Calculates the commission of an agent's transition.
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

// Calculates the bonus funding of an agent's transition.
export const calculateBonusFunding = (
  agent: Agents,
  transaction: Transactions
) => {  
  var fund = 0
  if (transaction.production_credit > 0 && agent.tier != 'Partner') {
    fund = transaction.earned_amount * 0.10
    fund = Math.round((fund + Number.EPSILON) * 100) / 100
  }
  return fund
};

// Calculates the reserve of an agent's transaction.
export const calculateReserve = (
  agent: Agents,
  transaction: Transactions
) => {  
  var reserve = 0
  if (agent.tier != 'Partner') {
    const commission = calculateCommissionRate(agent, transaction);
    reserve = commission * 0.10
    reserve = Math.round((reserve + Number.EPSILON) * 100) / 100
  }
  return reserve;
};

// Calculates the first reserve payout date for an agent.
export const getFirstPayoutDate = (
  terminationDate: Date,
) => {
  terminationDate.setMonth(terminationDate.getMonth() + 6);

  return terminationDate;
};

// Calculates the second reserve payout date for an agent.
export const getSecondPayoutDate = (
  terminationDate: Date,
) => {
  // Handle leap date scenario
  if (terminationDate.getMonth() == 1 && terminationDate.getDate() == 29) {
    terminationDate.setFullYear(terminationDate.getFullYear() + 1);
    terminationDate.setDate(terminationDate.getDate() - 1);
  } else {
    terminationDate.setFullYear(terminationDate.getFullYear() + 1);
  }
  return terminationDate;
};

export const getDaysUntilDate = (
  date: Date,
) => {
  const today = new Date();
  const diff = (date.valueOf() - today.valueOf())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return days
};

export const generateReport = (
  reportFilters: any, 
  transactions: Array<Transactions>, 
) => {
  let filtered = transactions || []

  // Filter agent data
  if(reportFilters.agent_id !== 'all') {
    filtered = filtered.filter(transaction => transaction.agent_id == reportFilters.agent_id)
  }

  switch (reportFilters.reportType) {
    case 'pay_period':
      if (reportFilters.selectedPayPeriods != '') {
        filtered = filtered.filter(transaction => transaction.pay_period_id == reportFilters.pay_period);
      }
      break;
      
      // case 'monthly':
      //   if (reportFilters.month && reportFilters.year) {
      //     filtered = filtered.filter(transaction => 
      //       transaction.post_date.getMonth() == reportFilters.month
      //       &&
      //       transaction.post_date.getFullYear() == reportFilters.year
      //     );
      //   }
      //   break;
      
      // case 'quarterly':
      //   if (reportFilters.quarter && reportFilters.year) {
      //     filtered = filtered.filter(transaction => 
      //       transaction.post_date.getFullYear() == reportFilters.year && (Math.floor((transaction.post_date.getMonth() + 3) / 3)) == reportFilters.quarter
      //     );
      //   }
      //   break;
      
      // case 'annual':
      //   if (reportFilters.year) {
      //     filtered = filtered.filter(transaction => 
      //       transaction.post_date.getFullYear() == reportFilters.year
      //     );
      //   }
      //   break;
      
      // case 'custom':
      //   if (reportFilters.startDate && reportFilters.endDate) {
      //     const start = new Date(reportFilters.startDate);
      //     const end = new Date(reportFilters.endDate);

      //     for (let index = 0; index < transactions.length; index++) {
      //       console.log(transactions[index].post_date)
      //     }
      //     filtered = filtered.filter(transaction => 
      //       new Date(transaction.post_date) >= start && new Date(transaction.post_date) <= end
      //     );
      //   }
      //   break;
    }
  
  return filtered
}

// Given a set of agents, transactions, and bonus qualifier, calculates the bonus distribution of that quarter.
export const createBonusDistribution = (
    agents: Array<Agents>,
    transactions: Array<Transactions>,
    bonus_qualifier: BonusQualifers
  ) => {
    agents = agents.filter((agent) => (agent.tier == 'Junior' || agent.tier == 'Senior') && agent.status == 'Active');
    transactions = transactions.filter(transaction => 
      getQuarter(convertNumberToDate(transaction.post_date)) == bonus_qualifier.quarter
      && 
      convertNumberToDate(transaction.post_date).getFullYear() == bonus_qualifier.year)

    var distribution = Array();
    const bonus_pool = transactions.reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) * 0.10
    var qualified_pc = 0


    for (let index = 0; index < agents.length; index++) {
      const qtd_PC = transactions.filter(
        transaction => transaction.agent_id == agents[index].agent_id).reduce(
          (accum, item) => 
            Number(accum) + Number(item.production_credit), 0)

      qualified_pc += (qtd_PC >= bonus_qualifier.qualifier_pc ? qtd_PC : 0.00)
    }

    for (let index = 0; index < agents.length; index++) {
      const qtd_PC = transactions.filter(
        transaction => transaction.agent_id == agents[index].agent_id).reduce(
          (accum, item) => 
            Number(accum) + Number(item.production_credit), 0)
      const qtd_ea = transactions.filter(
        transaction => transaction.agent_id == agents[index].agent_id).reduce(
          (accum, item) => 
            Number(accum) + Number(item.earned_amount), 0)
      const percentage = Math.round(((qtd_PC / qualified_pc) + Number.EPSILON) * 1000) / 1000

      distribution.push(
        {
          name: agents[index].name,
          tier: agents[index].tier,
          pc: qtd_PC,
          contribution: qtd_ea * 0.1,
          percentage: qtd_PC >= bonus_qualifier.qualifier_pc ? percentage : 0,
          payout: qtd_PC >= bonus_qualifier.qualifier_pc ? Math.round(((percentage * bonus_pool) + Number.EPSILON) * 100) / 100 : 0,
        }
      );
    }

    return distribution;
};