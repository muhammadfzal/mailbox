import * as dotenv from 'dotenv'
import type { CodegenConfig } from '@graphql-codegen/cli'

dotenv.config()

const config: CodegenConfig = {
    schema: (process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://localhost:3333') + '/graphql',
    documents: ['apps/webapp/**/*.{ts,tsx,graphql,gql}'],
    generates: {
        'libs/shared-graphql/src/generated.ts': {
            plugins: ['typescript', 'typescript-operations', 'typescript-react-apollo'],
            config: {
                withHooks: true,
                withHOC: false,
                withComponent: false,
                skipTypename: false,
                flattenGeneratedTypes: true,
                flattenFragmentSpread: true,
                preResolveTypes: true
            }
        }
    },
    ignoreNoDocuments: true
}

export default config
