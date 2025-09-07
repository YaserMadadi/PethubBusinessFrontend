

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { MenuSection, MenuSectionBuilder } from '.';

import { UserTypeService } from '../userType';


@Injectable({ providedIn: 'root' })
export class MenuSectionService extends Service<MenuSection> implements IService<MenuSection> {

  constructor(){
    super(MenuSection.Info, inject(MenuSectionBuilder));
  }

  public userTypeService: UserTypeService = inject(UserTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<MenuSection> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<MenuSection[]> {
    return super.RetrieveAll();
  }

  override Save(menuSection: MenuSection): Observable<MenuSection> {
    if (!MenuSection.Validate(menuSection)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(menuSection);
    }
    return super.Save(menuSection);
  }

  override SaveAttached(menuSection: MenuSection): Observable<MenuSection> {
    if (!MenuSection.Validate(menuSection)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(menuSection);
    }
    return super.SaveAttached(menuSection);
  }

  override SaveCollection(menuSectionList: MenuSection[]): Observable<Result> {
    return super.SaveCollection(menuSectionList);
  }

  override Delete(menuSection: MenuSection): Observable<boolean> {
    return super.Delete(menuSection);
  }

  override Seek(menuSection: MenuSection = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<MenuSection[]> {
    return super.Seek(menuSection); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(menuSection: MenuSection): Observable<MenuSection> {
    return super.SeekLast(menuSection);
  }

  override SeekByValue(value: string = ''): Observable<MenuSection[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
