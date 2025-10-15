export const calculateRentAmount = (baseRent: number, rentType: 'student' | 'professional', contractMonths: 6 | 12): number => {
  // Student discount: fixed £480 regardless of contract length
  if (rentType === 'student') {
    return 480;
  }
  
  // Professional pricing
  if (contractMonths === 12) {
    return 525; // 12-month contract
  } else {
    return 550; // 6-month contract
  }
};

export const getRentDescription = (rentType: 'student' | 'professional', contractMonths: 6 | 12): string => {
  if (rentType === 'student') {
    return 'Student rate (£480)';
  }
  
  return contractMonths === 12 ? '12-month contract (£525)' : '6-month contract (£550)';
};