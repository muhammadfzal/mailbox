import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm'
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql'
// import {  TeamEntity } from './team.entity';
import { Account } from './account.entity'

export enum AppRole {
    ADMIN = 'admin',
    MODERATOR = 'moderator',
    USER = 'user',
    BUYER = 'buyer',
    CREATOR = 'creator'
}

export enum ProviderTypeEnumerator {
    GOOGLE = 'google',
    GITHUB = 'github',
    FACEBOOK = 'facebook',
    LINKEDIN = 'linkedin',
    APPLE = 'apple',
    SUPABASE = 'supabase'
}

registerEnumType(ProviderTypeEnumerator, {
    name: 'ProviderTypeEnumerator'
})

registerEnumType(AppRole, {
    name: 'AppRole'
})

@ObjectType()
@Entity('profiles')
export class ProfileEntity {
    @Field(() => ID)
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Field()
    @Column('varchar')
    email: string

    @Field({ nullable: true })
    @Column({ nullable: true })
    full_name?: string

    @Field(() => AppRole)
    @Column({ type: 'enum', enum: AppRole, default: AppRole.USER })
    role: AppRole

    @Field()
    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date

    @Field()
    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date

    @Field({ nullable: true })
    @Column({ nullable: true })
    avatar_url?: string

    @Field({ nullable: true })
    @Column({ type: 'uuid', nullable: true })
    account_id?: string

    @ManyToOne(() => Account, (account) => account.profiles, { nullable: true })
    @JoinColumn({ name: 'account_id' })
    account?: Account
}
