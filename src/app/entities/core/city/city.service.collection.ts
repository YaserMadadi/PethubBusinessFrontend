
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { City } from '.';
import { Business, BusinessBuilder } from '../business';
import { BusinessBranch, BusinessBranchBuilder } from '../businessBranch';


@Injectable({ providedIn: 'root' })
export class CityServiceCollection extends ServiceCollection<City> implements IServiceCollection<City> {

  constructor() {
    super(inject(API_Operation<City>));
  }

  //#region CollectionMethods

  CollectionOfBusiness(city_id: number, business: Business = BusinessBuilder.BuildSeekInstance()): Observable<Business[]> {
    return super.CollectionOf<Business>(new City(city_id), business);
  }

  CollectionOfBusinessBranch(city_id: number, businessBranch: BusinessBranch = BusinessBranchBuilder.BuildSeekInstance()): Observable<BusinessBranch[]> {
    return super.CollectionOf<BusinessBranch>(new City(city_id), businessBranch);
  }

	//#endregion
}
