import {
    CustomError,
    DEFAULT_PAGE,
    DEFAULT_PAGE_SIZE_LIMIT,
    HttpStatusCodeEnumerator,
    IItemsWithCount,
    KeyValuePair,
    MAX_PAGE_SIZE_LIMIT,
    PAGINATION_MAX_LIMIT_ERROR,
    PlatformCustomError
} from '@g42-workspace/shared'
import { DeepPartial, FindOptionsOrder, FindOptionsRelations, FindOptionsSelect, FindOptionsWhere, In, ObjectLiteral, Repository } from 'typeorm'
import { FindEntity, FindWhereEntity } from './types'

export type SortOrder = Record<string, 'ASC' | 'DESC' | 1 | -1>

/**
 * justification for casting with 'any': https://github.com/typeorm/typeorm/issues/2904
 */
export class BaseClass<T extends ObjectLiteral> {
    public constructor(private readonly repository: Repository<T>) {}

    /**
     * This method creates a new entity object or updates if item already exist
     * @param newItem incoming object
     * @returns newly created object
     */

    public async add(newItem: DeepPartial<T>): Promise<T> {
        return await this.repository.save(this.repository.create(newItem)).catch((error) => {
            console.log(error)
            throw error
        })
    }

    /**
     * This method creates a new entity items or updates if items already exist
     * @param {DeepPartial<T>[]} newItems incoming entity items
     * @returns newly created or updated entity items
     */
    public async addMany(newItems: DeepPartial<T>[]): Promise<T[]> {
        return await this.repository.save(newItems.map((item) => this.repository.create(item))).catch((error) => {
            console.log(error)
            throw error
        })
    }

    /**
     * This method check if an entity exists in the db
     * @param {FindOptionsWhere<T> | FindOptionsWhere<T>[]} searchOptions find options to check for existence
     * @returns boolean
     */
    public async exists(searchOptions: FindOptionsWhere<T> | FindOptionsWhere<T>[]): Promise<boolean> {
        return await this.repository.exists({ where: searchOptions }).catch((error) => {
            console.log(error)
            throw error
        })
    }

    /**
     * updates an existing object
     * @param id
     * @param updateObject
     */
    public async update(id: string, updateObject: DeepPartial<T>): Promise<T> {
        // doing save instead of update to cater bridge entities as well i.e. update doesn't save entity object within entity (e.g. users in object of behaviour type)
        return await this.repository.save(this.repository.create({ id, ...updateObject })).catch((error) => {
            console.log(error)
            throw error
        })
    }

    /**
     * Deletes a given entity by id only.
     * @param {string} id id of the item to be deleted.
     * @returns boolean. 'true' if the item has been deleted. Else the error
     */
    public async delete(id: string): Promise<boolean> {
        const item = await this.getById(id)

        if (!item) throw CustomError(HttpStatusCodeEnumerator.NOT_FOUND)

        return await this.repository
            .delete(id)
            .then(() => true)
            .catch((error) => {
                console.log(error)
                throw error
            })
    }

    /**
     * Get the item from the repository by id
     * @param {string} id id of the item
     * @param {FindEntity<T>} select {optional} specific properties to select, else all properties are returned.
     * `{
     *   property1: true,
     *   property2: {
     *      nestedProperty1: true
     *   }
     * }`
     * @param {FindEntity<T>} relations {optional} tables to join, an object of type, e.g
     * `{
     *   table1: true,
     *   table2: {
     *      table3: true
     *   }
     * }`
     * @param {boolean | number} cache pass the milliseconds if cache for this is needed
     * @returns the item which matches the condition else returns an error
     */
    public async getById(id: string, select: FindEntity<T> = {}, relations: FindEntity<T> = {}, cache: boolean | number = false): Promise<T> {
        // not using `findOneBy` because it does not give the capability to do nested joins and select specific fields

        const item: T | null = await this.repository
            .findOne({
                where: {
                    ['id' as T['id']]: id
                } as FindOptionsWhere<T>,
                select: select as FindOptionsSelect<T>,
                relations: relations as FindOptionsRelations<T>,
                cache
            })
            .catch((error) => {
                console.log(error)
                throw error
            })

        if (!item) throw CustomError(HttpStatusCodeEnumerator.NOT_FOUND)

        return item
    }

    /**
     * Get the item from the repository by the where condition given
     * @param {FindWhereEntity<T> | FindWhereEntity<T>[]} filterCondition an object which has the filters to get the data from database.
     * Can contain typeorm utilities e.g 'Like' 'ILike' 'MoreThan' etc.
     * If array is given, then typeorm queries considers it and OR condition. Else its an AND condition of the properties given in the object
     * `{
     id: '1',
     age: MoreThan(23)
     * }`
     * @param {FindEntity<T>} select {optional} specific properties to select, else all properties are returned.
     * `{
     *      property1: true,
     *      property2: {
     *      nestedProperty1: true
     *   }
     * }`
     * @param {FindEntity<T>} relations {optional} tables to join, an object of type, e.g
     * `{
     *   table1: true,
     *   table2: {
     *      table3: true
     *   }
     * }`
     * @param {boolean | number} cache pass the milliseconds if cache for this is needed
     * @param sortBy
     * @returns the item which matches the condition else returns an error
     */
    public async get(
        filterCondition: FindWhereEntity<T> | FindWhereEntity<T>[],
        select: FindEntity<T> = {},
        relations: FindEntity<T> = {},
        cache: boolean | number = false,
        sortBy: SortOrder = {}
    ): Promise<T | PlatformCustomError> {
        const item: T | null = await this.repository
            .findOne({
                where: filterCondition as FindOptionsWhere<T>,
                order: sortBy as FindOptionsOrder<T>,
                select: select as FindOptionsSelect<T>,
                relations: relations as FindOptionsRelations<T>,
                cache
            })
            .catch((error) => {
                console.log(error)
                throw error
            })

        if (!item) return CustomError(HttpStatusCodeEnumerator.NOT_FOUND)

        return item
    }

    public async getRaw(
        filterCondition: FindWhereEntity<T> | FindWhereEntity<T>[],
        select: FindEntity<T> = {},
        relations: FindEntity<T> = {},
        cache: boolean | number = false,
        sortBy: SortOrder = {}
    ): Promise<T | PlatformCustomError | null> {
        return await this.repository
            .findOne({
                where: filterCondition as FindOptionsWhere<T>,
                order: sortBy as FindOptionsOrder<T>,
                select: select as FindOptionsSelect<T>,
                relations: relations as FindOptionsRelations<T>,
                cache
            })
            .catch((error) => {
                console.log(error)
                throw error
            })
    }

    /**
     * Get all the items from the db, else fail.
     * @param {string[]} itemIds ids of all the items to be found
     * @param {FindEntity<T>} select {optional} specific properties to select, else all properties are returned.
     * `{
     *      property1: true,
     *      property2: {
     *      nestedProperty1: true
     *   }
     * }`
     * @param {FindEntity<T>} relations {optional} tables to join, an object of type, e.g
     * `{
     *   table1: true,
     *   table2: {
     *      table3: true
     *   }
     * }`
     * @param limit
     * @returns the items which are exactly of items needed, else throw an error
     */
    public async getAllParticularItems(itemIds: string[], select: FindEntity<T> = {}, relations: FindEntity<T> = {}, limit?: number): Promise<T[]> {
        const foundItems: T[] = await this.getAllRaw({ id: In(itemIds) }, undefined, select, relations, undefined, limit)

        if (foundItems.length !== itemIds.length)
            throw CustomError(
                HttpStatusCodeEnumerator.NOT_FOUND,
                `Ids ${itemIds.filter((id) => !foundItems.find((item) => item['id'] === id)).join()} not found!`
            )

        return foundItems
    }

    /**
     * Gets all the items matching the criteria from the repository without page limit. For only internal use and child services.
     * @param {FindWhereEntity<T> | FindWhereEntity<T>[]} filterCondition an object which has the filters to get the data from database.
     * Can contain typeorm utilities e.g 'Like' 'ILike' 'MoreThan' etc.
     * If array is given, then typeorm queries considers it and OR condition. Else its an AND condition of the properties given in the object
     * `{
     id: '1',
     age: MoreThan(23)
     * }`
     * @param {SortOrder} sortBy sort properties by asc or desc
     * @param {FindEntity<T>} select {optional} specific properties to select, else all properties are returned.
     * `{
     *      property1: true,
     *      property2: {
     *      nestedProperty1: true
     *   }
     * }`
     * @param {FindEntity<T>} relations {optional} tables to join, an object of type, e.g
     * `{
     *   table1: true,
     *   table2: {
     *      table3: true
     *   }
     * }`
     * @param {boolean | number} cache pass the milliseconds if cache for this is needed
     * @param limit
     * @returns all the items matching the criteria
     */
    public async getAllRaw(
        filterCondition: FindWhereEntity<T> | FindWhereEntity<T>[] = {},
        sortBy: SortOrder = {},
        select: FindEntity<T> = {},
        relations: FindEntity<T> = {},
        cache: boolean | number = false,
        limit?: number
    ): Promise<T[]> {
        try {
            return await this.repository.find({
                where: filterCondition as FindOptionsWhere<T>,
                order: sortBy as FindOptionsOrder<T>,
                select: select as FindOptionsSelect<T>,
                relations: relations as FindOptionsRelations<T>,
                cache,
                take: limit
            })
        } catch (error) {
            throw CustomError(HttpStatusCodeEnumerator.NOT_ACCEPTABLE, (error as KeyValuePair).toString())
        }
    }

    /**
     * Gets all the items matching the criteria from the repository.
     * Alongside get the total count of items matching the specific criteria
     * @param {number} page the page to get
     * @param {number} pageSize items to get per page. max is set by constant MAX_PAGE_SIZE_LIMIT
     * @param {FindWhereEntity<T> | FindWhereEntity<T>[]} filterCondition an object which has the filters to get the data from database.
     * Can contain typeorm utilities e.g 'Like' 'ILike' 'MoreThan' etc.
     * If array is given, then typeorm queries considers it and OR condition. Else its an AND condition of the properties given in the object
     * `{
     id: '1',
     age: MoreThan(23)
     * }`
     * @param {SortOrder} sortBy sort properties by asc or desc
     * @param {FindEntity<T>} select {optional} specific properties to select, else all properties are returned.
     * `{
     *      property1: true,
     *      property2: {
     *      nestedProperty1: true
     *   }
     * }`
     * @param {FindEntity<T>} relations {optional} tables to join, an object of type, e.g
     * `{
     *   table1: true,
     *   table2: {
     *      table3: true
     *   }
     * }`
     * @param {boolean | number} cache pass the milliseconds if cache for this is needed
     * @returns all the items matching the criteria
     */
    public async getAllAndCount(
        page: number = DEFAULT_PAGE,
        pageSize: number = DEFAULT_PAGE_SIZE_LIMIT,
        filterCondition: FindWhereEntity<T> | FindWhereEntity<T>[] = {},
        sortBy: SortOrder = {},
        select: FindEntity<T> = {},
        relations: FindEntity<T> = {},
        cache: boolean | number = false
    ): Promise<IItemsWithCount<T>> {
        if (page < 1) throw CustomError(HttpStatusCodeEnumerator.NOT_ACCEPTABLE)

        if (pageSize > MAX_PAGE_SIZE_LIMIT) throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, PAGINATION_MAX_LIMIT_ERROR)

        try {
            return await this.repository
                .findAndCount({
                    take: pageSize,
                    skip: pageSize * (page - 1),
                    where: filterCondition as FindOptionsWhere<T>,
                    order: sortBy as FindOptionsOrder<T>,
                    select: select as FindOptionsSelect<T>,
                    relations: relations as FindOptionsRelations<T>,
                    cache
                })
                .then(
                    ([items, count]): IItemsWithCount<T> => ({
                        count,
                        items,
                        page,
                        pageSize
                    })
                )
        } catch (error) {
            throw CustomError(HttpStatusCodeEnumerator.NOT_ACCEPTABLE, (error as KeyValuePair).toString())
        }
    }

    public async getAllInternal(
        page = 1,
        limit = 20,
        filterCondition: FindWhereEntity<T> | FindWhereEntity<T>[] = {},
        relations: FindEntity<T> = {}
    ): Promise<T[]> {
        return await this.repository.find({
            where: filterCondition as FindOptionsWhere<T>,
            take: limit,
            skip: limit * (page - 1),
            relations: relations as FindOptionsRelations<T>
        })
    }

    public async count(filterCondition: FindWhereEntity<T> | FindWhereEntity<T>[] = {}): Promise<number> {
        return await this.repository.count({
            where: filterCondition as FindOptionsWhere<T>
        })
    }
}
