import { useQuery } from "@tanstack/react-query";
import {
  fetchPivotRenewals,
  fetchMonthlyRenewals,
} from "../../api/renewals.api";
import type { PivotRenewal, MonthlyRenewal } from "../../api/types";

/* ================================
   WEEKLY (DO NOT CHANGE)
   ================================ */
export const usePivotRenewals = (month?: string, paymentType?: string) => {
  return useQuery<PivotRenewal[]>({
    queryKey: ["pivot-renewals", month, paymentType],
    queryFn: () =>
      fetchPivotRenewals({
        month,
        payment_type: paymentType,
      }),
  });
};

/* ================================
   MONTHLY (APPLY BUTTON BASED)
   ================================ */
export const useMonthlyRenewals = (
  fromDate?: string,
  toDate?: string,
  subscriptionStatus?: string
) => {
  return useQuery<{ count: number; data: MonthlyRenewal[] }>({
    queryKey: ["monthly-renewals", fromDate, toDate, subscriptionStatus],
    queryFn: () =>
      fetchMonthlyRenewals({
        from_date: fromDate,
        to_date: toDate,
        ...(subscriptionStatus && {
          subscription_status: subscriptionStatus,
        }),
      }),
    enabled: false, // 🔑 Manual trigger via refetch()
  });
};