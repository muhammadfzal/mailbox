import React from 'react'

type SpinnerProps = {
    size?: string
    color?: string
}

export const Spinner: React.FC<SpinnerProps> = ({ size = '40px', color = '#bc263a' }) => {
    const spinnerStyle: React.CSSProperties = {
        border: `4px solid ${color}`,
        borderTop: `4px solid transparent`,
        borderRadius: '50%',
        width: size,
        height: size,
        animation: 'spin 1s linear infinite'
    }

    return <div style={spinnerStyle} />
}

export default Spinner
