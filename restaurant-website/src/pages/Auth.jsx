import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function Auth() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ✅ Default stays signup
  const [step, setStep] = useState("signup");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // ✅ FIXED: Only change step if mode exists
  useEffect(() => {
    const mode = searchParams.get("mode");

    if (mode === "login") {
      setStep("login");
    } else if (mode === "signup") {
      setStep("signup");
    }
    // If no query param → keep default "signup"
  }, [searchParams]);

  const isExistingUser = (phoneNumber) => {
    const registeredUser = localStorage.getItem("registeredUser");
    return registeredUser === phoneNumber;
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!phone) return;

    if (isExistingUser(phone)) {
      setStep("login");
      return;
    }

    if (!name || !email) return;

    localStorage.setItem("registeredUser", phone);
    localStorage.setItem("userName", name);
localStorage.setItem("userEmail", email);

    navigate("/");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!phone) return;

    if (!isExistingUser(phone)) {
      setStep("signup");
      return;
    }

    setStep("otp");
  };

  const handleVerifyOtp = (e) => {
  e.preventDefault();
  if (otp.length !== 6) return;

  localStorage.setItem("user", phone);

  navigate("/");

  setTimeout(() => {
    window.location.reload();
  }, 100);
};


  const TypewriterText = ({ text, speed = 60 }) => {
    const [displayText, setDisplayText] = useState("");
    const [index, setIndex] = useState(0);

    useEffect(() => {
      if (index < text.length) {
        const timeout = setTimeout(() => {
          setDisplayText((prev) => prev + text[index]);
          setIndex(index + 1);
        }, speed);

        return () => clearTimeout(timeout);
      }
    }, [index, text, speed]);

    return (
      <h1 className="text-xl md:text-2xl font-semibold text-center text-orange-400 mb-6">
        {displayText}
        <span className="animate-pulse">|</span>
      </h1>
    );
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden text-white">

        <div className="h-28 flex items-center justify-center border-b border-white/20">
          <img
            src="https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Lesouqcafe.png"
            alt="Logo"
            className="h-12 drop-shadow-lg"
          />
        </div>

        <div className="p-8">
          <TypewriterText 
            text={
              step === "signup"
                ? "Create Your Account"
                : step === "login"
                ? "Welcome Back"
                : "Verify Your Number"
            }
          />

          {/* SIGNUP */}
          {step === "signup" && (
            <>
              <h2 className="text-2xl font-bold mb-2 text-center tracking-wide">
                SIGN UP
              </h2>
              <p className="text-sm text-gray-200 mb-6 text-center">
                Create your premium account
              </p>

              <form onSubmit={handleSignup} className="space-y-5">

                <PhoneInput
                  country={"in"}
                  value={phone}
                  onChange={(value) => setPhone(value)}
                  inputClass="!w-full !py-3 !text-base !bg-transparent !text-white !border-b !border-white !rounded-none"
                  containerClass="!w-full"
                  buttonClass="!bg-transparent !border-none"
                />

                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b border-white py-2 outline-none placeholder-gray-300"
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-white py-2 outline-none placeholder-gray-300"
                />

                <button
                  type="submit"
                  className="w-full py-3 mt-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition duration-300 text-white font-semibold rounded-lg shadow-lg"
                >
                  CONTINUE
                </button>

                <p className="text-sm text-center mt-4 text-gray-200">
                  Already have an account?{" "}
                  <span
                    className="text-orange-400 cursor-pointer font-semibold"
                    onClick={() => setStep("login")}
                  >
                    Login
                  </span>
                </p>
              </form>
            </>
          )}

          {/* LOGIN */}
          {step === "login" && (
            <>
              <h2 className="text-2xl font-bold mb-2 text-center tracking-wide">
                LOGIN
              </h2>
              <p className="text-sm text-gray-200 mb-6 text-center">
                Enter your registered phone number
              </p>

              <form onSubmit={handleLogin} className="space-y-6">

                <PhoneInput
                  country={"in"}
                  value={phone}
                  onChange={(value) => setPhone(value)}
                  inputClass="!w-full !py-3 !text-base !bg-transparent !text-white !border-b !border-white !rounded-none"
                  containerClass="!w-full"
                  buttonClass="!bg-transparent !border-none"
                />

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition duration-300 text-white font-semibold rounded-lg shadow-lg"
                >
                  SEND OTP
                </button>
              </form>
            </>
          )}

          {/* OTP */}
          {step === "otp" && (
            <>
              <h2 className="text-2xl font-bold mb-2 text-center tracking-wide">
                VERIFY OTP
              </h2>
              <p className="text-sm text-gray-200 mb-6 text-center">
                OTP sent to +{phone}
              </p>

              <form onSubmit={handleVerifyOtp} className="space-y-6">

                <input
                  type="text"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="ENTER OTP"
                  className="w-full bg-transparent border-b border-white py-3 outline-none text-center tracking-widest placeholder-gray-300"
                />

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition duration-300 text-white font-semibold rounded-lg shadow-lg"
                >
                  VERIFY
                </button>
              </form>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
