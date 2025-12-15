import { useState, useMemo } from 'react';
import Modal from './Modal';
import { createMeal } from '../api/meals';
import { Plus, Trash, Utensils, Hash, Flame, Calendar } from 'lucide-react';

const LogMealModal = ({ isOpen, onClose, onMealCreated }) => {
    const [name, setName] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [foodItems, setFoodItems] = useState([{ name: '', quantity: '', calories: 0 }]);
    const [loading, setLoading] = useState(false);

    const handleAddFoodItem = () => {
        setFoodItems([...foodItems, { name: '', quantity: '', calories: 0 }]);
    };

    const handleFoodItemChange = (index, field, value) => {
        setFoodItems(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item));
    };

    const handleRemoveFoodItem = (index) => {
        setFoodItems(prev => prev.filter((_, i) => i !== index));
    };

    const totalCalories = useMemo(() => {
        return foodItems.reduce((acc, item) => acc + (item.calories || 0), 0);
    }, [foodItems]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const validFoodItems = foodItems.filter(item => item.name && item.name.trim() !== '');
            if (validFoodItems.length === 0) {
                alert('Please add at least one food item.');
                setLoading(false);
                return;
            }
            await createMeal({ name, date, foodItems: validFoodItems });
            onMealCreated();
            onClose();
            setName('');
            setDate(new Date().toISOString().split('T')[0]);
            setFoodItems([{ name: '', quantity: '', calories: 0 }]);
        } catch (error) {
            console.error("Failed to log meal", error);
            alert("Failed to log meal: " + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Log Meal">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meal Name</label>
                    <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Utensils className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="e.g. Breakfast, Post-workout Snack"
                            className="focus:outline-none block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-3"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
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
                        <h4 className="text-sm font-medium text-gray-900">Food Items</h4>
                        <button type="button" onClick={handleAddFoodItem} className="text-sm text-primary hover:text-blue-700 font-medium flex items-center transition-colors">
                            <Plus className="h-4 w-4 mr-1" /> Add Item
                        </button>
                    </div>

                    <div className="max-h-[50vh] overflow-y-auto space-y-4 px-1 custom-scrollbar pb-2">
                        {foodItems.map((item, index) => (
                            <div key={index} className="bg-gray-50 p-4 rounded-xl relative border border-gray-200 transition-shadow hover:shadow-sm">
                                <button
                                    type="button"
                                    onClick={() => handleRemoveFoodItem(index)}
                                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors p-1"
                                    title="Remove Item"
                                >
                                    <Trash className="h-4 w-4" />
                                </button>

                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Food Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Banana"
                                            className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5 transition-shadow"
                                            value={item.name}
                                            onChange={(e) => handleFoodItemChange(index, 'name', e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="relative">
                                            <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center"><Hash className="h-3 w-3 mr-1" /> Quantity</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. 1 medium"
                                                className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                                                value={item.quantity}
                                                onChange={(e) => handleFoodItemChange(index, 'quantity', e.target.value)}
                                            />
                                        </div>
                                        <div className="relative">
                                            <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center"><Flame className="h-3 w-3 mr-1" /> Calories</label>
                                            <input
                                                type="number"
                                                placeholder="0"
                                                className="block w-full border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm p-2.5"
                                                value={item.calories || ''}
                                                onChange={(e) => handleFoodItemChange(index, 'calories', parseFloat(e.target.value) || 0)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Summary Footer */}
                <div className="bg-gray-50 -mx-6 -mb-6 p-4 border-t border-gray-200 mt-6 flex justify-between items-center rounded-b-lg">
                    <div className="text-sm">
                        <span className="text-gray-500">Total Calories:</span>
                        <span className="ml-2 font-bold text-gray-900 text-lg">{totalCalories}</span>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex justify-center rounded-md border border-transparent shadow-sm px-6 py-2 bg-primary text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:text-sm disabled:opacity-50 transition-all font-semibold"
                    >
                        {loading ? 'Saving...' : 'Log Meal'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default LogMealModal;
