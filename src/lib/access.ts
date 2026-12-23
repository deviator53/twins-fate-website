import type { Access } from 'payload'

/** Only logged-in admin/staff users. */
export const isLoggedIn: Access = ({ req }) => Boolean(req.user)

/**
 * Public visitors see published documents only.
 * Logged-in staff see everything (drafts too).
 */
export const publishedOrStaff: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}
