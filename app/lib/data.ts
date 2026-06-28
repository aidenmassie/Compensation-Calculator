import postgres from 'postgres';
import {
  Agents,Payments,PaymentsTable,PayPeriods,Transactions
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
    const data = await sql<PaymentsTable[]>`
      SELECT
        payments.id,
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
    const data = await sql<PayPeriods[]>`
      SELECT
        payments.id,
        payments."paymentDate",
        payments."paymentMethod",
        payments.notes,
        agents.name,
        "payPeriods".label
      FROM payments
      JOIN agents ON agents.id = payments."agentId"
      JOIN "payPeriods" ON payPeriods.id = payments."payPeriodId"
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch pay period data.');
  }
} 

export async function fetchSortedTransactions() {
  try {
    const data = await sql<Transactions[]>`SELECT * FROM transactions`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions data.');
  }
} 