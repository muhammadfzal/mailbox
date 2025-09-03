export enum UserSearchCriteriaEnumerator {
    FIRST_NAME = 'first_name',
    LAST_NAME = 'last_name',
    EMAIL = 'email',
    MOBILE = 'mobile',
    CNIC_NUMBER = 'cnic_number'
}

export const UserSearchCriteriaLevel = {
    first_name: { level: 0, base: '' },
    last_name: { level: 0, base: '' },
    email: { level: 0, base: '' },
    mobile: { level: 0, base: '' },
    cnic_number: { level: 0, base: '' }
}
