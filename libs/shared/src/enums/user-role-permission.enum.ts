export enum PermissionsEnumerator {
    CREATE_USER = 'create_user',
    ADD_ITEM = 'add_item',
    ADD_ITEMS = 'add_items',
    ASSIGN_ROLE_TO_USER = 'assign_role_to_user',
    UPDATE_USER = 'update_user',
    DELETE_USER = 'delete_user',
    GET_ALL_USERS = 'get_all_users',
    GET_ALL_ENTRIES = 'get_all_entries',
    GET_USER = 'get_user',
    ANALYTICS = 'analytics',
    // New Permissions below
    SELF_UPDATE_USER = 'self_update_user',
    SELF_DELETE_USER = 'self_delete_user',

    // ENTRY PERMISSIONS
    GENERATE_DESIGN = 'generate_design',
    REGISTER_ENTRY = 'register_entry',
    APPROVE_ENTRY = 'approve_entry',
    DISAPPROVE_ENTRY = 'disapprove_entry',
    CUSTOMER_VOTE = 'customer_vote',

    JUDGE_VOTE = 'judge_vote',
    TEAM_VOTE = 'team_vote'
}

export enum UserTypeEnumerator {
    CUSTOMER = 'customer',
    ADMIN = 'admin',
    JUDGE = 'judge'
}

export const rolePermissionsMap: Record<UserTypeEnumerator, PermissionsEnumerator[]> = {
    [UserTypeEnumerator.ADMIN]: [
        PermissionsEnumerator.CREATE_USER,
        PermissionsEnumerator.ASSIGN_ROLE_TO_USER,
        PermissionsEnumerator.UPDATE_USER,
        PermissionsEnumerator.DELETE_USER,
        PermissionsEnumerator.GET_ALL_USERS,
        PermissionsEnumerator.GET_USER,
        PermissionsEnumerator.ADD_ITEM,
        PermissionsEnumerator.ADD_ITEMS,
        PermissionsEnumerator.APPROVE_ENTRY,
        PermissionsEnumerator.DISAPPROVE_ENTRY,
        PermissionsEnumerator.TEAM_VOTE,
        PermissionsEnumerator.GET_ALL_ENTRIES,
        PermissionsEnumerator.SELF_DELETE_USER,
        PermissionsEnumerator.SELF_UPDATE_USER,
        PermissionsEnumerator.REGISTER_ENTRY,
        PermissionsEnumerator.GENERATE_DESIGN,
        PermissionsEnumerator.CUSTOMER_VOTE,
        PermissionsEnumerator.ANALYTICS
    ],
    [UserTypeEnumerator.CUSTOMER]: [
        PermissionsEnumerator.ADD_ITEM,
        PermissionsEnumerator.ADD_ITEMS,
        PermissionsEnumerator.SELF_UPDATE_USER,
        PermissionsEnumerator.GENERATE_DESIGN,
        PermissionsEnumerator.REGISTER_ENTRY,
        PermissionsEnumerator.CUSTOMER_VOTE,
        PermissionsEnumerator.SELF_DELETE_USER
    ],
    [UserTypeEnumerator.JUDGE]: [
        PermissionsEnumerator.JUDGE_VOTE,
        PermissionsEnumerator.GET_ALL_ENTRIES,
        PermissionsEnumerator.GENERATE_DESIGN,
        PermissionsEnumerator.REGISTER_ENTRY,
        PermissionsEnumerator.SELF_UPDATE_USER,
        PermissionsEnumerator.SELF_DELETE_USER
    ]
}
