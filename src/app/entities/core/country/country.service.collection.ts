
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Country } from '.';
import { Province, ProvinceBuilder } from '../province';


@Injectable({ providedIn: 'root' })
export class CountryServiceCollection extends ServiceCollection<Country> implements IServiceCollection<Country> {

  constructor() {
    super(inject(API_Operation<Country>));
  }

  //#region CollectionMethods

  CollectionOfProvince(country_id: number, province: Province = ProvinceBuilder.BuildSeekInstance()): Observable<Province[]> {
    return super.CollectionOf<Province>(new Country(country_id), province);
  }

	//#endregion
}
