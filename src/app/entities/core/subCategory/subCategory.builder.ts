

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { SubCategory } from '.';


@Injectable({ providedIn: 'root' })
export class SubCategoryBuilder extends ServiceBuilder<SubCategory> implements IServiceBuilder<SubCategory> {

  constructor() {
        super();
    }

  
  BuildInstance(): SubCategory;
  BuildInstance(id: number): SubCategory;
  BuildInstance(id: number, descriptor: string): SubCategory;
  BuildInstance(id: number = 0, descriptor: string = ''): SubCategory {
    return new SubCategory(id, descriptor);
  }

  BuildSeekInstance(): SubCategory {
    return SubCategoryBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): SubCategory {
    let subCategory = new SubCategory();
    subCategory.category = undefined;
		subCategory.isActive = undefined;
    return subCategory;
  }
}