import Image from 'next/image'
import authorImage from '@/public/images/authors/alex.jpeg'

export default function Intro() {
  return (
    <section className='flex flex-col-reverse items-start gap-x-10 gap-y-4 pb-24 md:flex-row md:items-center'>
      <div className='mt-2 flex-1 md:mt-0'>
        <h1 className='title no-underline'>Hey, I&#39;m Aleksandr.</h1>
        <p className='text-muted-foreground mt-3 font-light'>
          Full-stack engineer with 4+ years of building web platforms in
          React, Next.js and Node.js for international teams. I ship features
          end to end, from APIs, auth and payments to polished UIs, and
          specialize in integrating AI (Claude, OpenAI) into real products.
        </p>
      </div>
      <div className='relative'>
        <Image
          className='h-auto w-auto rounded-lg grayscale'
          src={authorImage}
          alt='Aleksandr Shatalov'
          width={175}
          height={175}
          priority
        />
      </div>
    </section>
  )
}
