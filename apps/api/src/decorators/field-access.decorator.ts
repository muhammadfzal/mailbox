import { UserTypeEnumerator } from '@g42-workspace/shared'

/**
 * Both of the decorators below requires the entity to be on the first index, and the context on the second index
 * **/

export function adminOrUserGuard() {
    return function (_target: any, _propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value
        descriptor.value = async function (this: any, ...args: any[]) {
            if (args[1]?.user?.roles?.includes(UserTypeEnumerator.ADMIN) || args[0].id === args[1]?.user?.id) return await originalMethod.apply(this, args)

            return null
        }
    }
}

export function adminOnlyGuard() {
    return function (_target: any, _propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value
        descriptor.value = async function (this: any, ...args: any[]) {
            if (args[1]?.user?.roles?.includes(UserTypeEnumerator.ADMIN)) return await originalMethod.apply(this, args)

            return null
        }
    }
}
