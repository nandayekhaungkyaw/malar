'use client'

import AppBreadcrumb from '@/modules/auth/components/Breadcrum'
import React from 'react'
import UserInformation from '../../../modules/user-profile/components/UserInformation'



const page = () => {
  return (
    <section>
        <AppBreadcrumb currentName='User Profile'/>

        <div  className=" container mx-auto  py-4  px-4 ">
        
         <UserInformation/>

        </div>
    </section>
  )
}

export default page