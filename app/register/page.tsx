import Authlayout from '@/modules/auth/components/AuthLayout'
import { RegistherForm } from '@/modules/auth/components/RegistherForm'
import React from 'react'

const page = () => {
  return (
    <Authlayout>
        <RegistherForm />
    </Authlayout>
  )
}

export default page