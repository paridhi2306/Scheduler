import React , {useState} from "react";
import { CheckCircle2 } from "lucide-react";


export default function RegisterForm(){
    const[formData,setFormData] = useState({
        userName: "",
        email : "",
        password : "",
    });

    const[errors,setErrors]=useState({});
    const[submitted,setSubmitted]=useState(false);
    const [loading,setLoading] = useState(false);

    //update state as the user types
    const handleChange = (e) => {
        const{name,value} = e.target;
        setFormData((prev) => ({ ...prev,[name]:value}));

        // Clear error for the field being edited
        if (errors[name] || errors.api) {
          setErrors((prev) => ({ ...prev, [name]: "", api: "" }));
        }
    };
    // Basic validation logic
  const validate = () => {
    const newErrors = {};
    if (!formData.userName.trim()) newErrors.userName = "Username is required";
    if (!formData.email.includes('@')) newErrors.email = 'Enter a valid email address';
    if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    return newErrors;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: formData.userName,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Registration failed');
      setSubmitted(true);
    } catch (err) {
      setErrors({ api: err.message });
    }finally{
      setLoading(false);
    }
  };


  //Added the missing JSX return block
  if (submitted) {
   return (
      <div className="p-6 text-center bg-emerald-50 border border-emerald-200 rounded-xl">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
        <h2 className="text-lg font-bold text-emerald-900">
          Registration Successful!
        </h2>
        <p className="text-sm text-emerald-700 mt-1">
          Welcome, <span className="font-semibold">{formData.userName}</span>. Switch to the Login tab to sign in.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
       <label className="block text-sm font-medium text-slate-700 mb-1">
          Username
        </label>
        <input
          type="text"
          name="userName"
          placeholder="Your name"
          value={formData.userName}
          onChange={handleChange}
          className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
            errors.userName
              ? "border-red-400 focus:ring-red-300"
              : "border-slate-300 focus:ring-amber-400 focus:border-amber-400"
          }`}
        />
        {errors.userName && (
          <p className="mt-1 text-xs text-red-600">{errors.userName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
            errors.email
              ? "border-red-400 focus:ring-red-300"
              : "border-slate-300 focus:ring-amber-400 focus:border-amber-400"
          }`}
        />
        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
      </div>

     <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Password
        </label>
        <input
          type="password"
          name="password"
          placeholder="At least 8 characters"
          value={formData.password}
          onChange={handleChange}
          className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
            errors.password
              ? "border-red-400 focus:ring-red-300"
              : "border-slate-300 focus:ring-amber-400 focus:border-amber-400"
          }`}
        />
       {errors.api && (
        <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {errors.api}
        </div>
      )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 px-4 text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-500 disabled:bg-amber-200 disabled:cursor-not-allowed rounded-lg shadow-sm transition cursor-pointer"
      >
        {loading ? "Registering..." : "Create Account"}
      </button>
    </form>
  );
}   
