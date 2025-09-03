import { builder } from './builder';

import './schema'
import './user'

builder.queryType({})

builder.mutationType({})

export const schema = builder.toSchema()