// import { 
//   format, 
//   addDays, 
//   addMonths, 
//   differenceInDays, 
//   isBefore, 
//   isAfter,
//   startOfDay,
//   eachMonthOfInterval,
//   getDate
// } from 'date-fns';

// export const calculateNextDueDate = (leaseStartDate: string): Date => {
//   const startDate = new Date(leaseStartDate);
//   const today = startOfDay(new Date());
  
//   // If today is before lease start, first due date is lease start date
//   if (isBefore(today, startDate)) {
//     return startDate;
//   }
  
//   // Calculate all due dates (monthly from lease start)
//   const dueDates = eachMonthOfInterval({
//     start: startDate,
//     end: addMonths(today, 2) // Look 2 months ahead
//   });
  
//   // Find the next due date that is today or in the future
//   const nextDueDate = dueDates.find(dueDate => 
//     isAfter(dueDate, today) || format(dueDate, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
//   );
  
//   return nextDueDate || addMonths(startDate, Math.ceil(differenceInDays(today, startDate) / 30));
// };

// export const getDueDayOfMonth = (leaseStartDate: string): number => {
//   const startDate = new Date(leaseStartDate);
//   return getDate(startDate); // Returns the day of month (1-31)
// };

// export const calculateDaysUntilDue = (leaseStartDate: string): number => {
//   const nextDueDate = calculateNextDueDate(leaseStartDate);
//   const today = startOfDay(new Date());
//   return differenceInDays(nextDueDate, today);
// };

// export const calculateDaysUntilLeaseEnd = (leaseEndDate: string): number => {
//   const endDate = startOfDay(new Date(leaseEndDate));
//   const today = startOfDay(new Date());
//   return differenceInDays(endDate, today);
// };

// export const isLeaseEndingSoon = (leaseEndDate: string, daysThreshold: number = 30): boolean => {
//   const daysUntilEnd = calculateDaysUntilLeaseEnd(leaseEndDate);
//   return daysUntilEnd <= daysThreshold && daysUntilEnd >= 0;
// };

// export const isRentDueSoon = (leaseStartDate: string, daysThreshold: number = 7): boolean => {
//   const daysUntilDue = calculateDaysUntilDue(leaseStartDate);
//   return daysUntilDue <= daysThreshold && daysUntilDue >= 0;
// };

// export const getRentDueDates = (leaseStartDate: string, leaseEndDate: string): Date[] => {
//   const start = new Date(leaseStartDate);
//   const end = new Date(leaseEndDate);
  
//   return eachMonthOfInterval({ start, end });
// };


import { 
  format, 
  addMonths, 
  startOfMonth, 
  differenceInDays, 
  isAfter, 
  isBefore, 
  parseISO 
} from 'date-fns';

/**
 * Calculate the next due date based on lease start date
 */
export const calculateNextDueDate = (leaseStartDate: string): Date => {
  const startDate = parseISO(leaseStartDate);
  const today = new Date();
  
  // Get the due day of month from the lease start date
  const dueDay = startDate.getDate();
  
  // Start from the current month
  let nextDueDate = new Date(today.getFullYear(), today.getMonth(), dueDay);
  
  // If the due date for this month has already passed, move to next month
  if (isBefore(nextDueDate, today)) {
    nextDueDate = addMonths(nextDueDate, 1);
  }
  
  return nextDueDate;
};

/**
 * Calculate days until next due date
 */
export const calculateDaysUntilDue = (leaseStartDate: string): number => {
  const nextDueDate = calculateNextDueDate(leaseStartDate);
  const today = new Date();
  return differenceInDays(nextDueDate, today);
};

/**
 * Calculate days until lease ends
 */
export const calculateDaysUntilLeaseEnd = (leaseEndDate: string): number => {
  const endDate = parseISO(leaseEndDate);
  const today = new Date();
  return differenceInDays(endDate, today);
};

/**
 * Check if rent is due soon (within specified days)
 */
export const isRentDueSoon = (leaseStartDate: string, daysThreshold: number = 7): boolean => {
  const daysUntilDue = calculateDaysUntilDue(leaseStartDate);
  return daysUntilDue <= daysThreshold && daysUntilDue >= 0;
};

/**
 * Check if lease is ending soon (within specified days)
 */
export const isLeaseEndingSoon = (leaseEndDate: string, daysThreshold: number = 30): boolean => {
  if (!leaseEndDate) return false;
  const daysUntilLeaseEnd = calculateDaysUntilLeaseEnd(leaseEndDate);
  return daysUntilLeaseEnd <= daysThreshold && daysUntilLeaseEnd >= 0;
};

/**
 * Get the due day of month (1st, 2nd, 3rd, etc.)
 */
export const getDueDayOfMonth = (leaseStartDate: string): number => {
  const startDate = parseISO(leaseStartDate);
  return startDate.getDate();
};

/**
 * Format the due day with proper ordinal (1st, 2nd, 3rd, 4th, etc.)
 */
export const formatDueDay = (day: number): string => {
  if (day >= 11 && day <= 13) {
    return `${day}th`;
  }
  switch (day % 10) {
    case 1: return `${day}st`;
    case 2: return `${day}nd`;
    case 3: return `${day}rd`;
    default: return `${day}th`;
  }
};