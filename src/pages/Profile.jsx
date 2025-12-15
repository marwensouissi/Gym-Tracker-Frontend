import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProfile, createOrUpdateProfile, getWeightHistory } from '../api/profile';
import { User, Activity, Scale, Save, Plus } from 'lucide-react';
import UpdateWeightModal from '../components/UpdateWeightModal';
import { WeightChart } from '../components/StatsCharts';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    // Weight Update State
    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
    const [weightHistory, setWeightHistory] = useState([]);

    // Form State
    const [formData, setFormData] = useState({
        age: '',
        gender: 'prefer_not_to_say',
        height: '',
        currentWeight: '',
        fitnessGoals: [], // Array of strings
        activityLevel: 'moderately_active',
        medicalConditions: '', // Comma separated for simplicity in UI, converted to object/array for API
        allergies: '',
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            setProfile(data);
            if (data) {
                setFormData({
                    age: data.age || '',
                    gender: data.gender || 'prefer_not_to_say',
                    height: data.height || '',
                    currentWeight: data.currentWeight || '',
                    fitnessGoals: data.fitnessGoals || [],
                    activityLevel: data.activityLevel || 'moderately_active',
                    medicalConditions: data.medicalConditions?.map(c => c.condition).join(', ') || '',
                    allergies: data.allergies?.join(', ') || '',
                });
                const history = await getWeightHistory();
                setWeightHistory(history?.weightHistory || []);
            }
        } catch (error) {
            console.error("Error fetching profile", error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleGoalChange = (goal) => {
        setFormData(prev => {
            const goals = prev.fitnessGoals.includes(goal)
                ? prev.fitnessGoals.filter(g => g !== goal)
                : [...prev.fitnessGoals, goal];
            return { ...prev, fitnessGoals: goals };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Process data for API
            const apiData = {
                ...formData,
                medicalConditions: formData.medicalConditions.split(',').map(c => c.trim()).filter(c => c).map(c => ({ condition: c, severity: 'mild' })),
                allergies: formData.allergies.split(',').map(a => a.trim()).filter(a => a),
                age: Number(formData.age),
                height: Number(formData.height),
                currentWeight: Number(formData.currentWeight),
            };

            const updatedProfile = await createOrUpdateProfile(apiData);
            setProfile(updatedProfile);
            setActiveTab('overview');
        } catch (error) {
            console.error("Error updating profile", error);
            alert("Failed to update profile");
        } finally {
            setLoading(false);
        }
    };

    const handleWeightUpdated = () => {
        fetchProfile(); // Refresh profile and history
    };

    if (loading && !profile && activeTab === 'overview') return <div className="p-8 text-center">Loading Profile...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Profile</h1>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-8">
                <nav className="-mb-px flex space-x-8">
                    {['overview', 'edit', 'history'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`${activeTab === tab
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize`}
                        >
                            {tab === 'history' ? 'Weight History' : tab === 'edit' ? 'Edit Profile' : 'Overview'}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Content */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {!profile ? (
                        <div className="text-center py-10 bg-gray-50 rounded-lg">
                            <p className="mb-4 text-gray-500">You haven't set up your profile yet.</p>
                            <button onClick={() => setActiveTab('edit')} className="text-primary hover:underline">Create Profile</button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center"><User className="mr-2 h-5 w-5" /> Basic Info</h3>
                                <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                                    <div className="sm:col-span-1"><dt className="text-sm font-medium text-gray-500">Age</dt><dd className="mt-1 text-sm text-gray-900">{profile.age}</dd></div>
                                    <div className="sm:col-span-1"><dt className="text-sm font-medium text-gray-500">Gender</dt><dd className="mt-1 text-sm text-gray-900">{profile.gender}</dd></div>
                                    <div className="sm:col-span-1"><dt className="text-sm font-medium text-gray-500">Height</dt><dd className="mt-1 text-sm text-gray-900">{profile.height} cm</dd></div>
                                    <div className="sm:col-span-1"><dt className="text-sm font-medium text-gray-500">Current Weight</dt><dd className="mt-1 text-sm text-gray-900">{profile.currentWeight} kg</dd></div>
                                    <div className="sm:col-span-1"><dt className="text-sm font-medium text-gray-500">BMI</dt><dd className="mt-1 text-sm text-gray-900">{profile.bmi}</dd></div>
                                    <div className="sm:col-span-1"><dt className="text-sm font-medium text-gray-500">Activity Level</dt><dd className="mt-1 text-sm text-gray-900 capitalize">{profile.activityLevel?.replace('_', ' ')}</dd></div>
                                </dl>
                            </div>
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center"><Activity className="mr-2 h-5 w-5" /> Health & Goals</h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Fitness Goals</p>
                                        <div className="mt-1 flex flex-wrap gap-2">
                                            {profile.fitnessGoals?.map(g => (
                                                <span key={g} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize">
                                                    {g.replace('_', ' ')}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Medical Conditions</p>
                                        <p className="mt-1 text-sm text-gray-900">{profile.medicalConditions?.length > 0 ? profile.medicalConditions.map(c => c.condition).join(', ') : 'None'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Allergies</p>
                                        <p className="mt-1 text-sm text-gray-900">{profile.allergies?.length > 0 ? profile.allergies.join(', ') : 'None'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'edit' && (
                <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {/* Basic Fields */}
                        <div><label className="block text-sm font-medium text-gray-700">Age</label><input type="number" name="age" value={formData.age} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2" /></div>
                        <div><label className="block text-sm font-medium text-gray-700">Height (cm)</label><input type="number" name="height" value={formData.height} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2" /></div>
                        <div><label className="block text-sm font-medium text-gray-700">Current Weight (kg)</label><input type="number" name="currentWeight" value={formData.currentWeight} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2" /></div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2">
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                                <option value="prefer_not_to_say">Prefer not to say</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Activity Level</label>
                            <select name="activityLevel" value={formData.activityLevel} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2">
                                <option value="sedentary">Sedentary</option>
                                <option value="lightly_active">Lightly Active</option>
                                <option value="moderately_active">Moderately Active</option>
                                <option value="very_active">Very Active</option>
                                <option value="extremely_active">Extremely Active</option>
                            </select>
                        </div>
                    </div>

                    {/* Goals Checkboxes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Fitness Goals</label>
                        <div className="flex flex-wrap gap-4">
                            {['weight_loss', 'muscle_gain', 'endurance', 'strength', 'flexibility'].map(goal => (
                                <label key={goal} className="inline-flex items-center">
                                    <input type="checkbox" checked={formData.fitnessGoals.includes(goal)} onChange={() => handleGoalChange(goal)} className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span className="ml-2 text-sm text-gray-700 capitalize">{goal.replace('_', ' ')}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Text Areas for detailed info */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Medical Conditions (comma separated)</label>
                        <textarea name="medicalConditions" value={formData.medicalConditions} onChange={handleInputChange} rows={2} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2" placeholder="Asthma, Diabetes..." />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Allergies (comma separated)</label>
                        <textarea name="allergies" value={formData.allergies} onChange={handleInputChange} rows={2} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-2" placeholder="Peanuts, Shellfish..." />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveTab('overview')} className="mr-3 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">Cancel</button>
                        <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary flex items-center">
                            <Save className="mr-2 h-4 w-4" /> Save Profile
                        </button>
                    </div>
                </form>
            )}

            {activeTab === 'history' && (
                <div className="bg-white shadow rounded-lg p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center"><Scale className="mr-2 h-5 w-5" /> Weight Tracking</h3>
                        <button onClick={() => setIsWeightModalOpen(true)} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-blue-700 focus:outline-none">
                            <Plus className="mr-2 h-4 w-4" /> Update Weight
                        </button>
                    </div>

                    <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-100 h-80">
                        <WeightChart data={weightHistory} />
                    </div>

                    {weightHistory.length === 0 ? (
                        <p className="text-gray-500">No weight history recorded yet.</p>
                    ) : (
                        <div className="flow-root">
                            <ul className="-my-5 divide-y divide-gray-200">
                                {weightHistory.map((entry, idx) => (
                                    <li key={idx} className="py-4">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {new Date(entry.recordedAt).toLocaleDateString()}
                                                </p>
                                                <p className="text-sm text-gray-500 truncate">
                                                    {new Date(entry.recordedAt).toLocaleTimeString()}
                                                </p>
                                            </div>
                                            <div className="inline-flex items-center text-base font-semibold text-gray-900">
                                                {entry.weight} {entry.unit}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            <UpdateWeightModal
                isOpen={isWeightModalOpen}
                onClose={() => setIsWeightModalOpen(false)}
                onWeightUpdated={handleWeightUpdated}
            />
        </div>
    );
};

export default Profile;
