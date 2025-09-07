

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { MenuItem, MenuItemBuilder } from '.';

import { MenuService } from '../menu';


@Injectable({ providedIn: 'root' })
export class MenuItemService extends Service<MenuItem> implements IService<MenuItem> {

  constructor(){
    super(MenuItem.Info, inject(MenuItemBuilder));
  }

  public menuService: MenuService = inject(MenuService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<MenuItem> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<MenuItem[]> {
    return super.RetrieveAll();
  }

  override Save(menuItem: MenuItem): Observable<MenuItem> {
    if (!MenuItem.Validate(menuItem)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(menuItem);
    }
    return super.Save(menuItem);
  }

  override SaveAttached(menuItem: MenuItem): Observable<MenuItem> {
    if (!MenuItem.Validate(menuItem)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(menuItem);
    }
    return super.SaveAttached(menuItem);
  }

  override SaveCollection(menuItemList: MenuItem[]): Observable<Result> {
    return super.SaveCollection(menuItemList);
  }

  override Delete(menuItem: MenuItem): Observable<boolean> {
    return super.Delete(menuItem);
  }

  override Seek(menuItem: MenuItem = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<MenuItem[]> {
    return super.Seek(menuItem); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(menuItem: MenuItem): Observable<MenuItem> {
    return super.SeekLast(menuItem);
  }

  override SeekByValue(value: string = ''): Observable<MenuItem[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
