import postgres from 'postgres';
import {
  Agents,PaymentsTable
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

export async function fetchPayments() {
  try {
    const data = await sql<PaymentsTable[]>`SELECT * FROM payments`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch payment data.');
  }
} 