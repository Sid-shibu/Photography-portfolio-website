import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'smwwb94j', // Paste your copied ID here
  dataset: 'production',             // This matches the dataset we made
  useCdn: true,                      // True makes data load lightning fast using edge servers
  apiVersion: '2026-05-21',          // Current date to ensure API compatibility
})
// Get a pre-configured url-builder from Sanity
const builder = imageUrlBuilder(client)

// This helper function extracts the raw image data object and builds a clean URL string
export function urlFor(source) {
  return builder.image(source)
}