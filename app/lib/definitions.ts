// Users
export type Users = {
  id: string;
  name: string;
  email: string;
  password: string;
  type: 'Agent' | 'Management';
};

// Agents
export type Agents = {
  id: string;
  agent_id: string;
  name: string;
  tier: 'Staff' | 'Associate' | 'Junior' | 'Senior' | 'Partner';
  hire_date: Date;
  status: 'Active' | 'Terminated';
  termination_date: Date | null;
};

// Payments
export type Payments = {
  id: string;
  agent_id: string;
  pay_period_id: string | null;
  amount: number;
  date: Date;
  method: 'Direct Deposit' | 'Check' | 'Wire Transfer' | 'Cash' | 'Other';
  notes: string | null;
};

export type PaymentsTable = Payments & { name: string; label: string | null };

// Pay periods
export type PayPeriods = {
  id: string;
  start_date: Date;
  end_date: Date;
  pay_date: Date;
  label: string;
  creation_date: Date;
};


// Transactions
export type Transactions = {
  id: string;
  agent_id: string;
  client_id: string;
  transaction_type: string;
  trade_date: number;
  post_date: number;
  description: string;
  gdc: number;
  earned_amount: number;
  production_credit: number;
  pay_period_id: string;
  policy_credit: number;
  business: string;
  trade_rep: string;
};

// Reserve balances
export type ReserveBalances = {
  id: string;
  agent_id: string;
  balance: number;
  payout: number;
  first_payout_date: Date | null;
  second_payout_date: Date | null;
};

export type ReserveBalancesTable = ReserveBalances & { name: string; tier: string; termination_date: Date | null; };
export type TerminatedReserveBalancesTable = Omit<ReserveBalancesTable, 'termination_date'> & { termination_date: Date };

export type ReserveLogs = {
  id: string,
  balance: number,
  balance_change: number,
  pay_period_id: string,
  agent_id: string,
};

// Bonus pool
export type BonusQualifers = {
  id: string;
  quarter: number;
  year: number;
  qualifier_pc: number;
};

export type BonusPool = {
  name: string,
  tier: string,
  pc: number,
  contribution: number,
  percentage: number,
  payout: number,
};

// Reports
export type ReportFilters = {
  agent_id: string,
  type: string,
  pay_period: string,
  all_agents: boolean,
};