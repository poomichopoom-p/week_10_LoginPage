import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { authProvider } from "../cookie/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);
  const navigate = useNavigate();

  // Regular Expression ที่คุณต้องการ
  function validateEmail(value) {
    if (value === "") return "จำเป็นต้องกรอก Email ของราชา";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "รูปแบบ Email ของเจ้าไม่ใช่ของราชา";
    return "";
  }

  const handleLogin = (e) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }
    authProvider.signin(email);
    navigate("/", { replace: true });
  };

  function validatePassword(value) {
    if (value === "") return "จำเป็นต้องกรอก Password ของราชา";
    const passwordRegex = Number;
    if (!passwordRegex.test(value))
      return "รูปแบบ Password ของเจ้าไม่ใช่ของราชา";
    return "";
  }
  const handlePassword = (event) => {
    event.preventDefault();
    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    authProvider.signin(password);
    navigate("/", { replace: true });
  };

  const toggleSound = () => {
    if (isMuted) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* วิดีโอพื้นหลังจินซีฮ่องเต้ขยับได้ */}
      <video
        autoPlay
        loop
        muted={isMuted}
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none opacity-60"
      >
        <source src="/videos/qin-bg.mp4" type="video/mp4" />
      </video>

      {/* เสียงประกอบ */}
      <audio ref={audioRef} src="/sounds/ragnarok-theme.mp3" loop />

      {/* ปุ่มเปิด-ปิดเสียง */}
      <button
        onClick={toggleSound}
        className="absolute top-5 right-5 z-20 bg-[#d4af37] p-2 rounded-full"
      >
        {isMuted ? "🔇 Play Music" : "🔊 Mute"}
      </button>

      {/* กล่อง Login สไตล์บัลลังก์มังกร */}
      <form
        onSubmit={handleLogin}
        className="relative z-10 bg-black/80 p-8 rounded-lg border-2 border-[#d4af37] w-[400px] shadow-[0_0_30px_rgba(212,175,55,0.5)]"
      >
        <h1 className="text-[#d4af37] text-3xl font-black text-center mb-6 uppercase tracking-widest">
          Wellcome my king <br />{" "}
          <span className="text-sm text-white">The Greatest King</span>
        </h1>

        <div className="mb-4">
          <label className="text-white block mb-2">Email ของเจ้า:</label>
          <input
            type="text"
            className="w-full p-2 bg-gray-900 text-white border border-[#d4af37] rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>

        <div className="mb-6">
          <label className="text-white block mb-2">Password:</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full p-2 bg-gray-900 text-white border border-gray-600 rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#d4af37] text-black font-bold py-3 rounded hover:bg-white transition-all uppercase"
        >
          เข้าสู่สังเวียน (Login)
        </button>
      </form>
    </div>
  );
}
