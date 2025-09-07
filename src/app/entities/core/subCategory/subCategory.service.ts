

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { SubCategory, SubCategoryBuilder } from '.';

import { CategoryService } from '../category';


@Injectable({ providedIn: 'root' })
export class SubCategoryService extends Service<SubCategory> implements IService<SubCategory> {

  constructor(){
    super(SubCategory.Info, inject(SubCategoryBuilder));
  }

  public categoryService: CategoryService = inject(CategoryService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<SubCategory> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<SubCategory[]> {
    return super.RetrieveAll();
  }

  override Save(subCategory: SubCategory): Observable<SubCategory> {
    if (!SubCategory.Validate(subCategory)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(subCategory);
    }
    return super.Save(subCategory);
  }

  override SaveAttached(subCategory: SubCategory): Observable<SubCategory> {
    if (!SubCategory.Validate(subCategory)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(subCategory);
    }
    return super.SaveAttached(subCategory);
  }

  override SaveCollection(subCategoryList: SubCategory[]): Observable<Result> {
    return super.SaveCollection(subCategoryList);
  }

  override Delete(subCategory: SubCategory): Observable<boolean> {
    return super.Delete(subCategory);
  }

  override Seek(subCategory: SubCategory = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<SubCategory[]> {
    return super.Seek(subCategory); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(subCategory: SubCategory): Observable<SubCategory> {
    return super.SeekLast(subCategory);
  }

  override SeekByValue(value: string = ''): Observable<SubCategory[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
