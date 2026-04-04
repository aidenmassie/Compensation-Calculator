import postgres from 'postgres';
import {
  Agents,
} from '@/app/lib/definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchActiveAgents() {
  try {
    const data = await sql<Agents[]>`SELECT * FROM agents WHERE status LIKE '%Active%'`;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch user data.');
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