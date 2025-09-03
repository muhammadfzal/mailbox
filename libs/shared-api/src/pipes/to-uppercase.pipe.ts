import { PipeTransform, Injectable } from '@nestjs/common'

@Injectable()
export class UppercasePipe implements PipeTransform {
    public transform(value?: string): string {
        return value?.toLocaleLowerCase() || ''
    }
}
