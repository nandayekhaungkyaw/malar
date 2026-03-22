"use client";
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
import { useForm, SubmitHandler } from "react-hook-form"
import { UseLogin } from '../hooks/Uselogin';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';

type Props = {}

const LoginForm = (props: Props) => {
  const { register, handleSubmit, onSubmit, errors } = UseLogin();

   return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <Card className="w-full max-w-md bg-zinc-900 text-white border border-zinc-800 shadow-lg">
        
        <CardContent className="p-8">
          {/* Title */}
          <h2 className="text-2xl font-semibold mb-2">Get Started Now!</h2>
          <p className="text-sm text-zinc-400 mb-6">
            Please login to your account to continue
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Username */}
            <div>
              <Label className="text-sm text-zinc-300">User Name</Label>
              <Input
                {...register("email", { required: true })}
                placeholder="Enter your name"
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

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-zinc-400">
                  Remember me
                </label>
              </div>

              <Link
                href="#"
                className="text-zinc-400 hover:text-white underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Button */}
            <Button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-black font-medium"
            >
              Login
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-zinc-400 mt-6">
            Have an account?{" "}
            <Link href="/register" className="underline hover:text-white">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}



export default LoginForm