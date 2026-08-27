import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle } from 'lucide-react';

export default function Registration() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    college: '',
    phone: '',
    event: '',
    additionalInfo: '',
    transactionId: ''
  });
  
  const [step, setStep] = useState(1); // 1 = Details, 2 = Payment
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  // Replace this with the actual UPI ID for payments
  const UPI_ID = 'test@upi'; 

  // Mapping of event values to their registration fees in INR
  const eventFees = {
    'brand-auction': 500,
    'corporate-catalyst': 500,
    'scamsters': 400,
    'market-masters': 400,
    'mind-vault': 300,
    'bgmi': 200,
    'battle-of-bands': 1000,
    'other': 150
  };

  const getAmount = () => formData.event ? eventFees[formData.event] || 150 : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (formData.fullName && formData.email && formData.college && formData.phone && formData.event) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Strict verification on frontend
    if (formData.transactionId.length !== 12) {
      alert("Please enter a valid 12-digit UTR number.");
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const dataToSubmit = {
        ...formData,
        amount: getAmount(),
        timestamp: new Date().toISOString()
      };

      const formParams = new URLSearchParams(dataToSubmit);
      const scriptURL = import.meta.env.VITE_SHEET_API_URL || 'YOUR_WEB_APP_URL_HERE';
      
      if (scriptURL === 'YOUR_WEB_APP_URL_HERE') {
        await new Promise(resolve => setTimeout(resolve, 1500));
        setSubmitStatus('success');
      } else {
        await fetch(scriptURL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formParams.toString()
        });
        
        setSubmitStatus('success');
        setFormData({
          fullName: '', email: '', college: '', phone: '', event: '', additionalInfo: '', transactionId: ''
        });
        setStep(1);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateUPIUrl = () => {
    return encodeURIComponent(`upi://pay?pa=${UPI_ID}&pn=MOMENTUM&am=${getAmount()}&cu=INR`);
  };

  return (
    <div className="pt-40 pb-24 bg-slate-900 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full mix-blend-screen blur-[128px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen blur-[128px]"></div>
      </div>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">Secure Your Slot</h2>
            <p className="text-slate-500">Register for Momentum 2026 events. Please fill in your details carefully.</p>
          </div>

          <AnimatePresence mode="wait">
            {submitStatus === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-4">Registration Successful!</h3>
                <p className="text-slate-500 mb-8 max-w-md">
                  Thank you for registering. Your details and payment reference have been successfully recorded.
                </p>
                <button 
                  onClick={() => setSubmitStatus(null)}
                  className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                >
                  Register Another Participant
                </button>
              </motion.div>
            ) : step === 1 ? (
              <motion.form 
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6" 
                onSubmit={handleProceedToPayment}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name *</label>
                    <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">College / University *</label>
                    <input required type="text" name="college" value={formData.college} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all" placeholder="Enter your college name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Contact Number *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Select Event *</label>
                  <select required name="event" value={formData.event} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-slate-700">
                    <option value="">-- Choose an event --</option>
                    <option value="brand-auction">Brand Auction (Flagship) - ₹500</option>
                    <option value="corporate-catalyst">Corporate Catalyst (Flagship) - ₹500</option>
                    <option value="scamsters">Scamsters (Flagship) - ₹400</option>
                    <option value="market-masters">The Market Masters (Flagship) - ₹400</option>
                    <option value="mind-vault">Mind Vault (Flagship) - ₹300</option>
                    <option value="bgmi">BGMI - ₹200</option>
                    <option value="battle-of-bands">Battle of Bands - ₹1000</option>
                    <option value="other">Other Event - ₹150</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Additional Information / Team Members</label>
                  <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} rows="4" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all" placeholder="If registering as a team, list member names here..."></textarea>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center"
                  >
                    Proceed to Payment
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.form 
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6 text-center" 
                onSubmit={handleSubmit}
              >
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Registration Fee</h3>
                  <div className="text-4xl font-black text-red-600">₹{getAmount()}</div>
                  <p className="text-sm text-slate-500 mt-2">Scan the QR code below using any UPI app (GPay, PhonePe, Paytm)</p>
                </div>

                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${generateUPIUrl()}`} 
                      alt="UPI QR Code" 
                      className="w-48 h-48"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Transaction ID / UTR Number *</label>
                  <input 
                    required 
                    type="text" 
                    name="transactionId" 
                    value={formData.transactionId} 
                    onChange={(e) => {
                      // Only allow numbers, max 12 digits
                      const value = e.target.value.replace(/\D/g, '').slice(0, 12);
                      setFormData(prev => ({ ...prev, transactionId: value }));
                    }} 
                    minLength={12}
                    maxLength={12}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all" 
                    placeholder="Enter the 12-digit UTR number" 
                  />
                  <p className="text-xs text-slate-500 mt-2">After successful payment, please enter the 12-digit transaction reference number to verify your slot.</p>
                  {formData.transactionId.length > 0 && formData.transactionId.length < 12 && (
                    <p className="text-xs text-red-500 mt-1 font-semibold">UTR must be exactly 12 digits.</p>
                  )}
                </div>

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm font-medium">
                    Something went wrong connecting to the database. Please try again.
                  </div>
                )}

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    disabled={isSubmitting}
                    className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-8 rounded-xl transition-all"
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-2/3 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all hover:scale-[1.02] shadow-lg shadow-red-600/30 flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Confirm Payment & Submit'
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
