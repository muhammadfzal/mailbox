/* eslint-disable max-len */
import { CookieNameEnumerator, NotificationTypeEnumerator } from '../enums'

export const NOT_APPLICABLE = 'NA'

export const CHECKOUT_SESSION_EXPIRY = 900000

export const DEV_PASSWORD = '4321@123',
    PAGINATION_MAX_LIMIT = 200,
    DAY_IN_MILLISECONDS = 86400000,
    DEFAULT_PAGE = 1,
    DEFAULT_PAGE_SIZE_LIMIT = 21,
    TABLET_PAGE_SIZE_LIMIT = 10,
    MOBILE_PAGE_SIZE_LIMIT = 5,
    MINIMUM_PAGE_SIZE_LIMIT = 10,
    MAX_PAGE_SIZE_LIMIT = 200,
    PAGINATION_MAX_LIMIT_ERROR = `Records per page limit exceeds the maximum allowed limit of ${MAX_PAGE_SIZE_LIMIT}`,
    PERMISSIONS_METADATA_KEY = 'permissions',
    DEFAULT_READ_PERMISSIONS_METADATA_KEY = 'read_permissions',
    DEFAULT_DELETE_PERMISSIONS_METADATA_KEY = 'delete_permissions',
    FIELDS_PERMISSIONS_METADATA_KEY = 'field_permissions',
    SALT_ROUNDS = 86400000,
    PASSWORD_CONFIGURATION = {
        MINIMUM_LENGTH: 8,
        MAXIMUM_LENGTH: 16
    },
    GLOBAL_API_PREFIX = 'graphql',
    WEBOOK_API_PREFIX = 'webhooks',
    JWT_CONFIG = {
        FORGOT_PASSWORD_LINK_EXPIRY: '10800s'
    },
    SLEEP = (milliseconds: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, milliseconds)),
    COOKIE_EXPIRATION_TIMES: Record<CookieNameEnumerator, number> = {
        [CookieNameEnumerator.ACCESS_TOKEN]: 6 * 60 * 60 * 1000, // 12*60 minutes
        [CookieNameEnumerator.REFRESH_TOKEN]: 24 * 60 * 60 * 1000, // 24 hours
        [CookieNameEnumerator.TEMP_TOKEN]: 1000 * 60 * 60 * 6 // 1 hour
    },
    SAND_GRID_TEMPLATES: Record<NotificationTypeEnumerator, string> = {
        [NotificationTypeEnumerator.SIGNUP_CONFIRMATION]: 'd-52229d7b0e3949689832b07bb04c8bd8',
        [NotificationTypeEnumerator.ENTRY_SUBMISSION]: 'd-8340d0e830fd4233aa5508c1fe2963b6',
        // [NotificationTypeEnumerator.VOTE_REMINDER]: 'd-b0881ff4424049a58951874ef2ca0dee',
        [NotificationTypeEnumerator.SUBMISSION_APPROVED]: 'd-81d217ce9a414d66b8882ee1cfd128fe',
        [NotificationTypeEnumerator.SUBMISSION_REJECTED]: 'd-a71574a5b2c14317ab7e7e92bab1b4ad',
        [NotificationTypeEnumerator.INCOMPLETE_SUBMISSION]: 'd-742ad69a886740d99c2f0e0d0c1a9ca6',
        // [NotificationTypeEnumerator.VOTING_SUMMARY]: 'd-acd48840c5a8447d87fad0dc0786935f',
        // [NotificationTypeEnumerator.COMPETITION_RESULTS]: 'd-839888b219484695ba3f05bd103f8ad7',
        [NotificationTypeEnumerator.WINNER_ANNOUNCEMENT]: 'd-2432c9afcd224b199432062a13e21ae4',
        [NotificationTypeEnumerator.APPRECIATION_EMAIL]: 'd-4c757844fd1244d8b4b4eaa89ed0536a'
    }
