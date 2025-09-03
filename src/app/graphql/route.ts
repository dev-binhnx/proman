import { schema } from '@/lib/graphql';
import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const server = new ApolloServer({ schema });
const handler = startServerAndCreateNextHandler(server, { context: async () => ({}) });

export { handler as GET, handler as POST };