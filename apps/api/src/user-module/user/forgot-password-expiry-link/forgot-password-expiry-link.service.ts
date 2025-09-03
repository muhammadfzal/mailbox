// import { Repository } from 'typeorm';
// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { CustomCatchErrorFn, PlatformCustomError, HttpStatusCodeEnumerator, IExpiryLink } from '@g42-workspace/shared';
// import { BaseClass } from '@g42-workspace/shared-api';
//
// @Injectable()
// export class ForgotPasswordExpiryLinkService extends BaseClass<ForgotPasswordExpiryLink> {
// 	public constructor(
// 		@InjectRepository(ForgotPasswordExpiryLink) private readonly forgotExpiryLinksRepository: Repository<ForgotPasswordExpiryLink>
// 	) {
// 		super(forgotExpiryLinksRepository);
// 	}
//
// 	public async addExpiryToken(expiryToken: IExpiryLink): Promise<boolean> {
// 		return await this.add(expiryToken)
// 			.then(() => true)
// 			.catch(() => false);
// 	}
//
// 	public async getExpiryToken(token: string, userId: string): Promise<IExpiryLink | PlatformCustomError> {
// 		return await this.getBy([{
// 			forgot_password_link: token,
// 			user_id: userId,
// 			is_used: false
// 		}])
// 			.catch(CustomCatchErrorFn(HttpStatusCodeEnumerator.BAD_REQUEST));
// 	}
//
// 	public async markExpiryTokenAsUsed(expiryToken: IExpiryLink): Promise<boolean | PlatformCustomError> {
// 		return await this.update(
// 			expiryToken.id,
// 			{ ...expiryToken, is_used: true }
// 		)
// 			.catch(CustomCatchErrorFn(HttpStatusCodeEnumerator.BAD_REQUEST));
// 	}
// }
