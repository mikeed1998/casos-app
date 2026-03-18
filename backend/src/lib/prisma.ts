import { PrismaClient } from '@prisma/client'
import { PrismaMySQL } from '@prisma/adapter-mysql'
import mysql from 'mysql2/promise'

const connectionPool = mysql.createPool({
  uri: process.env.DATABASE_URL,
})

const adapter = new PrismaMySQL(connectionPool)
const prisma = new PrismaClient({ adapter })

export default prisma