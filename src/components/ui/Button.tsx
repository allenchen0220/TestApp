import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>

export const Button: React.FC<Props> = (props) => {
  return (
    <button {...props} className={(props.className ? props.className + ' ' : '') + 'btn'}>
      {props.children}
    </button>
  )
}

export default Button
