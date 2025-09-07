
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Province } from '.';
import { City, CityBuilder } from '../city';


@Injectable({ providedIn: 'root' })
export class ProvinceServiceCollection extends ServiceCollection<Province> implements IServiceCollection<Province> {

  constructor() {
    super(inject(API_Operation<Province>));
  }

  //#region CollectionMethods

  CollectionOfCity(province_id: number, city: City = CityBuilder.BuildSeekInstance()): Observable<City[]> {
    return super.CollectionOf<City>(new Province(province_id), city);
  }

	//#endregion
}
