import { useState } from 'react';
import Modal from './Modal';
import { updateWeight } from '../api/profile';
import { Scale, Loader2, Calendar } from 'lucide-react';

const UpdateWeightModal = ({ isOpen, onClose, onWeightUpdated }) => {
    const [weight, setWeight] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!weight) return;

        setLoading(true);
        try {
            await updateWeight({ weight: Number(weight), unit: 'kg', date });
            onWeightUpdated();
            onClose();
            setWeight('');
            setDate(new Date().toISOString().split('T')[0]);
        } catch (error) {
            console.error("Failed to update weight", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Update Weight">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                        <Scale className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-sm text-gray-500 mb-4">
                        Log your weight to track your progress over time.
                    </p>

                    <div className="relative rounded-lg shadow-sm max-w-xs mx-auto">
                        <input
                            type="number"
                            step="0.1"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            required
                            className="focus:outline-none block w-full pl-4 pr-12 sm:text-2xl border-gray-300 rounded-md py-3 text-center font-bold"
                            placeholder="0.0"
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                            <span className="text-gray-500 sm:text-lg">kg</span>
                        </div>
                    </div>

                    {/* Date Selection */}
                    <div className="mt-4 max-w-xs mx-auto">
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center justify-center">
                            <Calendar className="h-4 w-4 mr-2" /> Date
                        </label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5 text-center"
                        />
                    </div>
                </div>

                <div className="mt-5 sm:mt-6">
                    <button
                        type="submit"
                        disabled={loading || !weight}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-3 bg-primary text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:text-sm disabled:opacity-50 transition-all font-semibold"
                    >
                        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Save Progress'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default UpdateWeightModal;
