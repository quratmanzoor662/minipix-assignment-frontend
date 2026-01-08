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
  // API response structure
  week: number;  // Week number (1-5 for month, or 1-53 for year)
  total: number; // Total mandates
  status_summary: StatusSummary;

  // Optional fields (for backward compatibility)
  creation_date?: string;
  upfront_amount?: number;
  Payment_Type?: "Mandate" | "Subscription";
  total_mandates?: number;
  successful?: number;
  conversion_rate?: number;
  Mandate_Month?: string;
  Mandate_Week_Of_Month?: number;
  Mandate_Week_Of_Year?: number;
}

export interface MonthlyRenewal {
  merchant_customer_id: string;
  subscription_status: string;
  updated_date: string;
  creation_date?: string;
}
