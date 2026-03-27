export type Agents = {
  id: string;
  name: string;
  tier: 'Junior' | 'Senior' | 'Agent' | 'Executive';
  reserveBalance: number;
  ytdPC: number;
  qtdPC: number;
  hireDate: Date;
  status: 'Active' | 'Terminated';
  terminationDate: string | null;
};
