import { create } from 'zustand'

type State = {
    isAuth: boolean
    isDevAuth: boolean
    showLoginPopup: boolean
    isAdmin: boolean
}

type Action = {
    setIsAuth: (isAuth: boolean) => void
    setIsDevAuth: (isDevAuth: boolean) => void
    setShowLoginPopup: (showLoginPopup: boolean) => void
    setIsAdmin: (isAdmin: boolean) => void
}

const initialState: State = {
    isAuth: false,
    isDevAuth: false,
    showLoginPopup: false,
    isAdmin: false
}

export const useAuthState = create<State & Action>((set, get) => ({
    ...initialState,
    setIsAuth: (isAuth: boolean) => set((state) => (state.isAuth !== isAuth ? { ...state, isAuth } : state)),
    setIsDevAuth: (isDevAuth: boolean) => set((state) => (state.isDevAuth !== isDevAuth ? { ...state, isDevAuth } : state)),
    setShowLoginPopup: (showLoginPopup: boolean) => set((state) => (state.showLoginPopup !== showLoginPopup ? { ...state, showLoginPopup } : state)),
    setIsAdmin: (isAdmin: boolean) => set((state) => (state.isAdmin !== isAdmin ? { ...state, isAdmin } : state)),
    reset: () => set(initialState)
}))
