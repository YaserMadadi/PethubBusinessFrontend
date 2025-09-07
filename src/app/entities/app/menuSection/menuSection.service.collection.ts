
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { MenuSection } from '.';
import { Menu, MenuBuilder } from '../menu';


@Injectable({ providedIn: 'root' })
export class MenuSectionServiceCollection extends ServiceCollection<MenuSection> implements IServiceCollection<MenuSection> {

  constructor() {
    super(inject(API_Operation<MenuSection>));
  }

  //#region CollectionMethods

  CollectionOfMenu(menuSection_id: number, menu: Menu = MenuBuilder.BuildSeekInstance()): Observable<Menu[]> {
    return super.CollectionOf<Menu>(new MenuSection(menuSection_id), menu);
  }

	//#endregion
}
