import { db } from "@/lib/db";
import { builder } from "../builder";

builder.queryType({
  fields: (t) => ({
    users: t.prismaField({
      type: ["User"],
      resolve: (query) => db.user.findMany({ ...query }),
    }),
  }),
});


builder.mutationField('deleteUser', (t) =>
  t.prismaField({
    type: 'User',
    //authScopes: { admin: true },
    args: {
      id: t.arg.id({ required: true }),
    },
    resolve: async (query, _parent, args, _info) =>
      await db.$transaction([
        db.post.deleteMany({ where: { ...query, userId: args.id } }),
        db.user.delete({ where: { ...query, id: args.id } }),
      ])
  })
)