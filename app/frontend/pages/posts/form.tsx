import { Form as InertiaForm } from '@inertiajs/react'
import { type ComponentProps } from 'react'

import { PostType } from './types'

type FormProps = Omit<ComponentProps<typeof InertiaForm>, 'children'> & {
  post: PostType
  submitText: string
}

export default function Form({ post, submitText, ...formProps }: FormProps) {
  return (
    <InertiaForm
      transform={data => ({ post: data })}
      className="contents"
      {...formProps}
    >
      {({ errors, processing }) => (
        <>
          <div className="my-5">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              name="title"
              id="title"
              defaultValue={post.title}
              className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
            />
            {errors.title && (
              <div className="text-red-500 px-3 py-2 font-medium">
                {errors.title.join(', ')}
              </div>
            )}
          </div>

          <div className="my-5">
            <label htmlFor="body">Body</label>
            <textarea
              name="body"
              id="body"
              defaultValue={post.body}
              rows={4}
              className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
            />
            {errors.body && (
              <div className="text-red-500 px-3 py-2 font-medium">
                {errors.body.join(', ')}
              </div>
            )}
          </div>

          <div className="inline">
            <button
              type="submit"
              disabled={processing}
              className="rounded-lg py-3 px-5 bg-blue-600 text-white inline-block font-medium cursor-pointer"
            >
              {submitText}
            </button>
          </div>
        </>
      )}
    </InertiaForm>
  )
}
