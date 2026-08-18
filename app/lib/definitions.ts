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
  reserveBalance: number;
  ytdPC: number;
  qtdPC: number;
  hireDate: Date;
  status: string;
  terminationDate: Date | null;
  firstReservePayment: number;
  firstReservePayoutPaid: boolean;
  firstReservePayoutDate: Date | null;
  secondReservePayment: number;
  secondReservePayoutPaid: boolean;
  secondReservePayoutDate: Date | null;
};

export type Payments = {
  id: string;
  agentId: string;
  payPeriodId: string | null;
  amount: number;
  paymentDate: Date;
  paymentMethod: 'Direct Deposit' | 'Check' | 'Wire Transfer' | 'Cash' | 'Other';
  notes: string | null;
};

export type PaymentsTable = {
  id: string;
  agentId: string;
  name: string;
  payPeriodId: string | null;
  payPeriodLabel: string | null;
  amount: number;
  paymentDate: Date;
  paymentMethod: 'Direct Deposit' | 'Check' | 'Wire Transfer' | 'Cash' | 'Other';
  notes: string | null;
};

export type PayPeriods = {
  id: string;
  startDate: Date;
  endDate: Date;
  payDate: Date;
  label: string | null;
  creationDate: Date;
};

export type Transactions = {
  transaction_id: string;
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