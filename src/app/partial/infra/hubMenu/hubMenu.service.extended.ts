import { map } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { HubMenu } from '../../../entities/infra/hubMenu';
import { HubMenuService } from '../../../entities/infra/hubMenu/hubMenu.service';


export class HubMenuServiceExtended extends HubMenuService {

  LoadAddMenu(schema: string, name: string) {
    let url = `/infra/hubMenu/loadAddMenu/${schema}/${name}`;
    console.log("Load menu url : ", url);
    let resultList$ = this.api_operation.GetByUrl<HubMenu>(url).pipe(
      map(i => i.data)
    );

    return resultList$;
  }
}