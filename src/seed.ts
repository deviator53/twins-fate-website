/**
 * Demo content so the site is not empty on first run.
 * Run with: npm run seed
 * Creates an admin user (admin@example.com / admin12345), 6 properties and 2 blog posts.
 * Photos are not seeded; upload your own in the admin panel.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

// Minimal Lexical (rich text) document built from plain paragraphs.
const richText = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      textFormat: 0,
      textStyle: '',
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal' as const, style: '', version: 1 }],
    })),
  },
})

const properties = [
  // Featured (homepage, 3-up)
  { title: 'The New Spring Villa', area: 'Gwarinpa', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'house', price: 185_000_000, bedrooms: 3, bedroomsMax: 4, bathrooms: 3, parking: 2, featured: true, newDevelopment: false },
  { title: 'The River Side Residence', area: 'Maitama', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'duplex', price: 245_000_000, bedrooms: 3, bedroomsMax: 4, bathrooms: 3, parking: 3, featured: true, newDevelopment: false },
  { title: 'Palm Court Apartments', area: 'Wuse II', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'apartment', price: 92_500_000, bedrooms: 3, bedroomsMax: 4, bathrooms: 3, parking: 2, featured: true, newDevelopment: false },
  // Buy property (4-up)
  { title: 'The Lily Residence', area: 'Asokoro', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'house', price: 310_000_000, bedrooms: 4, bathrooms: 4, parking: 2, featured: false, newDevelopment: false },
  { title: 'Grand Hill Residence', area: 'Katampe', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'house', price: 340_000_000, bedrooms: 4, bathrooms: 4, parking: 2, featured: false, newDevelopment: false },
  { title: 'New Lake Residence', area: 'Jabi', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'duplex', price: 165_000_000, bedrooms: 4, bathrooms: 4, parking: 2, featured: false, newDevelopment: false },
  { title: 'Twin Gardens Estate', area: 'Lugbe', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'house', price: 98_000_000, bedrooms: 4, bathrooms: 4, parking: 2, featured: false, newDevelopment: false },
  // New developments
  { title: 'Greenfield Court', area: 'Lokogoma', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'apartment', price: 75_000_000, bedrooms: 2, bedroomsMax: 3, bathrooms: 2, parking: 1, featured: false, newDevelopment: true },
  { title: '600sqm Residential Land', area: 'Guzape', city: 'Abuja', state: 'FCT', listingType: 'sale', propertyType: 'land', price: 180_000_000, areaSqm: 600, featured: false, newDevelopment: true },
  // Rent and commercial (visible on /properties)
  { title: 'Serviced 2 Bedroom Flat', area: 'Wuse 2', city: 'Abuja', state: 'FCT', listingType: 'rent', rentPeriod: 'year', propertyType: 'apartment', price: 4_200_000, bedrooms: 2, bathrooms: 2, parking: 1, featured: false, newDevelopment: false },
  { title: 'Office Space in the CBD', area: 'Central Business District', city: 'Abuja', state: 'FCT', listingType: 'rent', rentPeriod: 'year', propertyType: 'commercial', price: 12_000_000, areaSqm: 250, featured: false, newDevelopment: false },
] as const

async function seed() {
  const payload = await getPayload({ config })

  const existing = await payload.find({ collection: 'users', limit: 1 })
  let adminId: number
  if (existing.totalDocs === 0) {
    const admin = await payload.create({
      collection: 'users',
      data: { email: 'admin@example.com', password: 'admin12345', name: 'Site Admin' },
    })
    adminId = admin.id
    payload.logger.info('Created admin user admin@example.com / admin12345 (change this!)')
  } else {
    adminId = existing.docs[0].id
  }

  // Lists show newest first, so create in reverse to keep the order written above.
  for (const p of [...properties].reverse()) {
    const found = await payload.find({ collection: 'properties', where: { title: { equals: p.title } }, limit: 1 })
    if (found.totalDocs) continue
    await payload.create({
      collection: 'properties',
      draft: false,
      data: {
        ...p,
        availability: 'available',
        description: richText(
          `${p.title}. A well maintained property in a sought after location with easy access to schools, shops and major roads.`,
          'Contact us to arrange an inspection.',
        ),
        features: [{ label: '24/7 security' }, { label: 'Ample parking' }, { label: 'Good road network' }],
        agent: adminId,
        _status: 'published',
      },
    })
  }

  const posts = [
    { title: '5 Things to Check Before Buying Land in Nigeria', category: 'buying-guide', excerpt: 'Verify the title, survey plan and ownership history before you pay a kobo.' },
    { title: 'How to Negotiate Your Next Rent', category: 'renting-tips', excerpt: 'Practical ways to agree fair terms with your landlord or agent.' },
  ] as const

  for (const post of posts) {
    const found = await payload.find({ collection: 'posts', where: { title: { equals: post.title } }, limit: 1 })
    if (found.totalDocs) continue
    await payload.create({
      collection: 'posts',
      draft: false,
      data: {
        ...post,
        content: richText(post.excerpt, 'Replace this sample article with your own content from the admin panel.'),
        author: adminId,
        publishedAt: new Date().toISOString(),
        _status: 'published',
      },
    })
  }

  payload.logger.info('Seed complete')
}

// Top-level await: `payload run` exits as soon as this module finishes loading.
await seed()
