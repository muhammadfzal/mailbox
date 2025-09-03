import { KeyValuePair, removeWhiteSpaceFromAllProperties } from '@g42-workspace/shared'
import { Injectable, PipeTransform } from '@nestjs/common'

@Injectable()
export class RemoveWhiteSpacesFromObjectPipe implements PipeTransform {
    public transform(object: KeyValuePair): KeyValuePair {
        return removeWhiteSpaceFromAllProperties(object)
    }
}
