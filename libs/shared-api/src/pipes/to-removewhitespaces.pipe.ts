import { PipeTransform, Injectable } from '@nestjs/common'

@Injectable()
export class RemoveWhiteSpacesPipe implements PipeTransform {
    public transform(value?: string): string {
        return value?.replace(/\s+/g, '') || ''
    }
}
