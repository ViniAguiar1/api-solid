import fastify from 'fastify'
import { PrismaClient } from '@prisma/client'

export const app = fastify()

const prisma = new PrismaClient()

prisma.user.create({
  data: {
    name: 'Vinicius Aguiar',
    email: 'vinicius@movepro.com',
  },
})
