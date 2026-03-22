'use client';
import React from 'react'
    import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UseLogin } from '../hooks/Uselogin';
import UseRegister from '../hooks/UseRegister';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';


export const RegistherForm = () => {

    const { register, handleSubmit, onSubmit, errors } = UseRegister();

  return (
     <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <Card className="w-full max-w-md bg-zinc-900 text-white border border-zinc-800 shadow-lg">
        
        <CardContent className="p-8">
          {/* Title */}
          <h2 className="text-2xl font-semibold mb-2">Register Now!</h2>
          <p className="text-sm text-zinc-400 mb-6">
            Enter your details below to Sign Up
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Name */}
            <div>
              <Label className="text-sm text-zinc-300">User Name</Label>
              <Input
                {...register("name", { required: true })}
                placeholder="Enter your name"
                className="mt-2 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label className="text-sm text-zinc-300">Email</Label>
              <Input
                {...register("email", { required: true })}
                type="email"
                placeholder="example@gmail.com"
                className="mt-2 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <Label className="text-sm text-zinc-300">Password</Label>
              <Input
                {...register("password", { required: true })}
                type="password"
                placeholder="Password"
                className="mt-2 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <Label className="text-sm text-zinc-300">Confirm Password</Label>
              <Input
                {...register("password_confirmation", { required: true })}
                type="password"
                placeholder="Confirm Password"
                className="mt-2 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
              {errors.password_confirmation && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password_confirmation.message}
                </p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-center gap-2 text-sm">
              <Checkbox id="direct_login " />
              <label htmlFor="direct_login" className="text-zinc-400">
               Directly login after registration
              </label>
            </div>

            {/* Button */}
            <Button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-black font-medium"
            >
              Sign Up
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-zinc-400 mt-6">
            Already have an account?{" "}
            <Link href="/" className="underline hover:text-white">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>

  )
}
