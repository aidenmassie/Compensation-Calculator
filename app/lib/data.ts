import postgres from 'postgres';
import {
  Agents, BonusQualifers, Payments, PaymentsTable, PayPeriods, ReserveBalancesTable, TerminatedReserveBalancesTable, Transactions, ReserveLogs
} from '@/app/lib/definitions';

import { convertDateToNumber, convertNumberToDate } from './utils';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// Fetches all agents
export async function fetchAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

// Fetches all agents with active status only
export async function fetchActiveAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents WHERE status LIKE '%Active%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

// Fetches all agents with terminated status only
export async function fetchTerminatedAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents WHERE status LIKE '%Terminated%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

// Fetches all agents with active status and junior/senior tier only
export async function fetchQualifyingAgents() {
  try {
    const data = await sql<Agents[]>`
      SELECT * FROM agents
      WHERE status LIKE '%Active%'
      AND
      (tier LIKE '%Junior%' OR tier LIKE '%Senior%')
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

// Fetches all reserve balances for terminated agents only
export async function fetchTerminatedReserveBalances() {
  try {
    const data = await sql<TerminatedReserveBalancesTable[]>`
    SELECT
        reserve_balances.id,
        agents.agent_id,
        agents.name,
        agents.tier,
        agents.termination_date,
        reserve_balances.balance,
        reserve_balances.payout,
        reserve_balances.first_payout_date,
        reserve_balances.second_payout_date
    FROM reserve_balances
    INNER JOIN agents ON reserve_balances.agent_id = agents.agent_id
    WHERE agents.status LIKE '%Terminated%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch reserve balance data.');
  }
}

// Fetches all reserve balances for active agents only
export async function fetchActiveReserveBalances() {
  try {
    const data = await sql<ReserveBalancesTable[]>`
    SELECT
        reserve_balances.id,
        agents.agent_id,
        agents.name,
        agents.tier,
        agents.termination_date,
        reserve_balances.balance,
        reserve_balances.payout,
        reserve_balances.first_payout_date,
        reserve_balances.second_payout_date
    FROM reserve_balances
    INNER JOIN agents ON reserve_balances.agent_id = agents.agent_id
    WHERE agents.status LIKE '%Active%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch reserve balance data.');
  }
}


export async function fetchSummedYTD(year: number) {
  try {
    const data = await sql`
      SELECT SUM(earned_amount) AS SUM
      FROM transactions
      WHERE ${year} = EXTRACT(YEAR FROM post_date)
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transaction data.');
  }
}

// Fetches an agent with a given id, if available
export async function fetchAgentById(id: string) {
  try {
    const data = await sql<Agents[]>`
      SELECT
        agents.id,
        agents.agent_id,
        agents.name,
        agents.tier,
        agents.hire_date,
        agents.status,
        agents.termination_date
      FROM agents
      WHERE agents.id = ${id};
    `;

    const agent = data.map((agent) => ({
      ...agent,
    }));

    return agent[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent.');
  }
}

// Fetches a bonus qualifier with a given id, if available
export async function fetchBonusQualifierById(id: string) {
  try {
    const data = await sql<BonusQualifers[]>`
      SELECT
        bonus_qualifiers.id,
        bonus_qualifiers.quarter,
        bonus_qualifiers.year,
        bonus_qualifiers.qualifier_pc
      FROM bonus_qualifiers
      WHERE bonus_qualifiers.id = ${id};
    `;

    const qualifier = data.map((qualifier) => ({
      ...qualifier,
    }));

    return qualifier[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch bonus qualifier.');
  }
}

export async function fetchReserveBalanceById(id: string) {
  try {
    const data = await sql<ReserveBalancesTable[]>`
    SELECT
        reserve_balances.id,
        agents.agent_id,
        agents.name,
        agents.tier,
        agents.termination_date,
        reserve_balances.balance,
        reserve_balances.payout,
        reserve_balances.first_payout_date,
        reserve_balances.second_payout_date
    FROM reserve_balances
    INNER JOIN agents ON reserve_balances.agent_id = agents.agent_id
    WHERE agents.id = ${id};
    `;

    const reserve = data.map((reserve) => ({
      ...reserve,
    }));

    return reserve[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch reserve balance.');
  }
}

// Fetches all payments
export async function fetchPayments() {
  try {
    const data = await sql<PaymentsTable[]>`
      SELECT
        payments.id,
        payments.agent_id,
        agents.name,
        pay_periods.label,
        payments.amount,
        payments.date,
        payments.method,
        payments.notes
      FROM payments
      LEFT JOIN agents ON payments.agent_id = agents.agent_id
      LEFT JOIN pay_periods ON payments.pay_period_id = pay_periods.id
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch payment data.');
  }
}

// Fetches a payment with a given id, if available
export async function fetchPaymentById(id: string) {
  try {
    const data = await sql<PaymentsTable[]>`
      SELECT
        payments.id,
        payments.agent_id,
        payments.pay_period_id,
        payments.amount,
        payments.date,
        payments.method,
        payments.notes
      FROM payments
      WHERE payments.id = ${id};
    `;

    const payment = data.map((payment) => ({
      ...payment,
    }));

    return payment[0];
  } catch (error) {
    console.error('Payment Error:', error);
    throw new Error('Failed to fetch payment.');
  }
}

// Fetches all pay periods
export async function fetchPayPeriods() {
  try {
    const data = await sql<PayPeriods[]>`SELECT * FROM "pay_periods"`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch pay period data.');
  }
}

// Fetches all transactions
export async function fetchTransactions() {
  try {
    const data = await sql<Transactions[]>`SELECT * FROM transactions`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions data.');
  }
}

export async function fetchTransactionsByAgentId(agent_id: string) {
  try {
    const data = await sql<Transactions[]>`SELECT * FROM transactions WHERE transactions.agent_id = ${agent_id}; `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions data.');
  }
}

// Fetches all transactions in a given year
export async function fetchYearlyTransactions(year: number) {
  const start_date = new Date()
  const end_date = new Date()

  start_date.setFullYear(year)
  end_date.setFullYear(year)

  start_date.setMonth(1)
  start_date.setDate(1)

  end_date.setMonth(11)
  end_date.setDate(31)

  const start_date_number = convertDateToNumber(start_date)
  const end_date_number = convertDateToNumber(end_date)

  try {
    const data = await sql<Transactions[]>`
    SELECT * FROM transactions
    WHERE post_date BETWEEN ${start_date_number} AND ${end_date_number}`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions data.');
  }
}

export async function fetchQuarterlyTransactions(bonus_qualifier: BonusQualifers) {
  const start_date = new Date()
  const end_date = new Date()

  start_date.setFullYear(bonus_qualifier.year)
  end_date.setFullYear(bonus_qualifier.year)

  switch (bonus_qualifier.quarter) {
    case 4:
      start_date.setMonth(9)
      start_date.setDate(1)

      end_date.setMonth(11)
      end_date.setDate(31)
      break
    case 3:
      start_date.setMonth(6)
      start_date.setDate(1)

      end_date.setMonth(8)
      end_date.setDate(31)
      break
    case 2:
      start_date.setMonth(3)
      start_date.setDate(1)

      end_date.setMonth(5)
      end_date.setDate(30)
      break
    default:
      start_date.setMonth(0)
      start_date.setDate(1)

      end_date.setMonth(2)
      end_date.setDate(31)
      break
  }

  const start_date_number = convertDateToNumber(start_date)
  const end_date_number = convertDateToNumber(end_date)

  try {
    const data = await sql<Transactions[]>`
    SELECT * FROM transactions
    WHERE post_date BETWEEN ${start_date_number} AND ${end_date_number}`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions data.');
  }
}

// Fetches all bonus qualifiers
export async function fetchBonusQualifiers() {
  try {
    const data = await sql<BonusQualifers[]>`SELECT * FROM bonus_qualifiers`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch bonus qualifier data.');
  }
}

// Fetches all reserve logs
export async function fetchReserveLogs() {
  try {
    const data = await sql<ReserveLogs[]>`SELECT * FROM reserve_logs`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch reserve log data.');
  }
}

// Fetches all reserve logs with a given pay period id
export async function fetchReserveLogsById(id: string) {
  try {
    const data = await sql<ReserveLogs[]>`
      SELECT
        reserve_logs.id,
        reserve_logs.balance,
        reserve_logs.balance_change,
        reserve_logs.pay_period_id,
        reserve_logs.agent_id
      FROM reserve_logs
      WHERE reserve_logs.pay_period_id = ${id};
    `;

    const qualifier = data.map((qualifier) => ({
      ...qualifier,
    }));

    return qualifier[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch reserve log.');
  }
}