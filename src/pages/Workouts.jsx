import { useState, useEffect } from 'react';
import { getWorkouts } from '../api/workouts';
import LogWorkoutModal from '../components/LogWorkoutModal';
import { Plus, Calendar, Clock, Activity, Dumbbell, Repeat } from 'lucide-react';

const Workouts = () => {
    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchWorkouts = async () => {
        try {
            const data = await getWorkouts();
            setWorkouts(data);
        } catch (error) {
            console.error("Failed to fetch workouts", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWorkouts();
    }, []);

    const handleWorkoutCreated = () => {
        fetchWorkouts();
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">My Workouts</h1>
                    <p className="mt-2 text-gray-600">Track your fitness journey and view your history.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
                >
                    <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                    Workout
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : workouts.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                    <Activity className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No workouts recorded</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by logging your first workout today.</p>
                    <div className="mt-6">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-700 focus:outline-none"
                        >
                            <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                            Log Workout
                        </button>
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    {workouts.map((workout) => (
                        <div key={workout._id} className="bg-white shadow rounded-lg overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                                <div className="flex items-center">
                                    <div className={`p-2 rounded-full mr-4 ${workout.type === 'cardio' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                                        {workout.type === 'cardio' ? <Activity className="h-5 w-5" /> : <Dumbbell className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <h3 className="text-lg leading-6 font-medium text-gray-900 capitalize">{workout.type} Workout</h3>
                                        <div className="flex items-center text-sm text-gray-500 mt-1">
                                            <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                            <p>{new Date(workout.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-primary">{Math.round(workout.caloriesBurned)} kcal</p>
                                    <p className="text-sm text-gray-500">Burned</p>
                                </div>
                            </div>
                            <div className="px-6 py-5">
                                <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">Exercises</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {workout.exercises.map((exercise, index) => (
                                        <div key={index} className="flex items-start p-3 bg-gray-50 rounded-md">
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-900">{exercise.name}</p>
                                                <div className="mt-1 text-sm text-gray-500 flex items-center space-x-3">
                                                    {workout.type === 'resistance' ? (
                                                        <>
                                                            <span className="flex items-center"><Repeat className="h-3 w-3 mr-1" /> {exercise.sets} x {exercise.reps}</span>
                                                            <span className="flex items-center"><Dumbbell className="h-3 w-3 mr-1" /> {exercise.weight}kg</span>
                                                        </>
                                                    ) : (
                                                        <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {exercise.duration} mins</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {workout.notes && (
                                    <div className="mt-4 text-sm text-gray-500 border-t border-gray-100 pt-4">
                                        <p className="italic">"{workout.notes}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <LogWorkoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onWorkoutCreated={handleWorkoutCreated}
            />
        </div>
    );
};
export default Workouts;
