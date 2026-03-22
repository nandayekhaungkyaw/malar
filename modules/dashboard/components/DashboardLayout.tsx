import React from 'react'

type Props = {
    children: React.ReactNode
}

const DashboardLayout = (props: Props) => {
  return (
    <div className=' m-6 flex min-h-svh  '>
      {props.children}
    </div>
  )
}

export default DashboardLayout