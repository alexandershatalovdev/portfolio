import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeftIcon } from 'lucide-react'

import { formatDate } from '@/lib/utils'
import MDXContent from '@/components/mdx-content'
import { getProjectBySlug, getProjects } from '@/lib/projects'

// Prerender a page for every project at build time
export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map(project => ({ slug: project.slug }))
}

// Static shell: renders instantly, the project streams in inside <Suspense>
export default function ProjectPage({
  params
}: PageProps<'/projects/[slug]'>) {
  return (
    <section className='pt-32 pb-24'>
      <div className='container max-w-3xl'>
        <Link
          href='/projects'
          className='text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2 text-sm font-light transition-colors'
        >
          <ArrowLeftIcon className='h-5 w-5' />
          <span>Back to projects</span>
        </Link>

        <Suspense fallback={<p className='text-muted-foreground'>Loading…</p>}>
          <Project params={params} />
        </Suspense>
      </div>
    </section>
  )
}

async function Project({
  params
}: Pick<PageProps<'/projects/[slug]'>, 'params'>) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const { metadata, content } = project
  const { title, image, author, publishedAt } = metadata

  return (
    <>
      {image && (
        <div className='relative mb-6 h-96 w-full overflow-hidden rounded-lg'>
          <Image src={image} alt={title || ''} className='object-cover'
            fill
            sizes='(min-width: 768px) 768px, 100vw'
          />
        </div>
      )}

      <header>
        <h1 className='title'>{title}</h1>
        <p className='text-muted-foreground mt-3 text-xs'>
          {author} / {formatDate(publishedAt ?? '')}
        </p>
      </header>

      <article className='prose dark:prose-invert mt-16'>
        <MDXContent source={content} />
      </article>
    </>
  )
}
