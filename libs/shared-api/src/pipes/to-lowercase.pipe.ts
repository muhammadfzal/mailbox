import { KeyValuePair, objectPropertiesToLowercase } from '@g42-workspace/shared'
import { Injectable, PipeTransform } from '@nestjs/common'

@Injectable()
export class LowercasePipe implements PipeTransform {
    public transform(value?: string | KeyValuePair): string | KeyValuePair {
        if (!value) return ''

        return typeof value === 'string' ? value.toLocaleLowerCase() : objectPropertiesToLowercase(value)
    }
}
