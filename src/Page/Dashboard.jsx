import { useNavigate } from "react-router-dom";
import { authProvider } from "../cookie/auth";
import Cookies from "js-cookie";

export default function Dashboard() {
  const navigate = useNavigate();
  const userEmail = Cookies.get("user_token"); // ดึง Email จาก Cookie

  const handleLogout = () => {
    authProvider.signout(); // ลบ Cookie เพื่อออกจากระบบ
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center font-sans">
      {/* Container หลักที่ตกแต่งตามธีม Ragnarok */}

      <div className="relative w-full max-w-2xl p-10 bg-[#1a1a1a] border-2 border-[#d4af37] rounded-lg shadow-[0_0_20px_rgba(212,175,55,0.3)] overflow-hidden">
        {/* ตกแต่งพื้นหลังจำลองบรรยากาศสังเวียน */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>

        <div className="text-center">
          <h2 className="text-[#d4af37] text-sm uppercase tracking-widest mb-2">
            The Final Battle of Gods vs Mankind
          </h2>
          <h1 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase italic">
            Welcome, <span className="text-red-600">{userEmail}</span>
          </h1>

          <div className="h-[2px] w-24 bg-red-600 mx-auto mb-8"></div>

          <p className="text-gray-400 mb-10 leading-relaxed text-lg">
            ขณะนี้คุณได้เข้าสู่สภาวาลฮัลลาแล้ว สถานะการ Login
            ของคุณถูกบันทึกไว้ใน <span className="text-[#d4af37]">Cookie</span>{" "}
            เรียบร้อย แม้จะรีเฟรชหน้าจอ
            วิญญาณของคุณก็จะยังไม่หลุดจากสังเวียนนี้จนกว่าจะกดปุ่มด้านล่าง
          </p>

          <button
            onClick={handleLogout}
            className="group relative px-8 py-3 font-bold text-white uppercase transition-all duration-300"
          >
            <span className="absolute inset-0 w-full h-full bg-red-700 rounded shadow-lg group-hover:bg-red-600 transition-colors"></span>
            <span className="relative">Surrender (Logout)</span>
          </button>
        </div>

        {/* ตกแต่งมุมกล่องให้ดูเป็นสไตล์กรีก/เทพเจ้า */}
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#d4af37] rounded-br-lg opacity-20"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#d4af37] rounded-tl-lg opacity-20"></div>
      </div>
    </div>
  );
}
