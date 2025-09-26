import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, ArrowRight, Check, Mail, Lock, Building, Truck } from 'lucide-react';
import { useNotification } from '../../hooks/useNotification';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Loading from '../../components/ui/Loading';
import NotificationContainer from '../../components/ui/Notification';

interface LocationData {
  [pincode: string]: {
    district: string;
    state: string;
    country: string;
  };
}

const locationData: LocationData = {
  "600001": {"district": "Chennai", "state": "Tamil Nadu", "country": "India"},
  "600017": {"district": "Chennai", "state": "Tamil Nadu", "country": "India"},
  "110001": {"district": "New Delhi", "state": "Delhi", "country": "India"},
  "560001": {"district": "Bangalore", "state": "Karnataka", "country": "India"},
  "560034": {"district": "Bangalore", "state": "Karnataka", "country": "India"},
  "400001": {"district": "Mumbai", "state": "Maharashtra", "country": "India"},
  "400050": {"district": "Mumbai", "state": "Maharashtra", "country": "India"}
};

const RegisterPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    hospitalName: '',
    hospitalType: '',
    serviceName: '',
    vehicleType: '',
    pincode: '',
    district: '',
    state: '',
    country: ''
  });

  const { notifications, showNotification, hideNotification } = useNotification();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Auto-fill location based on pincode
    if (field === 'pincode' && value.length === 6 && locationData[value]) {
      const location = locationData[value];
      setFormData(prev => ({
        ...prev,
        district: location.district,
        state: location.state,
        country: location.country
      }));
      showNotification(`Location auto-filled for ${value}`, 'success');
    }
  };

  const validateStep1 = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      showNotification('Please fill all fields!', 'error');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      showNotification('Passwords do not match!', 'error');
      return false;
    }

    if (formData.password.length < 6) {
      showNotification('Password must be at least 6 characters!', 'error');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showNotification('Please enter a valid email address!', 'error');
      return false;
    }

    return true;
  };

  const validateStep2 = () => {
    if (!formData.role) {
      showNotification('Please select your role!', 'error');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      showNotification('Account created successfully! Please login with your credentials.', 'success');
      navigate('/auth/login');
    }, 2000);
  };

  const steps = [
    { number: 1, title: 'Account', completed: step > 1 },
    { number: 2, title: 'Role', completed: step > 2 },
    { number: 3, title: 'Details', completed: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <NotificationContainer notifications={notifications} onClose={hideNotification} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 p-8">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2 mb-6">
              <Heart className="w-8 h-8 text-teal-600" />
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                PunarJeevan
              </span>
            </Link>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Create Account
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Join the life-saving network
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8 space-x-8">
            {steps.map((stepItem, index) => (
              <div key={stepItem.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      step >= stepItem.number
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 text-slate-400'
                    }`}
                  >
                    {stepItem.completed ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      stepItem.number
                    )}
                  </div>
                  <span className={`text-sm mt-2 ${
                    step >= stepItem.number 
                      ? 'text-slate-900 dark:text-white' 
                      : 'text-slate-400'
                  }`}>
                    {stepItem.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-px mx-4 ${
                    step > stepItem.number ? 'bg-teal-600' : 'bg-slate-300'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <Input
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                  <Input
                    label="Password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="Create a password"
                    required
                  />
                  <Input
                    label="Confirm Password"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    placeholder="Confirm your password"
                    required
                  />
                  <Button type="button" onClick={handleNext} className="w-full" size="lg">
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                      Select Your Role *
                    </label>
                    <div className="grid grid-cols-1 gap-4">
                      <div
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.role === 'hospital'
                            ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20'
                            : 'border-slate-300 hover:border-slate-400'
                        }`}
                        onClick={() => handleInputChange('role', 'hospital')}
                      >
                        <div className="flex items-center space-x-3">
                          <Building className="w-6 h-6 text-teal-600" />
                          <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white">
                              Hospital / Medical Facility
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              Register to add patients and manage medical records
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.role === 'ambulance'
                            ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20'
                            : 'border-slate-300 hover:border-slate-400'
                        }`}
                        onClick={() => handleInputChange('role', 'ambulance')}
                      >
                        <div className="flex items-center space-x-3">
                          <Truck className="w-6 h-6 text-teal-600" />
                          <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white">
                              Ambulance / Emergency Service
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              Access patient records during emergencies
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1"
                    >
                      Previous
                    </Button>
                    <Button type="button" onClick={handleNext} className="flex-1">
                      Next Step <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  {formData.role === 'hospital' && (
                    <>
                      <Input
                        label="Hospital Name"
                        value={formData.hospitalName}
                        onChange={(e) => handleInputChange('hospitalName', e.target.value)}
                        placeholder="Enter hospital name"
                      />
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Hospital Type
                        </label>
                        <select
                          value={formData.hospitalType}
                          onChange={(e) => handleInputChange('hospitalType', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        >
                          <option value="">Select type...</option>
                          <option value="government">Government Hospital</option>
                          <option value="private">Private Hospital</option>
                          <option value="corporate">Corporate Hospital</option>
                          <option value="specialty">Specialty Hospital</option>
                        </select>
                      </div>
                    </>
                  )}

                  {formData.role === 'ambulance' && (
                    <>
                      <Input
                        label="Service Name"
                        value={formData.serviceName}
                        onChange={(e) => handleInputChange('serviceName', e.target.value)}
                        placeholder="Enter service name"
                      />
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Vehicle Type
                        </label>
                        <select
                          value={formData.vehicleType}
                          onChange={(e) => handleInputChange('vehicleType', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        >
                          <option value="">Select vehicle type...</option>
                          <option value="basic">Basic Life Support (BLS)</option>
                          <option value="advanced">Advanced Life Support (ALS)</option>
                          <option value="critical">Critical Care Transport</option>
                          <option value="air">Air Ambulance</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div>
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Location Details
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Pincode"
                        value={formData.pincode}
                        onChange={(e) => handleInputChange('pincode', e.target.value)}
                        placeholder="Enter pincode"
                        maxLength={6}
                      />
                      <Input
                        label="District"
                        value={formData.district}
                        onChange={(e) => handleInputChange('district', e.target.value)}
                        placeholder="District"
                        readOnly
                      />
                      <Input
                        label="State"
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        placeholder="State"
                        readOnly
                      />
                      <Input
                        label="Country"
                        value={formData.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        placeholder="Country"
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="flex-1"
                    >
                      Previous
                    </Button>
                    <Button
                      type="submit"
                      loading={loading}
                      className="flex-1"
                    >
                      Complete Registration
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          <div className="text-center mt-6">
            <p className="text-slate-600 dark:text-slate-400">
              Already have an account?{' '}
              <Link to="/auth/login" className="text-teal-600 hover:text-teal-500 font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="inline-flex items-center mt-6 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default RegisterPage;