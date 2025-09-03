import { FindOperator, ObjectLiteral } from 'typeorm'

/**
 * Object type to give conditions to typeorm database.
 * Example: Entity is 
 * `{ 
        id, 
        name, 
        age, 
        city
 *  }`
 * Example: if you have to get the selected fields data from `user`
 * `{
        id: true,
        age: true
 * }`
 * Example: if you have to get the data from `user` table and want it joined to the `user_roles`
 * `{
        id: true,
        user_roles: {
            id: true
            role_name: true
        }
 * }`
 */
export type FindEntity<T extends ObjectLiteral> = {
    [x: string]: boolean | FindEntity<T>
}

/**
 * Object type to give conditions to typeorm database.
 * Example: Entity is 
 * `{ 
        id, 
        name, 
        age, 
        city
 *  }`
 * Example: if you have to get the selected fields data from `user`
 * `{
        id: '1',
        age: MoreThan(23) // MoreThan is a typeorm utility
 * }`
 */
export type FindWhereEntity<T extends ObjectLiteral> = {
    [x: string]: boolean | string | number | Date | FindOperator<string | number | Date | boolean> | FindWhereEntity<T>
}
