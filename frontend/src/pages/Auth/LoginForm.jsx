import { useState } from 'react'
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'
import { apiRequest } from '../../services/api'

export default function LoginForm({role,fieldLabel,fieldPlaceholder,destination}) {
 const [show,setShow]=useState(false); const [error,setError]=useState(''); const [identity,setIdentity]=useState(''); const [password,setPassword]=useState(''); const navigate=useNavigate()
 const submit=async e=>{e.preventDefault(); if(!identity||!password){setError('Enter both your login identifier and password.');return} try {await apiRequest('login.php',{method:'POST',body:JSON.stringify({identifier:identity,password,role})}); setError(''); navigate(destination)} catch(error){setError(error.message)}}
 return <div className="auth-page"><Link className="auth-back" to="/" aria-label="Back to Home"><FaArrowLeft/></Link><section className="login-card"><h1>{role} Login</h1><p>Secure department portal access</p><form onSubmit={submit}><label>{fieldLabel}<input value={identity} onChange={e=>setIdentity(e.target.value)} placeholder={fieldPlaceholder}/></label><label>Password<div className="password-row"><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password"/><button type="button" onClick={()=>setShow(v=>!v)} aria-label={show?'Hide password':'Show password'}>{show?<FaEyeSlash/>:<FaEye/>}</button></div></label><div className="login-options"><label><input type="checkbox"/> Remember Me</label><a href="#forgot-password">Forgot Password</a></div>{error&&<p className="login-error">{error}</p>}<button type="submit">Login</button></form></section></div>
}
