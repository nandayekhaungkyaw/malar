'use client'
import { DashboardHeader } from '@/modules/dashboard/components/DashboardHeader'
import DashboardLayout from '@/modules/dashboard/components/DashboardLayout'
import React from 'react'
import ModuleLinkListing from '../../modules/dashboard/components/ModuleLinkListing'



export  default function page()  {
  return (
    <div>
        <DashboardHeader/>
      <DashboardLayout>
<ModuleLinkListing/>

      </DashboardLayout>
    </div>
  )
}