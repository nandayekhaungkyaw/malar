'use client';
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PersonIcon, LogIcon } from '@phosphor-icons/react';
import { useProfileStore } from "@/stores/useProfileStore";
import { defaultProfileImage } from "@/lib/constants";


export default function UserInformation() {
  const user = {
    name: "Aung Aung",
    email: "aung7772@gmail.com",
    image: "/profile.jpg", // put your image in public folder
  }

// Correct: Destructure from the object
const { profile } = useProfileStore();

  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Profile Information!</h1>
          <p className="text-sm text-zinc-400 mt-1">
            All the essential details about this customer in one place.
          </p>
        </div>

        <div className="flex gap-3">
          <Button className="bg-orange-500 hover:bg-orange-600 text-black flex items-center gap-2">
            <PersonIcon size={16} />
            Edit Customer
          </Button>

          <Button className="bg-orange-500 hover:bg-orange-600 text-black flex items-center gap-2">
            <LogIcon size={16} />
            Change Password
          </Button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="flex flex-col gap-6">
        
        {/* Avatar */}
        <div>
          <Image
            src={profile?.profile_image || defaultProfileImage}
            alt="profile"
            width={80}
            height={80}
            className="rounded border border-zinc-700"
          />
        </div>

        {/* Name */}
        <div>
          <p className="text-sm text-zinc-400">Name</p>
          <h3 className="text-lg font-medium">{profile?.name}</h3>
        </div>

        {/* Email */}
        <div>
          <p className="text-sm text-zinc-400">Email</p>
          <h3 className="text-lg font-medium">{profile?.email}</h3>
        </div>
      </div>
    </div>
  )
}