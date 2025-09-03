import { IUserProfile } from '../profile/profile'

export interface iDesignState {
    designId: string | null
    userData: Partial<IUserProfile> | null
    voteId: string | null
    peerEntryIds: string[]
    // design: IDesign | null;
}

export interface iDesignActions {
    setDesignId: (id: string) => void
    setUserData: (data: Partial<IUserProfile>) => void
    setVoteId: (id: string | null) => void
    setPeerEntryIds: (ids: string[]) => void
    // setDesign: (design: IDesign | null) => void;
    reset: () => void
}

export type iDesignStore = iDesignState & iDesignActions
