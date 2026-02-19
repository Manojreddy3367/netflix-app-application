import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Signup = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const password = watch('password');

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            await signup({
                fullName: data.fullName,
                email: data.email,
                phone: data.phone,
                password: data.password
            });
            navigate('/');
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#141414] bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f85718e1-fc6d-4954-bca0-f5eaf78e0842/ea44b42b-ba0c-4ddd-9814-52721f747f5b/US-en-20230918-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center relative">
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            <div className="bg-black/75 p-8 md:p-16 rounded-lg w-full max-w-md z-10 shadow-2xl backdrop-blur-sm border border-white/10">
                <h2 className="text-3xl font-bold text-white mb-8">Sign Up</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Full Name */}
                    <div className="relative group">
                        <input
                            type="text"
                            id="fullName"
                            className={`block w-full px-4 pt-6 pb-2 text-white bg-[#333] rounded focus:outline-none focus:bg-[#454545] peer ${errors.fullName ? 'border-b-2 border-orange-500' : ''}`}
                            placeholder=" "
                            {...register('fullName', { required: 'Full Name is required' })}
                        />
                        <label htmlFor="fullName" className="absolute text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">
                            Full Name
                        </label>
                        {errors.fullName && <span className="text-orange-500 text-xs mt-1 absolute -bottom-5">{errors.fullName.message}</span>}
                    </div>

                    {/* Email */}
                    <div className="relative group">
                        <input
                            type="email"
                            id="email"
                            className={`block w-full px-4 pt-6 pb-2 text-white bg-[#333] rounded focus:outline-none focus:bg-[#454545] peer ${errors.email ? 'border-b-2 border-orange-500' : ''}`}
                            placeholder=" "
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Invalid email address"
                                }
                            })}
                        />
                        <label htmlFor="email" className="absolute text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">
                            Email Address
                        </label>
                        {errors.email && <span className="text-orange-500 text-xs mt-1 absolute -bottom-5">{errors.email.message}</span>}
                    </div>

                    {/* Phone */}
                    <div className="relative group">
                        <input
                            type="tel"
                            id="phone"
                            className={`block w-full px-4 pt-6 pb-2 text-white bg-[#333] rounded focus:outline-none focus:bg-[#454545] peer ${errors.phone ? 'border-b-2 border-orange-500' : ''}`}
                            placeholder=" "
                            {...register('phone', {
                                required: 'Phone number is required',
                                pattern: {
                                    value: /^\+?[0-9]{10,15}$/,
                                    message: "Invalid phone number"
                                }
                            })}
                        />
                        <label htmlFor="phone" className="absolute text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">
                            Phone Number
                        </label>
                        {errors.phone && <span className="text-orange-500 text-xs mt-1 absolute -bottom-5">{errors.phone.message}</span>}
                    </div>

                    {/* Password */}
                    <div className="relative group">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            className={`block w-full px-4 pt-6 pb-2 text-white bg-[#333] rounded focus:outline-none focus:bg-[#454545] peer ${errors.password ? 'border-b-2 border-orange-500' : ''}`}
                            placeholder=" "
                            {...register('password', {
                                required: 'Password is required',
                                minLength: { value: 8, message: "Min 8 chars" },
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                    message: "1 Upper, 1 lower, 1 num, 1 special"
                                }
                            })}
                        />
                        <label htmlFor="password" className="absolute text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">
                            Password
                        </label>
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-4 text-gray-400 hover:text-white">
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                        {errors.password && <span className="text-orange-500 text-xs mt-1 absolute -bottom-8">{errors.password.message}</span>}
                    </div>

                    {/* Confirm Password */}
                    <div className="relative group">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirmPassword"
                            className={`block w-full px-4 pt-6 pb-2 text-white bg-[#333] rounded focus:outline-none focus:bg-[#454545] peer ${errors.confirmPassword ? 'border-b-2 border-orange-500' : ''}`}
                            placeholder=" "
                            {...register('confirmPassword', {
                                required: 'Confirm Password is required',
                                validate: (val) => {
                                    if (watch('password') != val) {
                                        return "Your passwords do not match";
                                    }
                                }
                            })}
                        />
                        <label htmlFor="confirmPassword" className="absolute text-zinc-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3">
                            Confirm Password
                        </label>
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-4 text-gray-400 hover:text-white">
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                        {errors.confirmPassword && <span className="text-orange-500 text-xs mt-1 absolute -bottom-5">{errors.confirmPassword.message}</span>}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded hover:bg-red-700 transition duration-300 mt-8 flex items-center justify-center disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : 'Sign Up'}
                    </button>

                    <div className="flex items-center justify-between text-sm text-gray-400 mt-4">
                        <div className="flex items-center gap-1">
                            <span>Already subscribed?</span>
                            <Link to="/login" className="text-white hover:underline">Sign in now</Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
