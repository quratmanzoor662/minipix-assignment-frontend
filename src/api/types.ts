export interface StatusSummaryItem {
  count: number;
  customer_ids: string[];
}

export interface StatusSummary {
  ACTIVE?: StatusSummaryItem;
  SUSPENDED?: StatusSummaryItem;
  REJECT?: StatusSummaryItem;
  CANCELLED?: StatusSummaryItem;
  EXPIRED?: StatusSummaryItem;
  [key: string]: StatusSummaryItem | undefined;
}

export interface PivotRenewal {
  creation_date: string; // ISO string from Mongo
  upfront_amount: number;
  Payment_Type: "Mandate" | "Subscription";

  total_mandates: number;
  successful: number;
  conversion_rate: number;

  Mandate_Month: string;          // e.g. "2025-06"
  Mandate_Week_Of_Month: number;  // 1–5
  Mandate_Week_Of_Year: number;   // 1–53

  status_summary: StatusSummary;
}

export interface MonthlyRenewal {
  merchant_customer_id: string;
  subscription_status: string;
  updated_date: string;
  creation_date?: string;
}
