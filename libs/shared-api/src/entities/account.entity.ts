import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm'
import { ObjectType, Field, ID } from '@nestjs/graphql'
import { ENTITY_NAMES } from '../constants'
import { ProfileEntity } from './profile.entity'

@ObjectType()
@Entity(ENTITY_NAMES.ACCOUNTS)
export class Account {
    @Field(() => ID)
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Field()
    @Column()
    name: string

    @Field()
    @Column({ default: 'free' })
    plan_type: string

    @Field()
    @Column({ type: 'int', default: 10 })
    seat_limit: number

    @OneToMany(() => ProfileEntity, (profile) => profile.account)
    profiles: ProfileEntity[]

    @Field()
    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date

    @Field()
    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date
}
