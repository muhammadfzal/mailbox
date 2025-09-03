import { EntriesSortEnumerator } from '../../enums'
// import { EntryList } from '@g42-workspace/shared-graphql';

export interface IEntriesParams {
    limit: number
    page: number
    sort: EntriesSortEnumerator
}

export interface EntryReviewModalProps {
    isOpen: boolean
    onClose: () => void
    // entry: IEntry | null,
    onSubmit: (action: 'approve' | 'decline', comment: string) => void
    isSubmitting?: boolean
}

export interface DesignReviewModalProps {
    isOpen: boolean
    onClose: () => void
    // entry: IDesign | null,
}

export interface EntryCardProps {
    // entry: IEntry;
    castVoteCallback: (id: string) => void
    uncastVoteCallback: (id: string) => void
    isLoading: boolean
}

// export interface EntriesClientProps {
//     serverData: { getAllEntries: EntryList };
//     params: IEntriesParams;
// }
