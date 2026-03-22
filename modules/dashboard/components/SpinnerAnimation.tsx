import { Spinner } from '@/components/ui/spinner'
import React from 'react'

type Props = {}

const SpinnerAnimation = (props: Props) => {
    const [loading, setLoading] = React.useState(true);
  return (
    <div><Spinner /></div>
  )
}