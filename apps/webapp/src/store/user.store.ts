import { create } from 'zustand'
import { IUser } from '@g42-workspace/shared'

type State = Partial<IUser>

type Action = {
    updateUser: (user: State) => void
    reset: () => void
}

const initialState: State = {}

export const useUserState = create<State & Action>((set) => ({
    ...initialState,
    updateUser: (user: State) => set((state) => ({ ...state, ...user })),
    reset: () => set(initialState)
}))
