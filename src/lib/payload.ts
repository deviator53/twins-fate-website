import { getPayload } from 'payload'
import config from '@payload-config'

/** One place to get the Payload local API in server components. */
export const getClient = async () => getPayload({ config })
