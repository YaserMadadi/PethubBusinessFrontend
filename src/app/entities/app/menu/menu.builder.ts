

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Menu } from '.';


@Injectable({ providedIn: 'root' })
export class MenuBuilder extends ServiceBuilder<Menu> implements IServiceBuilder<Menu> {

  constructor() {
        super();
    }

  
  BuildInstance(): Menu;
  BuildInstance(id: number): Menu;
  BuildInstance(id: number, descriptor: string): Menu;
  BuildInstance(id: number = 0, descriptor: string = ''): Menu {
    return new Menu(id, descriptor);
  }

  BuildSeekInstance(): Menu {
    return MenuBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Menu {
    let menu = new Menu();
    menu.menuSection = undefined;
		menu.isActive = undefined;
    return menu;
  }
}