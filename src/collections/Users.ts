import type { Access, CollectionConfig } from 'payload'

const ownAccount: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection !== 'users') return false
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Người nghe', plural: 'Người nghe' },
  admin: { useAsTitle: 'email', group: 'SoundWave', defaultColumns: ['fullName', 'email', 'createdAt'] },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    admin: ({ req }) => req.user?.collection === 'admins',
    // Only the validated signup flow may create public app accounts.
    create: ({ req }) => req.context.appSignup === true,
    read: ownAccount,
    update: ownAccount,
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'fullName',
      label: 'Họ và tên',
      type: 'text',
      required: true,
      minLength: 2,
      maxLength: 80,
    },
  ],
  versions: false,
}
