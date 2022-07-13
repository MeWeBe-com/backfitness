import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
  name: 'times'
})
export class TimesPipe implements PipeTransform {

  transform(value: any, ...args: unknown[]): unknown {
    return value.split(' ')[1].split(':')[0]+ ':'+ value.split(' ')[1].split(':')[1];
  }

}
