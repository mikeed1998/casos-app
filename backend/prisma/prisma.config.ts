import { defineConfig } from 'prisma/config'


export default defineConfig({
  earlyAccess: true, 
  migrate: {
    datasource: {
      provider: 'mysql',
      url: process.env.DATABASE_URL,
    },
  },
})