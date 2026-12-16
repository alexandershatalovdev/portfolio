import type { ComponentProps } from 'react'
import { highlight } from 'sugar-high'
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote-client/rsc'

import Counter from '@/components/counter'

function Code({ children, ...props }: ComponentProps<'code'>) {
  const codeHTML = highlight(String(children ?? ''))
  return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />
}

const components = {
  code: Code,
  Counter
}

export default function MDXContent(props: MDXRemoteProps) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
