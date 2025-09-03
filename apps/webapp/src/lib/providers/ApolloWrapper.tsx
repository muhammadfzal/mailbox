'use client'

import { ApolloLink, fromPromise, HttpLink, Observable } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { loadDevMessages, loadErrorMessages } from '@apollo/client/dev'
import { onError } from '@apollo/client/link/error'
import { ApolloClient, ApolloNextAppProvider, InMemoryCache } from '@apollo/client-integration-nextjs'
import React from 'react'
import { getSession, signOut } from 'next-auth/react'
import { HttpStatusCodeEnumerator, KeyValuePair } from '@g42-workspace/shared'
// import { LOGOUT, REFRESH_TOKEN, refreshClient } from '../graphql';

if (process.env.NODE_ENV !== 'production') {
    // Adds messages only in a dev environment
    loadDevMessages()
    loadErrorMessages()
}

function makeClient() {
    // const errorLink = onError(({ graphQLErrors, networkError, forward, operation }) => {
    //     if (graphQLErrors) {
    //         if (graphQLErrors?.some(e => e.extensions?.status === HttpStatusCodeEnumerator.UNAUTHORIZED)) {
    //             return fromPromise(
    //                 refreshClient.mutate({ mutation: REFRESH_TOKEN })
    //                     .then((output) => {
    //                         console.error('refresh error:', output);
    //                         return true;
    //                     })
    //                     .catch(async () => {
    //                         await refreshClient.mutate({ mutation: LOGOUT });
    //                         await signOut({ redirectTo: '/' });
    //                         return false;
    //                     })
    //             ).flatMap(ok => (ok ? forward(operation) : Observable.of()));
    //         }

    //         graphQLErrors.forEach(({ message, extensions }) => {
    //             console.log(
    //                 `[GraphQL error]: Message: ${ message.toString() } }`
    //             );
    //         });
    //     }
    //     if (networkError) {
    //         console.error(`[Network error]: ${ networkError }`);
    //     }
    // });

    const httpLink = new HttpLink({
        uri: `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/graphql`,
        credentials: 'include'
    })

    const authLink = setContext(async (_, { headers }: { headers?: KeyValuePair }) => {
        const session = await getSession()

        return {
            headers: {
                ...headers,
                Authorization: session ? `Bearer ${session.accessToken}` : ''
            }
        }
    })

    // const link = ApolloLink.from([authLink, errorLink, httpLink]);

    return new ApolloClient({
        cache: new InMemoryCache({})
        // link
    })
}

export const ApolloWrapper = ({ children }: React.PropsWithChildren) => {
    return <ApolloNextAppProvider makeClient={makeClient}>{children}</ApolloNextAppProvider>
}
