import { useState } from 'react';
import Modal from './Modal';
import { createWorkout } from '../api/workouts';
import { Plus, Trash, Dumbbell, Clock, Repeat, BarChart, Calendar } from 'lucide-react';

const LogWorkoutModal = ({ isOpen, onClose, onWorkoutCreated }) => {
    const [type, setType] = useState('resistance');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default to today
    const [exercises, setExercises] = useState([{ name: '', sets: 0, reps: 0, weight: 0, duration: 0 }]);
    const [loading, setLoading] = useState(false);

    const handleAddExercise = () => {
        setExercises([...exercises, { name: '', sets: 0, reps: 0, weight: 0, duration: 0 }]);
    };

    const handleExerciseChange = (index, field, value) => {
        setExercises(prev => prev.map((ex, i) => i === index ? { ...ex, [field]: value } : ex));
    };

    const handleRemoveExercise = (index) => {
        setExercises(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Filter out exercises with empty names
            const validExercises = exercises.filter(ex => ex.name && ex.name.trim() !== '');

            if (validExercises.length === 0) {
                alert('Please add at least one exercise with a name.');
                setLoading(false);
                return;
            }

            // Build workout payload - only include duration for cardio
            const workoutPayload = {
                type,
                date,
                exercises: validExercises
            };

            // Only add duration for cardio workouts
            if (type === 'cardio') {
                workoutPayload.duration = validExercises.reduce((acc, curr) => acc + (parseInt(curr.duration) || 0), 0);
            }

            await createWorkout(workoutPayload);
            onWorkoutCreated();
            onClose();
            setExercises([{ name: '', sets: 0, reps: 0, weight: 0, duration: 0 }]);
            setDate(new Date().toISOString().split('T')[0]); // Reset date
        } catch (error) {
            console.error("Failed to log workout", error);
            alert("Failed to log workout: " + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Log Workout">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Workout Type</label>
                    <div className="flex space-x-4">
                        {['resistance', 'cardio'].map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setType(t)}
                                className={`flex-1 py-3 px-4 border rounded-lg flex items-center justify-center capitalize transition-all ${type === t
                                    ? 'border-primary bg-blue-50 text-primary ring-2 ring-primary ring-opacity-50'
                                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                {t === 'resistance' ? <Dumbbell className="h-5 w-5 mr-2" /> : <Clock className="h-5 w-5 mr-2" />}
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Date Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                        <Calendar className="h-4 w-4 mr-2" /> Date
                    </label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                    />
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <h4 className="text-sm font-medium text-gray-900">Exercises</h4>
                        <button type="button" onClick={handleAddExercise} className="text-sm text-primary hover:text-blue-700 font-medium flex items-center transition-colors">
                            <Plus className="h-4 w-4 mr-1" /> Add Exercise
                        </button>
                    </div>

                    <div className="max-h-[60vh] overflow-y-auto space-y-4 px-1 custom-scrollbar pb-2">
                        {exercises.map((exercise, index) => (
                            <div key={index} className="bg-gray-50 p-4 rounded-xl relative border border-gray-200 transition-shadow hover:shadow-sm">
                                <button
                                    type="button"
                                    onClick={() => handleRemoveExercise(index)}
                                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors p-1"
                                    title="Remove Exercise"
                                >
                                    <Trash className="h-4 w-4" />
                                </button>

                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Exercise Name</label>
                                        <input
                                            type="text"
                                            placeholder={type === 'cardio' ? "e.g. Running, Cycling" : "e.g. Bench Press"}
                                            className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5 transition-shadow"
                                            value={exercise.name}
                                            onChange={(e) => handleExerciseChange(index, 'name', e.target.value)}
                                            required
                                        />
                                    </div>

                                    {type === 'resistance' ? (
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="relative">
                                                <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center"><Repeat className="h-3 w-3 mr-1" /> Sets</label>
                                                <input
                                                    type="number"
                                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                                                    value={exercise.sets || ''}
                                                    onChange={(e) => handleExerciseChange(index, 'sets', parseInt(e.target.value) || 0)}
                                                />
                                            </div>
                                            <div className="relative">
                                                <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center"><BarChart className="h-3 w-3 mr-1" /> Reps</label>
                                                <input
                                                    type="number"
                                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                                                    value={exercise.reps || ''}
                                                    onChange={(e) => handleExerciseChange(index, 'reps', parseInt(e.target.value) || 0)}
                                                />
                                            </div>
                                            <div className="relative">
                                                <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center"><Dumbbell className="h-3 w-3 mr-1" /> Weight (kg)</label>
                                                <input
                                                    type="number"
                                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                                                    value={exercise.weight || ''}
                                                    onChange={(e) => handleExerciseChange(index, 'weight', parseFloat(e.target.value) || 0)}
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 gap-3">
                                            <div className="relative">
                                                <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center"><Clock className="h-3 w-3 mr-1" /> Duration (minutes)</label>
                                                <input
                                                    type="number"
                                                    placeholder="e.g. 30"
                                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                                                    value={exercise.duration || ''}
                                                    onChange={(e) => handleExerciseChange(index, 'duration', parseInt(e.target.value) || 0)}
                                                    required
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-3 bg-primary text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:text-sm disabled:opacity-50 transition-all font-semibold"
                    >
                        {loading ? 'Saving...' : 'Add Workout'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

const ActivityIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
)

export default LogWorkoutModal;
