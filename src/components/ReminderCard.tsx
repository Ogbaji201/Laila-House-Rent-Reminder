import React from 'react';
import { format, isToday, isTomorrow, differenceInDays } from 'date-fns';

interface ReminderCardProps {
  type: 'rent_due' | 'lease_end';
  date: string;
  property: string;
  amount?: number;
  currency?: string;
}

const ReminderCard: React.FC<ReminderCardProps> = ({ 
  type, 
  date, 
  property, 
  amount, 
  currency = 'USD' 
}) => {
  const reminderDate = new Date(date);
  const daysUntil = differenceInDays(reminderDate, new Date());

  const getDateText = () => {
    if (isToday(reminderDate)) return 'Today';
    if (isTomorrow(reminderDate)) return 'Tomorrow';
    if (daysUntil <= 7) return `${daysUntil} days`;
    return format(reminderDate, 'MMM do');
  };

  const getTypeConfig = () => {
    if (type === 'rent_due') {
      return {
        label: 'Rent Due',
        icon: '💰',
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200'
      };
    } else {
      return {
        label: 'Lease Ending',
        icon: '📄',
        bgColor: 'bg-purple-50',
        textColor: 'text-purple-700',
        borderColor: 'border-purple-200'
      };
    }
  };

  const config = getTypeConfig();

  return (
    <div className={`p-4 rounded-lg border-2 ${config.borderColor} ${config.bgColor} hover:shadow-sm transition-shadow`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{config.icon}</span>
            <span className={`text-sm font-semibold ${config.textColor}`}>
              {config.label}
            </span>
          </div>
          <h3 className="font-medium text-gray-900 mb-1">{property}</h3>
          {amount && type === 'rent_due' && (
            <p className="text-sm text-gray-600 mb-2">
              Amount: <span className="font-semibold">{currency} {amount}</span>
            </p>
          )}
        </div>
        <div className="text-right">
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${config.textColor} ${config.bgColor}`}>
            {getDateText()}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {format(reminderDate, 'MMM do, yyyy')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReminderCard;