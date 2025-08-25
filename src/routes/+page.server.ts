import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/db/index'
import { votedMoves } from '$lib/db/schema';
import { eq, sql } from 'drizzle-orm';

export const load: PageServerLoad = ({ cookies }) => {
    const selectedColor = cookies.get('selectedColor');
    return { selectedColor };
};

export const actions: Actions = {

    setSelectedColor: async ({ cookies, request }) => {
        const data = await request.formData()
        const color = data.get('selectedColor')?.toString()

        if (color) {
            cookies.set('selectedColor', color, {
                path: '/',
                maxAge: 60 * 60 * 24 * 30
            })
        }
        
        return { success: true, color }
    },

    votedMove: async ({ request }) => {
        const data = await request.formData()
        const votedMove = data.get('votedMove')?.toString()

        // console.log(targetSquare)

        if (!votedMove) { return }

        const move = await db
            .select()
            .from(votedMoves)
            .where(eq(votedMoves.move, votedMove))
            .get()

        if (move === undefined) {

            await db.insert(votedMoves)
            .values({ 
                move: votedMove,
                votes: 1,
            })

        } else {

            await db.update(votedMoves)
            .set({ votes: sql`${votedMoves.votes} + 1` })
            .where(eq(votedMoves.move, votedMove));

        }
    }
}
