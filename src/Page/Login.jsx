// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// export default function LoginPage() {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const navigate = useNavigate()

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     // ✅ ใส่ logic login ตรงนี้
//     console.log({ email, password })
//     navigate('/dashboard') // redirect หลัง login
//   }

//   return (
//     <div style={{ /* wrapper styles */ }}>
//       <h1>Login Form</h1>

//       <form onSubmit={handleSubmit}>
//         <label>Email:</label>
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <label>Password:</label>
//         <input
//           type={showPassword ? "text" : "password"}
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button
//           type="button"
//           onClick={() => setShowPassword(!showPassword)}
//         >
//           {showPassword ? 'Hide Password' : 'Show Password'}
//         </button>

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   )
// }