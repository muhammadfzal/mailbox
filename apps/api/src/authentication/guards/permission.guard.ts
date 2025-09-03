// import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
// import { Reflector } from '@nestjs/core';
// import { GqlExecutionContext } from '@nestjs/graphql';
// import { HttpStatusCodeEnumerator, ISignToken } from '@g42-workspace/shared';
// import { TokenService } from '../token.service';
// import { PermissionService } from '../permission/permission.service';
// import { rootUserDetails } from '../../../environments/environment';
// import { PERMISSIONS_METADATA_KEY } from '../../constants';
//
// /**
//  * This is not required, i have added it's functionality within the main guard, just pass like this
//  *     @AssignPermissions(PermissionsEnumerator.CREATE_USER)
//  *     @UseGuards(AuthenticationGuard)
//  * **/
//
// @Injectable()
// export class PermissionsGuard implements CanActivate {
// 	public constructor(
// 		private readonly tokenService: TokenService,
// 		private readonly permissionsService: PermissionService,
// 		private reflector: Reflector
// 	) { }
//
// 	public async canActivate(executionContext: ExecutionContext): Promise<boolean> {
// 		const authorizationHeader: string = GqlExecutionContext.create(executionContext).getContext().req.headers.authorization,
// 			[, token]: string[] = authorizationHeader.split(' '),
//
// 			{ id: userId, email }: ISignToken = this.tokenService.decodeToken(token),
// 			requiredPermissions: string[] = this.reflector.getAllAndOverride<string[]>(
// 				PERMISSIONS_METADATA_KEY,
// 				[executionContext.getHandler(), executionContext.getClass()]
// 			);
//
// 		if (email === rootUserDetails.email)
// 			return true;
// 		else if (!requiredPermissions.length)
// 			return true;
//
// 		const hasPermissions = await this.permissionsService.hasPermissions(userId, requiredPermissions);
//
// 		if (!hasPermissions) {
// 			console.error(HttpStatusCodeEnumerator.FORBIDDEN);
//
// 			return false;
// 		}
//
// 		return true;
// 	}
// }
