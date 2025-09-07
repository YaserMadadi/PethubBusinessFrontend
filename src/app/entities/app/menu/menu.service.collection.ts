
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Menu } from '.';
import { MenuItem, MenuItemBuilder } from '../menuItem';


@Injectable({ providedIn: 'root' })
export class MenuServiceCollection extends ServiceCollection<Menu> implements IServiceCollection<Menu> {

  constructor() {
    super(inject(API_Operation<Menu>));
  }

  //#region CollectionMethods

  CollectionOfMenuItem(menu_id: number, menuItem: MenuItem = MenuItemBuilder.BuildSeekInstance()): Observable<MenuItem[]> {
    return super.CollectionOf<MenuItem>(new Menu(menu_id), menuItem);
  }

	//#endregion
}
