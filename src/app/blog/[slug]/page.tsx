import LoadingSpinner from '@/components/LoadingSpinner/LoadingSpinner'
import  { Suspense } from 'react'

export default async function BlogPostPage({params}:{params:Promise<{slug:string}>}) {
  
    const {slug}= await params

  return (
    <>
      <Suspense fallback={<LoadingSpinner/>} >
         <article>Viewing Article: {slug}</article>
      </Suspense>
    </>
  )
}
