

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { MenuSection } from '.';


@Injectable({ providedIn: 'root' })
export class MenuSectionBuilder extends ServiceBuilder<MenuSection> implements IServiceBuilder<MenuSection> {

  constructor() {
        super();
    }

  
  BuildInstance(): MenuSection;
  BuildInstance(id: number): MenuSection;
  BuildInstance(id: number, descriptor: string): MenuSection;
  BuildInstance(id: number = 0, descriptor: string = ''): MenuSection {
    return new MenuSection(id, descriptor);
  }

  BuildSeekInstance(): MenuSection {
    return MenuSectionBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): MenuSection {
    let menuSection = new MenuSection();
    menuSection.userType = undefined;
    return menuSection;
  }
}