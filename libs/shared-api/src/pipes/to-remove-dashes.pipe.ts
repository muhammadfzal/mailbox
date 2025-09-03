import { PipeTransform, Injectable } from '@nestjs/common'

@Injectable()
export class RemoveDashesPipe implements PipeTransform {
    public transform(value?: string): string {
        return value?.replace(/\D/g, '') || ''
    }
}
