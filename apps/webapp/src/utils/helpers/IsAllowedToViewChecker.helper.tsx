// 'use client';
//
// import { usePathname } from 'next/navigation';
// import { useMemo } from 'react';
// import { useAuthState, useDesignStore, useUserState } from '@store';
//
//
// export default function IsAllowedToViewChecker() {
//     const pathname = usePathname()
//     const entry = useUserState(state => state.entry);
//     const designId = useDesignStore(state => state.designId);
//     const voteId = useDesignStore(state => state.voteId);
//     const userId = useUserState(state => state.id);
//     const isAuth = useAuthState(state => state.isAuth);
//     const isAuthChecked = useAuthState(state => state.isAuthChecked);
//
//     const redirect: boolean | string = useMemo(() => {
//         if (!isAuthChecked) {
//             return false;
//         }
//
//         if (isAuth && !userId) {
//             return false;
//         }
//         console.log('1', 1);
//         // if entry exists then no creator page should be accessible
//         if (entry?.id && (pathname.includes('/creator'))) {
//             return `/entries/${ entry.id }`;
//         }
//         console.log('2', 2);
//         // if user is not signed in and if he's on any creators page, redirect him to main creator page
//         if (!isAuth && pathname.includes('/creator') && pathname !== '/creator') {
//             return `/creator`;
//         }
//         console.log('3', 3);
//         if (isAuth && !designId && pathname.includes('/creator') && pathname !== '/creator') {
//             return `/creator`;
//         }
//         console.log('4', 4);
//         // if designId exists but no voteId and then /creator should redirect to vote
//         if (isAuth && designId && !voteId && pathname.includes('/creator') && pathname !== '/creator/vote') {
//             return `/creator/vote`;
//         }
//         console.log('5', 5);
//         // if designId and voteId exists then /creator and /creator/vote should redirect to submit
//         if (isAuth && designId && voteId && (pathname.includes('/creator') && pathname !== '/creator/submit')) {
//             return `/creator/submit`;
//         }
//         console.log('6', 6);
//         return false;
//     }, [pathname, entry, designId, voteId, entry?.id, isAuth, userId, isAuthChecked])
//
//     return { redirect };
// }
