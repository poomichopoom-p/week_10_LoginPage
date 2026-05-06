import Cookies from "js-cookie";

export const authProvider = {
  // เช็คว่ามี Cookie ชื่อ 'user_token' อยู่ไหม (คืนค่าเป็น true/false)
  isAuthenticated: () => !!Cookies.get("user_token"),

  // ฟังก์ชันเก็บ Token ลง Cookie กำหนดหมดอายุใน 1 วัน
  signin: (token) => {
    Cookies.set("user_token", token, { expires: 1 });
  },

  // ลบ Cookie ออกเมื่อ Logout
  signout: () => {
    Cookies.remove("user_token");
  },
};
