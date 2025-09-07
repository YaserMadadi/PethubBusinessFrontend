
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { UserType } from '.';
import { MenuSection, MenuSectionBuilder } from '../menuSection';


@Injectable({ providedIn: 'root' })
export class UserTypeServiceCollection extends ServiceCollection<UserType> implements IServiceCollection<UserType> {

  constructor() {
    super(inject(API_Operation<UserType>));
  }

  //#region CollectionMethods

  CollectionOfMenuSection(userType_id: number, menuSection: MenuSection = MenuSectionBuilder.BuildSeekInstance()): Observable<MenuSection[]> {
    return super.CollectionOf<MenuSection>(new UserType(userType_id), menuSection);
  }

	//#endregion
}
