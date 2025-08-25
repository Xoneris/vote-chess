import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const votedMoves = sqliteTable('votedMoves', {
  id: integer('id').primaryKey(),
  move: text('move').notNull(),
  votes: integer('votes').notNull(),
})