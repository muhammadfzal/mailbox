export enum NotificationTypeEnumerator {
    SIGNUP_CONFIRMATION = 'SIGNUP_CONFIRMATION',
    ENTRY_SUBMISSION = 'ENTRY_SUBMISSION',
    // VOTE_REMINDER = 'VOTE_REMINDER',
    SUBMISSION_APPROVED = 'SUBMISSION_APPROVED',
    SUBMISSION_REJECTED = 'SUBMISSION_REJECTED',
    INCOMPLETE_SUBMISSION = 'INCOMPLETE_SUBMISSION',
    // VOTING_SUMMARY = 'VOTING_SUMMARY',
    // COMPETITION_RESULTS = 'COMPETITION_RESULTS',
    WINNER_ANNOUNCEMENT = 'WINNER_ANNOUNCEMENT',
    APPRECIATION_EMAIL = 'APPRECIATION_EMAIL'
}

export interface INotificationData {
    // Common fields used across multiple templates
    name: string // Used for designerName, voterName, participantName etc.
    link?: string // Generic link (confirmationLink, voteLink, submissionLink etc.)
    secondaryLink?: string // Generic link (confirmationLink, voteLink, submissionLink etc.)
    deadline?: string // Used for submissionDeadline, resubmissionDeadline etc.
    date?: string // Generic date field (winnersDate, ceremonyDate etc.)

    // Type-specific fields
    title?: string // designTitle, awardCategory etc.
    category?: string
    reason?: string // rejectionReason
    instructions?: string // resubmissionInstructions
    totalCount?: number // totalVotes, totalParticipants
    count?: number // voteCount
    winner?: {
        name: string
        title: string
        description?: string
    }
    finalists?: Array<{
        name: string
        title: string
    }>
    items?: Array<{
        title?: string
        name?: string
        count?: number
    }>
}
