
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Category } from '.';
import { SubCategory, SubCategoryBuilder } from '../subCategory';


@Injectable({ providedIn: 'root' })
export class CategoryServiceCollection extends ServiceCollection<Category> implements IServiceCollection<Category> {

  constructor() {
    super(inject(API_Operation<Category>));
  }

  //#region CollectionMethods

  CollectionOfSubCategory(category_id: number, subCategory: SubCategory = SubCategoryBuilder.BuildSeekInstance()): Observable<SubCategory[]> {
    return super.CollectionOf<SubCategory>(new Category(category_id), subCategory);
  }

	//#endregion
}
