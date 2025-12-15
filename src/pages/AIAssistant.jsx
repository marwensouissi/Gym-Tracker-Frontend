import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getWorkoutSuggestion, getMealSuggestion, getWeeklySummary } from '../api/ai';
import { Bot, Dumbbell, Utensils, Activity, Send, Loader2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const AIAssistant = () => {
    const { user } = useAuth();
    const [mode, setMode] = useState('workout'); // workout, meal, summary
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setLoading(true);
        setError('');
        setResponse(null);

        try {
            let res;
            if (mode === 'workout') {
                res = await getWorkoutSuggestion(prompt);
                setResponse(res.suggestion);
                localStorage.setItem('AI_WORKOUT_SUGGESTION', res.suggestion);
            } else if (mode === 'meal') {
                res = await getMealSuggestion(prompt);
                setResponse(res.suggestion);
                localStorage.setItem('AI_MEAL_PLAN', res.suggestion);
            } else if (mode === 'summary') {
                res = await getWeeklySummary(prompt);
                setResponse(res.summary);
            }
        } catch (err) {
            console.error(err);
            setError("Failed to get a response from the AI. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getModeIcon = (m) => {
        switch (m) {
            case 'workout': return <Dumbbell className="h-5 w-5" />;
            case 'meal': return <Utensils className="h-5 w-5" />;
            case 'summary': return <Activity className="h-5 w-5" />;
            default: return <Bot className="h-5 w-5" />;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center">
                    <Bot className="h-8 w-8 text-primary mr-3" />
                    AI Health Coach
                </h1>
                <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
                    Your personal AI assistant for workouts, nutrition, and progress tracking.
                    Choose a mode, ask a question, and get personalized advice based on your profile.
                </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl overflow-hidden mb-8 border border-gray-100">
                {/* Mode Selection */}
                <div className="bg-gray-50 border-b border-gray-200 p-2 flex overflow-x-auto text-sm font-medium">
                    {[
                        { id: 'workout', label: 'Workout Coach', icon: <Dumbbell className="h-4 w-4 mr-2" /> },
                        { id: 'meal', label: 'Meal Planner', icon: <Utensils className="h-4 w-4 mr-2" /> },
                        { id: 'summary', label: 'Weekly Review', icon: <Activity className="h-4 w-4 mr-2" /> }
                    ].map((m) => (
                        <button
                            key={m.id}
                            onClick={() => { setMode(m.id); setResponse(null); setError(''); }}
                            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg transition-all ${mode === m.id
                                ? 'bg-white text-primary shadow-sm border border-gray-200'
                                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {m.icon}
                            {m.label}
                        </button>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-6">
                    <form onSubmit={handleSubmit} className="relative">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={
                                mode === 'workout' ? "e.g., I want a 30-minute HIIT workout focusing on legs." :
                                    mode === 'meal' ? "e.g., Suggest a high-protein breakfast with eggs." :
                                        "e.g., Analyze my progress this week and suggest improvements."
                            }
                            className="w-full h-32 p-4 pr-12 text-gray-900 placeholder-gray-400 bg-gray-50 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
                            required
                        />
                        <button
                            type="submit"
                            disabled={loading || !prompt.trim()}
                            className="absolute bottom-4 right-4 p-2 bg-primary text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                        </button>
                    </form>
                </div>
            </div>

            {/* Response Area */}
            {(response || error) && (
                <div className="bg-white shadow-lg rounded-xl p-6 min-h-[200px] border border-gray-100 animate-fade-in relative">
                    {error ? (
                        <div className="text-red-500 text-center py-8">{error}</div>
                    ) : (
                        <div>
                            <div className="flex items-center mb-4 text-primary font-medium">
                                <Sparkles className="h-5 w-5 mr-2" />
                                AI Response
                            </div>
                            <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed">
                                <ReactMarkdown>{response}</ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {!response && !error && !loading && (
                <div className="text-center py-12 text-gray-400">
                    <Bot className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p>Ready to help! Just ask.</p>
                </div>
            )}
        </div>
    );
};

export default AIAssistant;
