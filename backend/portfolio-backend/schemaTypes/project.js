export const projectType = {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
    },
    {
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Photography', value: 'photography' },
          { title: 'Videography', value: 'videography' }
        ],
        layout: 'radio'
      }
    },
    {
      name: 'genre',
      title: 'Genre / Category',
      type: 'string',
      options: {
        list: [
          { title: 'Portrait', value: 'portrait' },
          { title: 'Landscape', value: 'landscape' },
          { title: 'Automotive', value: 'automotive' },
          { title: 'Cinematic / Short Film', value: 'cinematic' },
          { title: 'Commercial', value: 'commercial' },
          { title: 'Food', value: 'food' },
          { title: 'Events', value: 'events' },
          { title: 'Street', value: 'street' },
          { title: 'Travel', value: 'trave' }
          
        ]
      }
    },
    {
      name: 'coverImage',
      title: 'Project Cover Image / Thumbnail',
      type: 'image',
      options: {
        hotspot: true
      },
      description: 'Used as the main display card across your portfolio grids.'
    },
    {
      name: 'videoUrl',
      title: 'Video URL (YouTube / Vimeo)',
      type: 'url',
      // Automatically hides this field if the project is just photography
      hidden: ({ document }) => document?.mediaType !== 'videography',
    }
  ]
}