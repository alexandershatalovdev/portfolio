// import Image from "next/image";
import Intro from '@/components/intro'
import RecentProjects from '@/components/recent-projects'
import RecentPosts from '@/components/ui/recent-posts'

export default function Home() {
  return (
    <section className='py-24'>
      <div className='container max-w-3xl'>
        <Intro />
        <RecentPosts />
        <RecentProjects />
      </div>
    </section>
  )
}
