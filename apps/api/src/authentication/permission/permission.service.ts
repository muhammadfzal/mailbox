import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import {
    CustomError,
    ErrorMessagesEnumerator,
    getEnumeratorValues,
    getUniqueObjects,
    HttpStatusCodeEnumerator,
    IPermission,
    IRole,
    IUserProfile,
    PermissionsEnumerator,
    PlatformCustomError,
    rolePermissionsMap
} from '@g42-workspace/shared'
import { BaseClass, PermissionEntity } from '@g42-workspace/shared-api'
import { Repository } from 'typeorm'
import { UsersRolesPermissionsService } from '../user-role-permission/user-role-permission.service'

@Injectable()
export class PermissionService extends BaseClass<PermissionEntity> {
    private cachedRolesAndPermissions: Record<string, Record<string, string>> = {}

    public constructor(
        @InjectRepository(PermissionEntity) private readonly permissionRepository: Repository<PermissionEntity>,
        private readonly userRolePermissionService: UsersRolesPermissionsService
    ) {
        super(permissionRepository)
    }

    public async populateDatabaseIfNewPermissionsAreCreatedInPermissionsEnumerator(): Promise<IPermission[]> {
        const allApplicationPermissionsNames: string[] = getEnumeratorValues<PermissionsEnumerator>(PermissionsEnumerator)

        const permissions: IPermission[] = await this.getAllInternal(1, 200)

        const permissionNames: string[] = permissions?.map(({ name }: IPermission) => name)

        const newPermissionsToBeAddedInDB: string[] = allApplicationPermissionsNames.filter((permissionName) => !permissionNames.includes(permissionName))

        if (newPermissionsToBeAddedInDB.length) {
            await this.createPermissionOrPermissions(...newPermissionsToBeAddedInDB)
        }

        return permissions
    }

    // public async populateCache(): Promise<void> {
    // 	const roles: IRole[] = await this.rolePermissionService.getRolesWithPermissions();

    // 	for (const { id, permissions } of roles)
    // 		this.cachedRolesAndPermissions[id] = Object.assign({},
    // 			...permissions.map(
    // 				({ name }: IPermission): Record<string, boolean> => ({ [name]: true })
    // 			)
    // 		);
    // }

    public async createPermissionOrPermissions(...permissions: string[]): Promise<IPermission[] | PlatformCustomError> {
        const permissionObjects: IPermission[] = permissions.map((permission) => ({ name: permission }))

        return await this.permissionRepository.save(this.permissionRepository.create(permissionObjects))
    }

    public async getPermissionsByIds(ids: string[]): Promise<IPermission[]> {
        return this.permissionRepository.findByIds(ids)
    }

    // public async getPermissionsByUserId(id: string): Promise<IPermission[] | PlatformCustomError> {
    // 	const userDetails: IUserProfile | PlatformCustomError = await this.userRolePermissionService.getUserWithRolesAndPermissions(id);

    // 	if (userDetails instanceof PlatformCustomError)
    // 		return userDetails;

    // 	if (!userDetails)
    // 		throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.USER_NOT_FOUND);

    // 	if (!userDetails.role)
    // 		return [];

    // 	const permissions: IPermission[] = userDetails.role.reduce((previousValue: IPermission[], currentValue: IRole) => {
    // 		return [...previousValue, ...currentValue.permissions]
    // 	}, []);

    // 	return getUniqueObjects<IPermission>(permissions, 'id');
    // }

    public async hasPermissions(permissions: string[], rolesNames: string[]): Promise<boolean> {
        if (!rolesNames?.length) {
            return false
        }

        const userAllPermissions: Set<string> = new Set<string>()

        for (const roleName of rolesNames) {
            const currentPermissions: string[] = rolePermissionsMap[roleName]
            currentPermissions.forEach(userAllPermissions.add, userAllPermissions)
        }

        for (const permission of permissions) if (userAllPermissions.has(permission)) return true

        return false
    }
}
