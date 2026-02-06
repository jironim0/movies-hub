import clsx from "clsx";
import type React from "react"
import s from './MyButton.module.scss'

export interface ButtonProps {
    color?: 'primary' | 'secondary' | 'success' |'error',
    variant?: 'outlined' | 'contained' | 'selected',
    children: React.ReactNode,
    disabled?: boolean,
    className?: string,
    startIcon?: React.ReactNode,
    endIcon?: React.ReactNode,
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void,
}

export const MyButton: React.FC<ButtonProps> = ({
    color = "",
    disabled = false,
    className = '',
    variant = 'contained',
    startIcon = '',
    endIcon = '',
    onClick,
    children
}) => {

    const buttonClasses = clsx(
        s.button,
        s[`button--${variant}`],
        s[`button--${color}`],
        className
    )

  return (
    <button
        className={buttonClasses}
        onClick={onClick}
        disabled={disabled}
    >
        {startIcon && <span className={s.startIcon}>{startIcon}</span>}
        {children}
        {endIcon && <span className={s.endIcon}>{endIcon}</span>}
    </button>
  )
}
