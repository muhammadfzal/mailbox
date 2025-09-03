import { IPermission, IRole } from '@g42-workspace/shared'
import { Field, ObjectType } from '@nestjs/graphql'
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm'

import { ENTITY_NAMES } from '../constants'
import { AppRole } from './profile.entity'

@ObjectType()
@Entity(ENTITY_NAMES.PERMISSION)
export class PermissionEntity implements IPermission {
    @Field()
    @PrimaryGeneratedColumn('uuid')
    public id: string

    @Field()
    @Column('varchar', { length: 100, unique: true })
    public name: string

    @Field(() => AppRole)
    @Column({ type: 'enum', enum: AppRole, default: AppRole.USER })
    role: AppRole
}

@ObjectType()
export class PermissionsList {
    @Field()
    public count: number

    @Field(() => [PermissionEntity])
    public items: IPermission[]
}
