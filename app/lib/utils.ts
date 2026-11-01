import { match } from "assert";
import { Agents, BonusQualifers, Transactions, PayPeriods, ReserveBalancesTable, BonusPool } from "./definitions";
import { createBonusLog, createTransaction } from "./actions";

// Returns a number rounded to two decimal places.
export const getRoundedNumber = (
  number: number,
) => {
  // Credit to Brian Ustas for this rounding code (https://stackoverflow.com/a/11832950)
  return Math.round((number + Number.EPSILON) * 100) / 100
}

// Calculates the sum of a given object property over an array of Javascript objects
export const getSummedProperty = (
  array: {[index: string]:any},
  property: string,
) => {
  // Credit to Gruff Bunny and Claytronicon for this summing code: https://stackoverflow.com/a/23249575
  return getRoundedNumber(array.reduce(
    function(a: any, b: any){
      if (!isNaN(b[property])) { 
        return Number(a) + Number(b[property])
      };
    }, 0));
}

// Calculates the sum of a given object property over an array of Javascript objects, with a modifer applied to each property
export const getSummedPropertyWithModifier = (
  array: {[index: string]:any},
  property: string,
  modifier: number,
) => {
  return getRoundedNumber(array.reduce(
    function(a: any, b: any){
      if (!isNaN(b[property])) { 
        return Number(a) + (Number(b[property] * modifier))
      };
    }, 0));
}

// Returns an array of Javascript objects sorted by the value of a given property
export const getSortedObjectArray = (
  array: {[index: string]:any},
  property: string,
) => {
  // Credit to Stober for this code: https://stackoverflow.com/a/979289

  return array.sort((a: any, b: any) => parseFloat(a[property]) - parseFloat(b[property]));
}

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
  var date = new Date('1899-12-30');
  date.setUTCDate(date.getUTCDate() + number);

  return date;
}

// Converts a date to a number under the Excel formula.
export const convertDateToNumber = (
  date: Date,
) => {
  const diff = (date.valueOf() - new Date('1899-12-30').valueOf())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return days;
}

// Gets the quarter of a given date
export const getQuarter = (
  date: Date,
) => {
  const month = date.getUTCMonth()

  // Credit to paxdiablo for the quarter code: https://stackoverflow.com/a/11981653
  return Math.floor((month + 3) / 3)
}

// Calculates the commission of an agent's transition.
export const calculateCommission = (
  agent: Agents,
  transaction: Transactions,
) => {

  return (
    agent.agent_id == transaction.agent_id
    ?
    getRoundedNumber(transaction.earned_amount * getAgentRate(agent))
    :
    0
  )
};

// Calculates the bonus funding of an agent's transition.
export const calculateBonusFunding = (
  agent: Agents,
  transaction: Transactions
) => {  
  return (
    agent.agent_id == transaction.agent_id && (transaction.production_credit != 0 && agent.tier != 'Partner')
    ?
    getRoundedNumber(transaction.earned_amount * 0.10)
    :
    0
  )
};

// Calculates the reserve of an agent's transaction.
export const calculateReserve = (
  agent: Agents,
  transaction: Transactions,
  reserveBalance: ReserveBalancesTable
) => {  
  return (
    (agent.agent_id == transaction.agent_id && agent.agent_id == reserveBalance.agent_id) && (agent.tier != 'Partner')
    ?
    getRoundedNumber(calculateCommission(agent, transaction) * getWithholdingPercentage(agent, reserveBalance))
    :
    0
  )
};

// Calculates the first reserve payout date for an agent.
export const getFirstPayoutDate = (
  terminationDate: Date,
) => {
  const date = new Date(terminationDate)
  date.setUTCMonth(date.getUTCMonth() + 6);

  return date;
};

// Calculates the second reserve payout date for an agent.
export const getSecondPayoutDate = (
  terminationDate: Date,
) => {
  const date = new Date(terminationDate)
  // Handle leap date scenario
  if (date.getUTCMonth() == 1 && date.getUTCDate() == 29) {
    date.setUTCFullYear(date.getUTCFullYear() + 1);
    date.setUTCDate(date.getUTCDate() - 1);
  } else {
    date.setUTCFullYear(date.getUTCFullYear() + 1);
  }
  return date;
};

export const getDaysUntilDate = (
  date: Date,
) => {
  const today = new Date();
  const diff = (date.valueOf() - today.valueOf())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return days
};

// Credit to T.J. Crowder for this function: https://stackoverflow.com/a/2536445
export const getMonthsSinceDate = (
  date: Date,
) => {
  const today = new Date();
  const months = ((today.getUTCFullYear() - date.getUTCFullYear()) * 12) + (today.getUTCMonth() - date.getUTCMonth());

  return months
};

// Returns the withholding percentage for agents
export const getWithholdingPercentage = (
  agent: Agents,
  reserveBalance: ReserveBalancesTable,
) => {
  // If agent's reserve balance is already 2500, or agent is partner tier, ignore
  if (reserveBalance.balance >= 2500 || agent.tier == 'Partner') {
    return 0.0;
  }

  // Agents that started within 3 months have 10% witholding, otherwise 25% witholding
  const rate = (
    getMonthsSinceDate(agent.hire_date) < 3 
    ? 
    0.10 
    : 
    0.25
  )

  return rate;
};

export const handleFileUpload = (
  file: any,
  id: string,
  agents: Array<Agents>,
  reserveBalances: Array<ReserveBalancesTable>
) => {
  if (file) {
    var reserve_logs = Array();

    // Loop through each transaction row. For each transaction, upload the data and create/update the respective reserve log.
    for (let i = 0; i < file.length; i++) {
        if (!file[i].every((v : any) => v === '') && (file[i][0] !== "Client Reference ID")) {

          const mock_transaction = {
            id: '',
            agent_id: file[i][1],
            client_id: file[i][0],
            transaction_type: file[i][4],
            trade_date: file[i][5] instanceof Date ? convertDateToNumber(file[i][5]) : file[i][5],
            post_date: file[i][6] instanceof Date ? convertDateToNumber(file[i][6]) : file[i][6],
            description: file[i][8],
            gdc: file[i][11],
            earned_amount: file[i][17],
            production_credit: file[i][20],
            pay_period_id: id,
            policy_credit: file[i][21],
            business: file[i][9],
            trade_rep: file[i][3]
          }

          createTransaction(id, agents, reserveBalances, file[i]);

          const agent = agents.filter(agent => agent.agent_id == mock_transaction.agent_id)[0]
          const agent_id = agent.agent_id

          const reserve_balance = reserveBalances.filter(reserve => reserve.agent_id == agent_id)[0]
          const balance = reserve_balance.balance

          const reserve_fund = (calculateReserve(agent, mock_transaction, reserve_balance))

          if (reserve_logs.filter(log => log.agent_id == agent_id)[0]) {
            reserve_logs.filter(log => log.agent_id == agent_id)[0].balance_change = 
            getRoundedNumber(reserve_logs.filter(log => log.agent_id == agent_id)[0].balance_change + reserve_fund)
          }
          else {
            reserve_logs.push(
              {
                balance: balance,
                balance_change: reserve_fund,
                pay_period_id: id,
                agent_id: agent_id,
              }
            );
          }
        }
    }

    // Loop through each reserve log and upload it.
    for (let i = 0; i < reserve_logs.length; i++) {
      createBonusLog(reserve_logs[i])
    }
  }

} 

// Given a set of report filters and list of transactions, returns an appropriate list of transactions for the report
export const generateReport = (
  reportFilters: any, 
  transactions: Array<Transactions>
) => {

  let filtered = transactions

  // Filter agent data
  if(reportFilters.agent_id !== 'all') {
    filtered = filtered.filter((transaction) => transaction.agent_id == reportFilters.agent_id)
  }

  switch (reportFilters.type) {
    case 'pay_period':
      if (reportFilters.pay_period != '') {
        filtered = filtered.filter((transaction) => transaction.pay_period_id == reportFilters.pay_period);
      }
      break;
    }

  return filtered
}

// Given a set of agents, transactions, and bonus qualifier, calculates the bonus distribution of that quarter.
export const createBonusDistribution = (
    agents: Array<Agents>,
    transactions: Array<Transactions>,
    bonus_qualifier: BonusQualifers
  ) => {
    var distribution = Array();

    agents = agents.filter((agent) => (agent.tier == 'Junior' || agent.tier == 'Senior') && agent.status == 'Active');
    transactions = transactions.filter(transaction => 
      getQuarter(convertNumberToDate(transaction.post_date)) == bonus_qualifier.quarter
      && 
      convertNumberToDate(transaction.post_date).getFullYear() == bonus_qualifier.year)

    const bonus_pool = transactions.reduce(
      (accum, item) => Number(accum) + Number(item.earned_amount), 0) * 0.10
    var qualified_pc = 0

    for (let index = 0; index < agents.length; index++) {
      const qtd_PC = getSummedProperty(transactions.filter(
        transaction => transaction.agent_id == agents[index].agent_id), 'production_credit')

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