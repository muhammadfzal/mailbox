export enum RedisKeysEnumerator {
    ENTRY_LIST = 'entry_list',
    EXPIRED_ENTRY_LIST = 'expired_entry_list',
    TEMP_ENTRY_LIST = 'temp_entry_list',
    UPDATE_TIME = 'update_time',
    PROCESSING = 'processing'
}

export enum RedisTimeoutEnumerator {
    ENTRY_LIST = 60 * 60 * 24 * 30, //Time here is in seconds, not milliseconds
    PROCESSING_TIME = 60 * 5 // 5 minutes
}
