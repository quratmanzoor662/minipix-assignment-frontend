import { apiClient } from "./client"
import type { PivotRenewal, MonthlyRenewal } from "./types"

/* =========================
   WEEKLY (ALREADY WORKING)
   ========================= */
export const fetchPivotRenewals = async (params?: {
  month?: string
  payment_type?: string
}) => {
  const res = await apiClient.get<PivotRenewal[]>(
    "/api/pivot-renewals",
    { params }
  )
  return res.data
}

/* =========================
   MONTHLY (FIXED)
   ========================= */
export const fetchMonthlyRenewals = async (params?: {
  from_date?: string
  to_date?: string
  subscription_status?: string
}) => {
  const res = await apiClient.get<{
    count: number
    data: MonthlyRenewal[]
  }>(
    "/api/monthly-renewals",
    { params }
  )

  return res.data
}


/*
import { apiClient } from "./client"

export const fetchMonthlyRenewals = (params) => {
  return apiClient.get("/api/monthly-renewals", { params })
    .then(res => res.data)
} */