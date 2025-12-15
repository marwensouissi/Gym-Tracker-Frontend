import { motion } from 'framer-motion';
import { ArrowRight, Activity, Clock, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const workouts = [
    {
        id: 1,
        title: 'HIIT Cardio Blast',
        description: 'High-intensity interval training to burn calories fast.',
        duration: '30 min',
        calories: '300-400',
        level: 'Intermediate',
        image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
    },
    {
        id: 2,
        title: 'Full Body Strengthen',
        description: 'Build strength and tone muscles with this comprehensive routine.',
        duration: '45 min',
        calories: '200-300',
        level: 'Beginner',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
    },
    {
        id: 3,
        title: 'Yoga for Flexibility',
        description: 'Improve flexibility and reduce stress with calming yoga poses.',
        duration: '60 min',
        calories: '150-250',
        level: 'All Levels',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
    },
];

const WorkoutCards = () => {
    return (
        <div className="bg-gray-50 py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Popular Workouts
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Choose from our selection of professionally designed workout plans.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {workouts.map((workout) => (
                        <motion.div
                            key={workout.id}
                            whileHover={{ y: -5 }}
                            className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-white"
                        >
                            <div className="flex-shrink-0">
                                <img className="h-48 w-full object-cover" src={workout.image} alt={workout.title} />
                            </div>
                            <div className="flex-1 p-6 flex flex-col justify-between">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-primary">
                                        {workout.level}
                                    </p>
                                    <div className="block mt-2">
                                        <p className="text-xl font-semibold text-gray-900">{workout.title}</p>
                                        <p className="mt-3 text-base text-gray-500">{workout.description}</p>
                                    </div>
                                </div>
                                <div className="mt-6 flex items-center justify-between">
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Clock className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                                        <p>{workout.duration}</p>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Flame className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                                        <p>{workout.calories} kcal</p>
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <Link to="/workouts" className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-blue-600">
                                        Start Workout
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkoutCards;
