
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { SubCategory } from '.';
import { Industry, IndustryBuilder } from '../industry';


@Injectable({ providedIn: 'root' })
export class SubCategoryServiceCollection extends ServiceCollection<SubCategory> implements IServiceCollection<SubCategory> {

  constructor() {
    super(inject(API_Operation<SubCategory>));
  }

  //#region CollectionMethods

  CollectionOfIndustry(subCategory_id: number, industry: Industry = IndustryBuilder.BuildSeekInstance()): Observable<Industry[]> {
    return super.CollectionOf<Industry>(new SubCategory(subCategory_id), industry);
  }

	//#endregion
}
