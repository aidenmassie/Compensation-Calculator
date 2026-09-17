import postgres from 'postgres';
import {
  Agents,BonusQualifers,Payments,PayPeriods,ReserveBalancesTable,Transactions
} from '@/app/lib/definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
} 

export async function fetchActiveAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents WHERE status LIKE '%Active%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

export async function fetchTerminatedAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents WHERE status LIKE '%Terminated%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

export async function fetchSortedActiveAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents WHERE status LIKE '%Active%' ORDER BY agents."ytdPC" ASC`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent data.');
  }
}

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

export async function fetchReserveBalances() {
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
    WHERE agents.status LIKE '%Terminated%'`;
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

export async function fetchAgentById(id: string) {
  try {
    const data = await sql<Agents[]>`
      SELECT
        agents.id,
        agents.name,
        agents.tier,
        agents."reserveBalance",
        agents."ytdPC",
        agents."qtdPC",
        agents."hireDate",
        agents.status,
        agents."terminationDate"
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

    const agent = data.map((agent) => ({
      ...agent,
    }));

    return agent[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch agent.');
  }
}

export async function fetchPaymentById(id: string) {
  try {
    const data = await sql<Payments[]>`
      SELECT
        payments.id,
        payments."agentId",
        payments."payPeriodId",
        payments.amount,
        payments."paymentDate",
        payments."paymentMethod",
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

export async function fetchPayments() {
  try {
    const data = await sql<Payments[]>`
      SELECT
        payments.id,
        payments."agentId",
        agents.name,
        "payPeriods".label,
        payments.amount,
        payments."paymentDate",
        payments."paymentMethod",
        payments.notes
      FROM payments
      LEFT JOIN agents ON agents.id = payments."agentId"
      LEFT JOIN "payPeriods" ON "payPeriods".id = payments."payPeriodId"
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch payment data.');
  }
}

export async function fetchPayPeriods() {
  try {
    const data = await sql<PayPeriods[]>`SELECT * FROM "pay_periods"`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch pay period data.');
  }
} 

export async function fetchTransactions() {
  try {
    const data = await sql<Transactions[]>`SELECT * FROM transactions`;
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

  try {
    const data = await sql<Transactions[]>`
    SELECT * FROM transactions
    WHERE post_date BETWEEN ${start_date} AND ${end_date}`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions data.');
  }
}

export async function fetchBonusQualifers() {
  try {
    const data = await sql<BonusQualifers[]>`SELECT * FROM bonus_qualifiers`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch bonus qualifier data.');
  }
}