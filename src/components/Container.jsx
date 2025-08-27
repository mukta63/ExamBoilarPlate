import React from 'react'

const Container = ({className,children}) => {
  return (
    <div className={`max-w-[1320px] m-auto items-center ${className}`}>
        {children}
    </div>
  )
}

export default Container