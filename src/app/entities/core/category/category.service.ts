

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Category, CategoryBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class CategoryService extends Service<Category> implements IService<Category> {

  constructor(){
    super(Category.Info, inject(CategoryBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Category> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Category[]> {
    return super.RetrieveAll();
  }

  override Save(category: Category): Observable<Category> {
    if (!Category.Validate(category)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(category);
    }
    return super.Save(category);
  }

  override SaveAttached(category: Category): Observable<Category> {
    if (!Category.Validate(category)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(category);
    }
    return super.SaveAttached(category);
  }

  override SaveCollection(categoryList: Category[]): Observable<Result> {
    return super.SaveCollection(categoryList);
  }

  override Delete(category: Category): Observable<boolean> {
    return super.Delete(category);
  }

  override Seek(category: Category = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Category[]> {
    return super.Seek(category); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(category: Category): Observable<Category> {
    return super.SeekLast(category);
  }

  override SeekByValue(value: string = ''): Observable<Category[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
