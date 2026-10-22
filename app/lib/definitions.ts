export type Users = {
  id: string;
  name: string;
  email: string;
  password: string;
  type: 'Agent' | 'Management';
};

export type Agents = {
  id: string;
  agent_id: string;
  name: string;
  tier: string;
  hire_date: Date;
  status: string;
  termination_date: Date | null;
};

export type Payments = {
  id: string;
  agent_id: string;
  pay_period_id: string | null;
  amount: number;
  date: Date;
  method: 'Direct Deposit' | 'Check' | 'Wire Transfer' | 'Cash' | 'Other';
  notes: string | null;
};

export type PaymentsTable = {
  id: string;
  agent_id: string;
  name: string;
  pay_period_id: string | null;
  label: string | null;
  amount: number;
  date: Date;
  method: 'Direct Deposit' | 'Check' | 'Wire Transfer' | 'Cash' | 'Other';
  notes: string | null;
};

export type PayPeriods = {
  id: string;
  start_date: Date;
  end_date: Date;
  pay_date: Date;
  label: string;
  creation_date: Date;
};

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

export type ReserveBalances = {
  id: string;
  agent_id: string;
  balance: number;
  payout: number;
  first_payout_date: Date | null;
  second_payout_date: Date | null;
}

export type ReserveBalancesTable = {
  id: string;
  agent_id: string;
  name: string;
  tier: string;
  termination_date: Date | null;
  balance: number;
  payout: number;
  first_payout_date: Date | null;
  second_payout_date: Date | null;
}

export type BonusQualifers = {
  id: string;
  quarter: number;
  year: number;
  qualifier_pc: number;
};

export type ReportFilters = {
  agent_id: string,
  type: string,
  pay_period: string,
  all_agents: boolean,
}

export type BonusPool = {
  name: string,
  tier: string,
  pc: number,
  contribution: number,
  percentage: number,
  payout: number,
}

export type ReserveLogs = {
  id: string,
  balance: number,
  balance_change: number,
  pay_period_id: string,
  agent_id: string,
}