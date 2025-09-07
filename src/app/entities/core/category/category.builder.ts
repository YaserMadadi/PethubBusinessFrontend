

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Category } from '.';


@Injectable({ providedIn: 'root' })
export class CategoryBuilder extends ServiceBuilder<Category> implements IServiceBuilder<Category> {

  constructor() {
        super();
    }

  
  BuildInstance(): Category;
  BuildInstance(id: number): Category;
  BuildInstance(id: number, descriptor: string): Category;
  BuildInstance(id: number = 0, descriptor: string = ''): Category {
    return new Category(id, descriptor);
  }

  BuildSeekInstance(): Category {
    return CategoryBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Category {
    let category = new Category();
    category.isActive = undefined;
    return category;
  }
}