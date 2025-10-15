// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { format, isToday, isTomorrow } from 'date-fns';
// import StatsCard from '../components/StatsCard';
// import { usePropertiesContext } from '../contexts/PropertiesContext';
// import {
//   calculateNextDueDate,
//   calculateDaysUntilDue,
//   calculateDaysUntilLeaseEnd,
//   isLeaseEndingSoon,
//   isRentDueSoon,
//   getDueDayOfMonth,
//   formatDueDay  // Add this import
// } from '../utils/dateCalculations';

// const Dashboard: React.FC = () => {
//   const [isBackendConnected, setIsBackendConnected] = useState(false);
//   const { apartmentUnits, loading, error, refreshProperties } = usePropertiesContext();

//   // Check backend connection and data availability
//   useEffect(() => {
//     if (!loading) {
//       setIsBackendConnected(apartmentUnits.length > 0 && !error);
//     }
//   }, [loading, apartmentUnits, error]);

//   // Calculate upcoming reminders
//   const upcomingReminders = apartmentUnits
//     .filter(unit => unit.isActive)
//     .flatMap(unit => {
//       const reminders = [];
      
//       // Rent due reminders (within next 7 days)
//       if (isRentDueSoon(unit.leaseStartDate, 7)) {
//         const nextDueDate = calculateNextDueDate(unit.leaseStartDate);
//         const daysUntilDue = calculateDaysUntilDue(unit.leaseStartDate);
        
//         reminders.push({
//           id: `${unit.id}-rent`,
//           type: 'rent_due' as const,
//           date: nextDueDate.toISOString(),
//           property: `Laila House - ${unit.unitNumber}`,
//           unit: unit,
//           daysUntil: daysUntilDue,
//           amount: unit.rentAmount,
//           currency: 'GBP'
//         });
//       }

//       // Lease end reminders (within next 30 days)
//       if (unit.leaseEndDate && isLeaseEndingSoon(unit.leaseEndDate, 30)) {
//         const daysUntilLeaseEnd = calculateDaysUntilLeaseEnd(unit.leaseEndDate);
        
//         reminders.push({
//           id: `${unit.id}-lease`,
//           type: 'lease_end' as const,
//           date: unit.leaseEndDate,
//           property: `Laila House - ${unit.unitNumber}`,
//           unit: unit,
//           daysUntil: daysUntilLeaseEnd
//         });
//       }

//       return reminders;
//     })
//     .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

//   // Calculate stats from data
//   const totalProperties = [...new Set(apartmentUnits.map(unit => unit.propertyId))].length;
//   const activeUnits = apartmentUnits.filter(unit => unit.isActive).length;
//   const monthlyRevenue = apartmentUnits
//     .filter(unit => unit.isActive)
//     .reduce((sum, unit) => sum + unit.rentAmount, 0);
  
//   const rentDueSoonCount = apartmentUnits.filter(unit => 
//     unit.isActive && isRentDueSoon(unit.leaseStartDate, 7)
//   ).length;
  
//   const leaseEndingSoonCount = apartmentUnits.filter(unit => 
//     unit.isActive && unit.leaseEndDate && isLeaseEndingSoon(unit.leaseEndDate, 30)
//   ).length;

//   const onTrackCount = activeUnits - rentDueSoonCount - leaseEndingSoonCount;

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-4xl mb-4">⏳</div>
//           <h2 className="text-xl font-semibold text-gray-900">Loading Dashboard...</h2>
//           <p className="text-gray-600">Fetching data from API</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Laila House Management 🏠</h1>
//           <p className="text-gray-600 mt-1">Professional & Student accommodation - 50+ apartments</p>
//           <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
//             isBackendConnected 
//               ? 'bg-green-100 text-green-800' 
//               : 'bg-yellow-100 text-yellow-800'
//           }`}>
//             {isBackendConnected ? '✅ API Data Connected' : '⚠️ No Data Available'}
//           </div>
//           {error && (
//             <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
//               <p className="text-sm text-red-600">{error}</p>
//               <button 
//                 onClick={refreshProperties}
//                 className="mt-1 text-sm text-red-700 underline hover:text-red-800"
//               >
//                 Click here to retry
//               </button>
//             </div>
//           )}
//         </div>
//         <Link 
//           to="/properties"
//           className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 w-fit"
//         >
//           <span>+</span>
//           <span>Manage Properties</span>
//         </Link>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatsCard 
//           title="Total Properties" 
//           value={totalProperties} 
//           icon="🏠"
//           color="blue"
//         />
//         <StatsCard 
//           title="Active Units" 
//           value={activeUnits} 
//           subtitle="Occupied apartments"
//           icon="🏢"
//           color="green"
//         />
//         <StatsCard 
//           title="Monthly Revenue" 
//           value={`£${monthlyRevenue}`}
//           subtitle="Current rental income"
//           icon="💰"
//           color="orange"
//         />
//         <StatsCard 
//           title="Due Soon" 
//           value={rentDueSoonCount}
//           subtitle="Rent payments due in 7 days"
//           icon="⏰"
//           color="purple"
//         />
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Upcoming Reminders */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <h2 className="text-xl font-semibold text-gray-900">
//               Upcoming Reminders ({upcomingReminders.length})
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">Rent due & lease ending soon</p>
//           </div>
//           <div className="p-6">
//             {upcomingReminders.length === 0 ? (
//               <div className="text-center py-8">
//                 <div className="text-4xl mb-2">✅</div>
//                 <p className="text-gray-500">All caught up!</p>
//                 <p className="text-sm text-gray-400 mt-1">No upcoming reminders for the next 7 days</p>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 {upcomingReminders.map(reminder => {
//                   const reminderDate = new Date(reminder.date);
//                   const isTodayReminder = isToday(reminderDate);
//                   const isTomorrowReminder = isTomorrow(reminderDate);
                  
//                   return (
//                     <div key={reminder.id} className={`p-4 border rounded-lg ${
//                       reminder.type === 'rent_due' 
//                         ? 'border-blue-200 bg-blue-50' 
//                         : 'border-purple-200 bg-purple-50'
//                     }`}>
//                       <div className="flex justify-between items-start">
//                         <div className="flex-1">
//                           <div className="flex items-center gap-2 mb-2">
//                             <span className="text-lg">
//                               {reminder.type === 'rent_due' ? '💰' : '📄'}
//                             </span>
//                             <span className={`font-semibold ${
//                               reminder.type === 'rent_due' ? 'text-blue-700' : 'text-purple-700'
//                             }`}>
//                               {reminder.type === 'rent_due' ? 'Rent Due' : 'Lease Ending'}
//                             </span>
//                           </div>
//                           <h3 className="font-medium text-gray-900">{reminder.property}</h3>
//                           <p className="text-sm text-gray-600">{reminder.unit.tenantName}</p>
//                           {reminder.type === 'rent_due' && (
//                             <p className="text-sm text-gray-600">
//                               Amount: £{reminder.amount}
//                             </p>
//                           )}
//                         </div>
//                         <div className="text-right">
//                           <div className={`px-3 py-1 rounded-full text-sm font-medium ${
//                             isTodayReminder 
//                               ? 'bg-red-100 text-red-800'
//                               : isTomorrowReminder
//                               ? 'bg-orange-100 text-orange-800'
//                               : reminder.type === 'rent_due'
//                               ? 'bg-blue-100 text-blue-800'
//                               : 'bg-purple-100 text-purple-800'
//                           }`}>
//                             {isTodayReminder ? 'TODAY' : 
//                              isTomorrowReminder ? 'TOMORROW' : 
//                              `${reminder.daysUntil} days`}
//                           </div>
//                           <p className="text-xs text-gray-500 mt-1">
//                             {format(reminderDate, 'MMM do, yyyy')}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Active Units with Next Due Dates */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <h2 className="text-xl font-semibold text-gray-900">
//               All Active Units ({activeUnits})
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">With next payment dates</p>
//           </div>
//           <div className="p-6">
//             <div className="space-y-4">
//               {apartmentUnits.filter(unit => unit.isActive).map(unit => {
//                 const nextDueDate = calculateNextDueDate(unit.leaseStartDate);
//                 const daysUntilDue = calculateDaysUntilDue(unit.leaseStartDate);
//                 const dueDay = getDueDayOfMonth(unit.leaseStartDate);
//                 const formattedDueDay = formatDueDay(dueDay); // Use the formatted version
//                 const isLeaseEnding = unit.leaseEndDate && isLeaseEndingSoon(unit.leaseEndDate, 30);
                
//                 return (
//                   <div key={unit.id} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
//                     <div className="flex-1">
//                       <div className="flex items-center gap-2 mb-1">
//                         <p className="font-medium text-gray-900">{unit.unitNumber}</p>
//                         {unit.floor && (
//                           <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
//                             Floor {unit.floor}
//                           </span>
//                         )}
//                         {isLeaseEnding && (
//                           <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
//                             Lease Ending
//                           </span>
//                         )}
//                       </div>
//                       <p className="text-sm text-gray-500">{unit.tenantName}</p>
//                       <p className="text-sm text-gray-500">
//                         £{unit.rentAmount}/month • Due day: {formattedDueDay} {/* Use formattedDueDay here */}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <div className={`text-sm font-medium ${
//                         daysUntilDue <= 7 ? 'text-red-600' : 'text-gray-600'
//                       }`}>
//                         {format(nextDueDate, 'MMM do')}
//                       </div>
//                       <p className="text-xs text-gray-500">
//                         {daysUntilDue === 0 ? 'Due today' : 
//                          daysUntilDue === 1 ? '1 day' : 
//                          `${daysUntilDue} days`}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//               {activeUnits === 0 && (
//                 <div className="text-center py-8">
//                   <div className="text-4xl mb-2">🏢</div>
//                   <p className="text-gray-500">No active units</p>
//                   <p className="text-sm text-gray-400 mt-1">Add tenants to get started</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Summary Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
//           <div className="flex items-center gap-3">
//             <div className="text-2xl">💰</div>
//             <div>
//               <p className="font-medium text-gray-900">Rent Due Soon</p>
//               <p className="text-2xl font-bold text-blue-600">{rentDueSoonCount} units</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
//           <div className="flex items-center gap-3">
//             <div className="text-2xl">📄</div>
//             <div>
//               <p className="font-medium text-gray-900">Leases Ending</p>
//               <p className="text-2xl font-bold text-purple-600">{leaseEndingSoonCount} units</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-green-50 rounded-lg p-4 border border-green-200">
//           <div className="flex items-center gap-3">
//             <div className="text-2xl">✅</div>
//             <div>
//               <p className="font-medium text-gray-900">On Track</p>
//               <p className="text-2xl font-bold text-green-600">
//                 {onTrackCount > 0 ? onTrackCount : 0} units
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Data Source Info */}
//       <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
//         <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
//           📊 Data Source
//         </h3>
//         <p className="text-gray-700">
//           {isBackendConnected 
//             ? `Currently using data from API with ${apartmentUnits.length} apartment units loaded.`
//             : 'Currently using demo data. Make sure JSON server is running on port 3002.'
//           }
//         </p>
//         {apartmentUnits.length === 0 && isBackendConnected && (
//           <span className="block mt-2 text-sm text-orange-600">
//             No apartment units found. Go to the Properties page to add units.
//           </span>
//         )}
//         {error && (
//           <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//             <p className="text-sm text-yellow-800 font-medium">Troubleshooting tips:</p>
//             <ul className="text-sm text-yellow-700 mt-1 list-disc list-inside">
//               <li>Make sure JSON server is running: <code>npx json-server --watch db.json --port 3002</code></li>
//               <li>Check if <a href="http://localhost:3002/properties" target="_blank" rel="noopener noreferrer" className="underline">http://localhost:3002/properties</a> works in your browser</li>
//               <li>Verify your db.json file exists in the project root</li>
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

// src/pages/Dashboard.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format, isToday, isTomorrow } from 'date-fns';
import StatsCard from '../components/StatsCard';
import { usePropertiesContext } from '../contexts/PropertiesContext';
import {
  calculateNextDueDate,
  calculateDaysUntilDue,
  calculateDaysUntilLeaseEnd,
  isLeaseEndingSoon,
  isRentDueSoon,
  getDueDayOfMonth,
  formatDueDay
} from '../utils/dateCalculations';

const Dashboard: React.FC = () => {
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [apiHealthNote, setApiHealthNote] = useState<string>('');
  const { apartmentUnits, loading, error, refreshProperties } = usePropertiesContext();

  // Actively check API health instead of inferring from data length
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('http://localhost:3003/api/health'); // proxied by Vite
        if (!res.ok) throw new Error('Health endpoint not OK');
        const j = await res.json();
        setIsBackendConnected(true);
        setApiHealthNote(`API OK (port ${j.port})`);
      } catch {
        setIsBackendConnected(false);
        setApiHealthNote('API not reachable');
      }
    })();
  }, []);

  // Calculate upcoming reminders
  const upcomingReminders = apartmentUnits
    .filter(unit => unit.isActive)
    .flatMap(unit => {
      const reminders: Array<{
        id: string;
        type: 'rent_due' | 'lease_end';
        date: string;
        property: string;
        unit: any;
        daysUntil: number;
        amount?: number;
        currency?: string;
      }> = [];

      // Rent due reminders (within next 7 days)
      if (isRentDueSoon(unit.leaseStartDate, 7)) {
        const nextDueDate = calculateNextDueDate(unit.leaseStartDate);
        const daysUntilDue = calculateDaysUntilDue(unit.leaseStartDate);

        reminders.push({
          id: `${unit.id}-rent`,
          type: 'rent_due',
          date: nextDueDate.toISOString(),
          property: `Laila House - ${unit.unitNumber}`,
          unit,
          daysUntil: daysUntilDue,
          amount: unit.rentAmount,
          currency: 'GBP'
        });
      }

      // Lease end reminders (within next 30 days)
      if (unit.leaseEndDate && isLeaseEndingSoon(unit.leaseEndDate, 30)) {
        const daysUntil = calculateDaysUntilLeaseEnd(unit.leaseEndDate);

        reminders.push({
          id: `${unit.id}-lease`,
          type: 'lease_end',
          date: unit.leaseEndDate,
          property: `Laila House - ${unit.unitNumber}`,
          unit,
          daysUntil
        });
      }

      return reminders;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Calculate stats from data
  const totalProperties = [...new Set(apartmentUnits.map(unit => unit.propertyId))].length;
  const activeUnits = apartmentUnits.filter(unit => unit.isActive).length;
  const monthlyRevenue = apartmentUnits
    .filter(unit => unit.isActive)
    .reduce((sum, unit) => sum + unit.rentAmount, 0);

  const rentDueSoonCount = apartmentUnits.filter(
    unit => unit.isActive && isRentDueSoon(unit.leaseStartDate, 7)
  ).length;

  const leaseEndingSoonCount = apartmentUnits.filter(
    unit => unit.isActive && unit.leaseEndDate && isLeaseEndingSoon(unit.leaseEndDate, 30)
  ).length;

  const onTrackCount = activeUnits - rentDueSoonCount - leaseEndingSoonCount;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <h2 className="text-xl font-semibold text-gray-900">Loading Dashboard...</h2>
          <p className="text-gray-600">Fetching data from API</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Laila House Management 🏠</h1>
          <p className="text-gray-600 mt-1">Professional & Student accommodation - 50+ apartments</p>
          <div
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
              isBackendConnected ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}
            title={apiHealthNote}
          >
            {isBackendConnected ? '✅ API Data Connected' : '⚠️ No Data Available'}
          </div>
          {!isBackendConnected && error && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
              <button
                onClick={refreshProperties}
                className="mt-1 text-sm text-red-700 underline hover:text-red-800"
              >
                Click here to retry
              </button>
            </div>
          )}
        </div>
        <Link
          to="/properties"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 w-fit"
        >
          <span>+</span>
          <span>Manage Properties</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Properties" value={totalProperties} icon="🏠" color="blue" />
        <StatsCard
          title="Active Units"
          value={activeUnits}
          subtitle="Occupied apartments"
          icon="🏢"
          color="green"
        />
        <StatsCard
          title="Monthly Revenue"
          value={`£${monthlyRevenue}`}
          subtitle="Current rental income"
          icon="💰"
          color="orange"
        />
        <StatsCard
          title="Due Soon"
          value={rentDueSoonCount}
          subtitle="Rent payments due in 7 days"
          icon="⏰"
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Reminders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Upcoming Reminders ({upcomingReminders.length})
            </h2>
            <p className="text-sm text-gray-600 mt-1">Rent due & lease ending soon</p>
          </div>
          <div className="p-6">
            {upcomingReminders.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">✅</div>
                <p className="text-gray-500">All caught up!</p>
                <p className="text-sm text-gray-400 mt-1">No upcoming reminders for the next 7 days</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingReminders.map(reminder => {
                  const reminderDate = new Date(reminder.date);
                  const isTodayReminder = isToday(reminderDate);
                  const isTomorrowReminder = isTomorrow(reminderDate);

                  return (
                    <div
                      key={reminder.id}
                      className={`p-4 border rounded-lg ${
                        reminder.type === 'rent_due'
                          ? 'border-blue-200 bg-blue-50'
                          : 'border-purple-200 bg-purple-50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-lg">
                              {reminder.type === 'rent_due' ? '💰' : '📄'}
                            </span>
                            <span
                              className={`font-semibold ${
                                reminder.type === 'rent_due' ? 'text-blue-700' : 'text-purple-700'
                              }`}
                            >
                              {reminder.type === 'rent_due' ? 'Rent Due' : 'Lease Ending'}
                            </span>
                          </div>
                          <h3 className="font-medium text-gray-900">{reminder.property}</h3>
                          <p className="text-sm text-gray-600">{reminder.unit.tenantName}</p>
                          {reminder.type === 'rent_due' && (
                            <p className="text-sm text-gray-600">Amount: £{reminder.amount}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <div
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              isTodayReminder
                                ? 'bg-red-100 text-red-800'
                                : isTomorrowReminder
                                ? 'bg-orange-100 text-orange-800'
                                : reminder.type === 'rent_due'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-purple-100 text-purple-800'
                            }`}
                          >
                            {isTodayReminder
                              ? 'TODAY'
                              : isTomorrowReminder
                              ? 'TOMORROW'
                              : `${reminder.daysUntil} days`}
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {format(reminderDate, 'MMM do, yyyy')}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Active Units with Next Due Dates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">All Active Units ({activeUnits})</h2>
            <p className="text-sm text-gray-600 mt-1">With next payment dates</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {apartmentUnits
                .filter(unit => unit.isActive)
                .map(unit => {
                  const nextDueDate = calculateNextDueDate(unit.leaseStartDate);
                  const daysUntilDue = calculateDaysUntilDue(unit.leaseStartDate);
                  const dueDay = getDueDayOfMonth(unit.leaseStartDate);
                  const formattedDueDay = formatDueDay(dueDay);
                  const isLeaseEnding =
                    unit.leaseEndDate && isLeaseEndingSoon(unit.leaseEndDate, 30);

                  return (
                    <div
                      key={unit.id}
                      className="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-gray-900">{unit.unitNumber}</p>
                          {unit.floor && (
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              Floor {unit.floor}
                            </span>
                          )}
                          {isLeaseEnding && (
                            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                              Lease Ending
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">{unit.tenantName}</p>
                        <p className="text-sm text-gray-500">
                          £{unit.rentAmount}/month • Due day: {formattedDueDay}
                        </p>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-sm font-medium ${
                            daysUntilDue <= 7 ? 'text-red-600' : 'text-gray-600'
                          }`}
                        >
                          {format(nextDueDate, 'MMM do')}
                        </div>
                        <p className="text-xs text-gray-500">
                          {daysUntilDue === 0
                            ? 'Due today'
                            : daysUntilDue === 1
                            ? '1 day'
                            : `${daysUntilDue} days`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              {activeUnits === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">🏢</div>
                  <p className="text-gray-500">No active units</p>
                  <p className="text-sm text-gray-400 mt-1">Add tenants to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center gap-3">
            <div className="text-2xl">💰</div>
            <div>
              <p className="font-medium text-gray-900">Rent Due Soon</p>
              <p className="text-2xl font-bold text-blue-600">{rentDueSoonCount} units</p>
            </div>
          </div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <div className="flex items-center gap-3">
            <div className="text-2xl">📄</div>
            <div>
              <p className="font-medium text-gray-900">Leases Ending</p>
              <p className="text-2xl font-bold text-purple-600">{leaseEndingSoonCount} units</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center gap-3">
            <div className="text-2xl">✅</div>
            <div>
              <p className="font-medium text-gray-900">On Track</p>
              <p className="text-2xl font-bold text-green-600">
                {onTrackCount > 0 ? onTrackCount : 0} units
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Source Info */}
      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">📊 Data Source</h3>
        <p className="text-gray-700">
          {isBackendConnected
            ? `Using backend API (${apiHealthNote}). ${apartmentUnits.length} apartment units loaded.`
            : 'Backend API not reachable. Showing demo data.'}
        </p>

        {!isBackendConnected && (
          <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 font-medium">Troubleshooting tips:</p>
            <ul className="text-sm text-yellow-700 mt-1 list-disc list-inside">
              <li>
                Start the backend: <code>cd backend && npm run dev</code> (expected port 3003)
              </li>
              <li>
                Check <a className="underline" href="http://localhost:3003/health" target="_blank" rel="noreferrer">
                  http://localhost:3003/health
                </a> returns JSON
              </li>
              <li>
                Ensure Vite proxy forwards <code>/api</code> → <code>http://localhost:3003</code> in{' '}
                <code>vite.config.ts</code>
              </li>
              <li>Backend responses should be wrapped like <code>{'{ data: ... }'}</code></li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
