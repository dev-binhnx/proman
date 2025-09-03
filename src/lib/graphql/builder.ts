import SchemaBuilder from '@pothos/core';
import PrismaPlugin from '@pothos/plugin-prisma';
import type PrismaTypes from '@pothos/plugin-prisma/generated';
import { DateTimeResolver, TimeResolver, DateResolver, JSONResolver, BigIntResolver } from 'graphql-scalars';
import { db } from '../db';

const builder = new SchemaBuilder<{
//   Context: GraphQLContext
//   AuthScopes: {
//     loggedIn: boolean
//     admin: boolean
//     hasRole: (role: 'ADMIN' | 'USER') => boolean
//     isSelf: (userId: string) => boolean
//   },
  PrismaTypes: PrismaTypes;
  Scalars: {
    DateTime: { Input: Date; Output: Date; };
    Time: { Input: Date; Output: Date; };
    Date: { Input: Date; Output: Date; };
    Json: { Input: unknown; Output: unknown; };
    BigInt: { Input: bigint; Output: bigint };
  };
}>({
  plugins: [
    PrismaPlugin, 
   // ScopeAuthPlugin
  ],
  prisma: {
    client: db,
  },
//   authScopes: (ctx: any) => ({
//     loggedIn: !!ctx.session?.user,
//     admin: ctx.session?.user?.role === 'ADMIN',
//     hasRole: (role: any) => ctx.session?.user?.role === role,
//     isSelf: (userId: any) => ctx.session?.user?.id === userId,
//   }),
});

builder.addScalarType('DateTime', DateTimeResolver);
builder.addScalarType('Time', TimeResolver);
builder.addScalarType('Date', DateResolver);
builder.addScalarType('Json', JSONResolver);
builder.addScalarType('BigInt', BigIntResolver);

export { builder }