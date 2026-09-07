export type Users = {
  id: string;
  name: string;
  email: string;
  password: string;
  type: 'Agent' | 'Management';
};

export type Agents = {
  id: string;
  name: string;
  tier: string;
  reserve_balance: number;
  ytd_PC: number;
  qtd_PC: number;
  hire_date: Date;
  status: string;
  termination_date: Date | null;
  first_reserve_payment: number;
  first_reserve_payout_paid: boolean;
  first_reserve_payout_date: Date | null;
  second_reserve_payment: number;
  second_reserve_payout_paid: boolean;
  second_reserve_payout_date: Date | null;
};

export type Payments = {
  id: string;
  agent_id: string;
  name: string;
  pay_period_id: string | null;
  pay_period_label: string | null;
  amount: number;
  payment_date: Date;
  payment_method: 'Direct Deposit' | 'Check' | 'Wire Transfer' | 'Cash' | 'Other';
  notes: string | null;
};

export type PayPeriods = {
  id: string;
  start_date: Date;
  end_date: Date;
  pay_date: Date;
  label: string | null;
  creation_date: Date;
};

export type Transactions = {
  id: string;
  agent_id: string;
  client_id: string;
  transaction_type: string;
  trade_date: Date;
  post_date: Date;
  description: string;
  gdc: number;
  earned_amount: number;
  production_credit: number;
  pay_period_id: string;
  policy_credit: number;
  business: string;
  trade_rep: string;
};

export type Bonus_Qualifers = {
  id: string;
  quarter: number;
  year: number;
  qualifer_pc: number;
}