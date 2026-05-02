// ─────────────────────────────────────────────────────────────
// Data hooks — the single handoff seam.
// Currently they return seeded mock data synchronously.
// When the real backend is ready, replace each hook with:
//
//   import { useQuery } from '@tanstack/react-query';
//   import { api } from '../lib/api';
//   export function useUsers() {
//     return useQuery({ queryKey: ['users'], queryFn: () => api.get('/users') });
//   }
//
// The { data, loading, error } contract stays the same.
// Nothing else in the app needs to change.
// ─────────────────────────────────────────────────────────────

import { users, topTalents } from '../data/users.js';
import { mcqs, testCategories, psychometricDimensions } from '../data/mcqs.js';
import { assessments } from '../data/assessments.js';
import { opportunities, jobCategories } from '../data/opportunities.js';
import { transactions } from '../data/transactions.js';
import { activityLogs, adminUsers } from '../data/activity.js';
import { bugReports } from '../data/bugs.js';
import { countries } from '../data/countries.js';
import * as analytics from '../data/analytics.js';

const wrap = (data) => ({ data, loading: false, error: null });

export const useUsers = () => wrap(users);
export const useTopTalents = () => wrap(topTalents);
export const useMcqs = () => wrap(mcqs);
export const useTestCategories = () => wrap(testCategories);
export const usePsychometricDimensions = () => wrap(psychometricDimensions);
export const useAssessments = () => wrap(assessments);
export const useOpportunities = () => wrap(opportunities);
export const useJobCategories = () => wrap(jobCategories);
export const useTransactions = () => wrap(transactions);
export const useActivityLogs = () => wrap(activityLogs);
export const useAdminUsers = () => wrap(adminUsers);
export const useBugReports = () => wrap(bugReports);
export const useCountries = () => wrap(countries);

export const useKpis = () => wrap(analytics.kpiDeltas);
export const usePendingQueue = () => wrap(analytics.pendingQueue);
export const useUserGrowth = () => wrap(analytics.userGrowthDaily);
export const useTestCompletions = () => wrap(analytics.testCompletionsDaily);
export const useRevenueMonthly = () => wrap(analytics.revenueMonthly);
export const useUsersByCountry = () => wrap(analytics.usersByCountry);
export const useJobsByCategory = () => wrap(analytics.jobsByCategory);
export const useTransactionsByOperator = () => wrap(analytics.transactionsByOperator);
