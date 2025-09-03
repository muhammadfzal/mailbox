import { CustomDecorator, SetMetadata } from '@nestjs/common'
import { PERMISSIONS_METADATA_KEY } from '../../constants'

export const AssignPermissions = (...permissions: string[]): CustomDecorator<string> => SetMetadata(PERMISSIONS_METADATA_KEY, permissions)
