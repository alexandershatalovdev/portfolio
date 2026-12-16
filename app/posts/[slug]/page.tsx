import { Suspense } from 'react'
import { getPostBySlug, getPosts } from '@/lib/posts'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeftIcon } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import MDXContent from '@/components/mdx-content'

// Prerender a page for every post at build time
export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map(post => ({ slug: post.slug }))
}

// Static shell: renders instantly, the post streams in inside <Suspense>
export default function PostsPage({ params }: PageProps<'/posts/[slug]'>) {
  return (
    <section className='pt-32 pb-24'>
      <div className='container max-w-3xl'>
        <Link
          href='/posts'
          className='mb-8 inline-flex items-center gap-2 text-sm font-light'
        >
          <ArrowLeftIcon className='h-5 w-5' />
          <span>Back to posts</span>
        </Link>

        <Suspense fallback={<p className='text-muted-foreground'>Loading…</p>}>
          <Post params={params} />
        </Suspense>
      </div>
    </section>
  )
}

async function Post({ params }: Pick<PageProps<'/posts/[slug]'>, 'params'>) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    notFound()
  }

  const { metadata, content } = post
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
