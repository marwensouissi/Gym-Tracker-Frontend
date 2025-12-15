import { motion } from 'framer-motion';
import { Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle, imageSrc, altText }) => {
    return (
        <div className="min-h-screen flex bg-white">
            {/* Left Side - Image */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-900">
                <img
                    className="absolute inset-0 h-full w-full object-cover opacity-60"
                    src={imageSrc || "https://images.unsplash.com/photo-1540497077202-7c8a3364152c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"}
                    alt={altText || "Fitness Motivation"}
                />
                <div className="absolute inset-x-0 bottom-0 p-12 text-white z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-4xl font-extrabold tracking-tight mb-4">
                            Ignite Your Potential
                        </h2>
                        <p className="text-lg opacity-90 max-w-md">
                            Join a community of fitness enthusiasts and achieve the body you've always dreamed of with AI-powered insights.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-background">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-10 text-center lg:text-left"
                    >
                        <Link to="/" className="inline-flex items-center gap-2 text-primary mb-6">
                            <Dumbbell className="h-8 w-8" />
                            <span className="text-2xl font-bold text-gray-900">FitTrack</span>
                        </Link>
                        <h2 className="text-3xl font-extrabold text-gray-900">{title}</h2>
                        <p className="mt-2 text-sm text-gray-600">
                            {subtitle}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        {children}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
