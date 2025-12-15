import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

export const WeightChart = ({ data }) => {
    if (!data || data.length === 0) return <div className="text-center text-gray-400 py-10">No weight data available</div>;

    // Format data: { date: 'MM/DD', weight: 75 }
    const chartData = data.slice().reverse().map(entry => ({
        date: new Date(entry.recordedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        weight: entry.weight
    }));

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                        itemStyle={{ color: '#3b82f6' }}
                        formatter={(value) => [`${value} kg`, 'Weight']}
                    />
                    <Line type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export const ActivityChart = ({ workouts, meals }) => {
    // Process data to group by date (last 7 days?)
    // This is a simplified example. Real aggregation would be more complex.
    const last7Days = [...Array(7)].map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d.toISOString().split('T')[0];
    });

    const chartData = last7Days.map(date => {
        const dayWorkouts = workouts.filter(w => w.date.startsWith(date));
        // Simple mock calorie burned calculation if not present
        const burned = dayWorkouts.reduce((acc, w) => acc + (w.caloriesBurned || (w.duration * 5) || 100), 0);

        // Meals aggregation
        const dayMeals = meals.filter(m => (m.createdAt || m.date || '').startsWith(date));
        const consumed = dayMeals.reduce((acc, m) => acc + (m.totalCalories || 0), 0);

        return {
            name: new Date(date).toLocaleDateString(undefined, { weekday: 'short' }),
            burned: burned,
            consumed: consumed
        };
    });

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px' }} />
                    <Bar dataKey="burned" name="Calories Burned" fill="#f97316" radius={[4, 4, 0, 0]} barSize={20} />
                    <Bar dataKey="consumed" name="Calories Gained" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
