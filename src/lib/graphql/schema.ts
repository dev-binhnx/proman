import { builder } from './builder';
// ===== User =====
builder.prismaObject('User', {
  fields: (t: any) => ({
    id: t.exposeString('id'),
    name: t.exposeString('name', { nullable: true }),
    email: t.exposeString('email', { nullable: true }),
    emailVerified: t.expose('emailVerified', { nullable: true, type: 'DateTime' }),
    image: t.exposeString('image', { nullable: true }),
    passwordHash: t.exposeString('passwordHash', { nullable: true }),
    accounts: t.relation('accounts'),
    sessions: t.relation('sessions'),
  }),
})

// ===== Account =====
builder.prismaObject('Account', {
  fields: (t: any) => ({
    id: t.exposeString('id'),
    userId: t.exposeString('userId'),
    type: t.exposeString('type'),
    provider: t.exposeString('provider'),
    providerAccountId: t.exposeString('providerAccountId'),
    refresh_token: t.exposeString('refresh_token', { nullable: true }),
    access_token: t.exposeString('access_token', { nullable: true }),
    expires_at: t.exposeInt('expires_at', { nullable: true }),
    token_type: t.exposeString('token_type', { nullable: true }),
    scope: t.exposeString('scope', { nullable: true }),
    id_token: t.exposeString('id_token', { nullable: true }),
    session_state: t.exposeString('session_state', { nullable: true }),
    user: t.relation('user'),
  }),
})

// ===== Session =====
builder.prismaObject('Session', {
  fields: (t: any) => ({
    id: t.exposeString('id'),
    sessionToken: t.exposeString('sessionToken'),
    userId: t.exposeString('userId'),
    expires: t.expose('expires', { type: 'DateTime' }),
    user: t.relation('user'),
  }),
})

// ===== VerificationToken =====
builder.prismaObject('VerificationToken', {
  fields: (t: any) => ({
    id: t.exposeString('id'),
    identifier: t.exposeString('identifier'),
    token: t.exposeString('token'),
    expires: t.expose('expires', { type: 'DateTime' }),
  }),
})
