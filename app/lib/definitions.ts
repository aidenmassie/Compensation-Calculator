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
  tier: 'Junior' | 'Senior' | 'Agent' | 'Executive';
  reserveBalance: number;
  ytdPC: number;
  qtdPC: number;
  hireDate: Date;
  status: 'Active' | 'Terminated';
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
  agentName: string;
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
  id: string;
};