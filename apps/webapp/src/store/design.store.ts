import { create } from 'zustand'
import { iDesignStore } from '@g42-workspace/shared'

type State = {
    designId: string | null
    userData: iDesignStore['userData']
    voteId: string | null
    peerEntryIds: string[]
    design: iDesignStore['design'] | null
}

type Action = {
    setDesignId: (id: string | null) => void
    setDesign: (design: iDesignStore['design']) => void
    setUserData: (data: iDesignStore['userData']) => void
    setVoteId: (id: string | null) => void
    setPeerEntryIds: (ids: string[]) => void
    reset: () => void
}

const initialState: State = {
    designId: null,
    userData: null,
    voteId: null,
    peerEntryIds: [],
    design: null
}

export const useDesignStore = create<State & Action>((set) => ({
    ...initialState,

    setDesignId: (id) => set((state) => (state.designId !== id ? { ...state, designId: id } : state)),

    setUserData: (data) => set((state) => (state.userData !== data ? { ...state, userData: data } : state)),

    setVoteId: (id) => set((state) => (state.voteId !== id ? { ...state, voteId: id } : state)),

    setPeerEntryIds: (ids) => set((state) => (JSON.stringify(state.peerEntryIds) !== JSON.stringify(ids) ? { ...state, peerEntryIds: ids } : state)),

    setDesign: (design) => set((state) => (state.design !== design ? { ...state, design: design } : state)),

    reset: () => set(initialState)
}))
