// import { SmtpOptions } from 'nodemailer-smtp-transport';
// import { createTransport } from 'nodemailer';
// import { Options as MailOptions } from 'nodemailer/lib/mailer';
// import { renderFile } from 'ejs';
//
// import { emailCredentials } from '../../environments/environment';
// import { APP_NAME, FORGOT_PASSWORD_EMAIL_TITLE } from '../constants';
//
// export async function sendEmail(email: string, filepath: string, args: Record<string, string>, subject: string): Promise<boolean> {
// 	const { host, port, password, username } = emailCredentials;
//
// 	const transporter = createTransport(
// 		{
// 			secureConnection: false,
// 			host,
// 			port,
// 			auth: {
// 				user: username,
// 				pass: password
// 			}
// 		} as SmtpOptions
// 	);
//
// 	const renderedData: string = await renderFile(__dirname + filepath, args),
// 		mailOptions: MailOptions = {
// 			from: FORGOT_PASSWORD_EMAIL_TITLE + ' <' + username + '>',
// 			to: email,
// 			subject: APP_NAME + ' - ' + subject,
// 			html: renderedData
// 		};
//
// 	return await transporter.sendMail(mailOptions)
// 		.then(() => {
// 			transporter.close();
//
// 			return !!renderedData;
// 		});
// }
