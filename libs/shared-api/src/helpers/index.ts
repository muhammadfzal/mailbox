import { HttpService } from '@nestjs/axios'
import { ConfigService } from '@nestjs/config'
import { Logger } from '@nestjs/common'
import { AxiosResponse } from 'axios'

/**
 * Checks whether the captcha is valid or not.
 * @param {string} captcha The input captcha.
 * @returns {Promise<boolean>} A Promise that resolves to a boolean value indicating whether the captcha is valid or not.
 */
export async function validateCaptcha(captcha: string): Promise<boolean> {
    try {
        const configService = new ConfigService()

        const postData = `secret=${configService.get('CAPTCHA_SECRET_KEY')}&response=${captcha}`

        const captchaUrl = `${configService.get('CAPTCHA_URL')}/siteverify`

        const httpService = new HttpService()

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const response: AxiosResponse<any> | undefined = await httpService.post(captchaUrl, postData).toPromise()

        if (!response) return false

        const responseData = response.data

        if (!responseData) return false

        const isHuman = responseData.success

        if (!isHuman) return false

        return true
    } catch (error) {
        Logger.log('Error verifying reCAPTCHA catch: ', error)

        return false
    }
}

export function getAllowedOrigins(nodeEnv: string): string[] {
    switch (nodeEnv) {
        case 'production':
            return ['https://helmetverse.ai', 'https://www.helmetverse.ai']
        case 'test':
            return ['https://staging.helmetverse.ai', 'https://www.staging.helmetverse.ai']
        case 'development':
        default:
            return ['http://localhost:4200', 'https://dev.helmetverse.ai', 'https://www.dev.helmetverse.ai']
    }
}
