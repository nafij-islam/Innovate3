import React from 'react'
import './button.css'


const Button = ({children,className}) => {
  return (
   <button className={`btn ${className}`}>{children}</button>
  )
} 

export default Button