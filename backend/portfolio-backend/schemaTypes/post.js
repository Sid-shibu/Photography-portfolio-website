export const postType = {
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    {
    name: 'title',
    title: 'Project Title',
    type: 'string',
    description: 'Optional. Leave blank to display raw media without an overlay title.',
    },
    {
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
    },
    {
      name: 'excerpt',
      title: 'Short Excerpt',
      type: 'text',
      description: 'A brief summary of the post for the feed page.',
    },
    {
      name: 'body',
      title: 'Body Content',
      type: 'text',
      description: 'The full text story of your blog post.',
    },
    {
      name: 'mainImage',
      title: 'Blog Header Image',
      type: 'image',
      options: { hotspot: true }
    }
  ]
}