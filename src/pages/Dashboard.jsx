import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Flame, Activity, Utensils } from 'lucide-react';
import { getWorkoutSuggestion, getMealSuggestion } from '../api/ai';
import { getWorkouts } from '../api/workouts';
import { getMeals } from '../api/meals';
import LogWorkoutModal from '../components/LogWorkoutModal';
import LogMealModal from '../components/LogMealModal';
import { ActivityChart } from '../components/StatsCharts';

const Dashboard = () => {
    const { user } = useAuth();
    const [suggestion, setSuggestion] = useState(null);
    const [mealPlan, setMealPlan] = useState(null);
    const [recentWorkouts, setRecentWorkouts] = useState([]);
    const [allWorkouts, setAllWorkouts] = useState([]);
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);
    const [isMealModalOpen, setIsMealModalOpen] = useState(false);

    const fetchData = useCallback(async () => {
        try {
            // Load AI suggestions from local storage
            const savedWorkoutSuggestion = localStorage.getItem('AI_WORKOUT_SUGGESTION');
            const savedMealPlan = localStorage.getItem('AI_MEAL_PLAN');

            if (savedWorkoutSuggestion) setSuggestion({ suggestion: savedWorkoutSuggestion });
            if (savedMealPlan) setMealPlan({ suggestion: savedMealPlan });

            const [workoutRes, mealsListRes] = await Promise.allSettled([
                getWorkouts(),
                getMeals()
            ]);

            if (workoutRes.status === 'fulfilled') {
                setAllWorkouts(workoutRes.value);
                setRecentWorkouts(workoutRes.value.slice(0, 3));
            }
            if (mealsListRes.status === 'fulfilled') setMeals(mealsListRes.value);
        } catch (err) {
            console.error("Error fetching dashboard data", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleWorkoutCreated = () => {
        fetchData(); // Refresh list
    };

    const handleMealCreated = () => {
        fetchData(); // Refresh list/suggestions
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Dashboard
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Welcome back, {user?.name}. Here's what's happening today.
                    </p>
                </div>
                <div className="mt-4 flex md:mt-0 md:ml-4 space-x-3">
                    <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                        onClick={() => setIsMealModalOpen(true)}
                    >
                        <Utensils className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                        Log Meal
                    </button>
                    <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                        onClick={() => setIsWorkoutModalOpen(true)}
                    >
                        <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                        Log Workout
                    </button>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {/* AI Stats Card */}
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <Flame className="h-6 w-6 text-orange-500" aria-hidden="true" />
                            </div>
                            <div className="ml-4 flex-1">
                                <h3 className="text-sm font-semibold text-gray-700 mb-2">AI Workout Coach</h3>
                                <div className="max-h-32 overflow-y-auto custom-scrollbar">
                                    {loading ? (
                                        <p className="text-sm text-gray-400 italic">Thinking...</p>
                                    ) : suggestion?.suggestion ? (
                                        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                                            {suggestion.suggestion}
                                        </p>
                                    ) : (
                                        <p className="text-sm text-gray-400 italic">
                                            Ask the AI Coach for personalized workout tips.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
                        <a href="/ai-assistant" className="text-sm font-medium text-primary hover:text-blue-700 flex items-center">
                            Get personalized advice →
                        </a>
                    </div>
                </div>

                {/* Meal Suggestion Card */}
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <Utensils className="h-6 w-6 text-green-500" aria-hidden="true" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">Suggested Meal</dt>
                                    <dd>
                                        <div className="text-lg font-medium text-gray-900">
                                            {loading ? 'Loading...' : (mealPlan?.suggestion || "Eat healthy!")}
                                        </div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Card */}
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <Activity className="h-6 w-6 text-blue-500" aria-hidden="true" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">Recent Activity</dt>
                                    <dd>
                                        <div className="text-sm text-gray-900 mt-2">
                                            {recentWorkouts.length > 0 ? (
                                                <ul className="divide-y divide-gray-200">
                                                    {recentWorkouts.map((w) => (
                                                        <li key={w._id} className="py-2">
                                                            <span className="font-medium">{w.type.toUpperCase()}</span> - {w.exercises.length} Exercises ({new Date(w.date).toLocaleDateString()})
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : "No recent workouts found."}
                                        </div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                    <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center"><Activity className="mr-2 h-5 w-5 text-gray-500" /> Weekly Activity</h3>
                    <div className="h-72">
                        <ActivityChart workouts={allWorkouts} meals={meals} />
                    </div>
                </div>
            </div>

            <LogWorkoutModal
                isOpen={isWorkoutModalOpen}
                onClose={() => setIsWorkoutModalOpen(false)}
                onWorkoutCreated={handleWorkoutCreated}
            />

            <LogMealModal
                isOpen={isMealModalOpen}
                onClose={() => setIsMealModalOpen(false)}
                onMealCreated={handleMealCreated}
            />

        </div >
    );
};

export default Dashboard;
