import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
  name: 'dates'
})
export class DatesPipe implements PipeTransform {

  transform(value: any, ...args: unknown[]): unknown {
    return moment(value).format('DD/MM/YYYY');
  }

}
