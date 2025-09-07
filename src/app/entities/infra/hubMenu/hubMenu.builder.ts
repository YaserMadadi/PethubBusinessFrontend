

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { HubMenu } from '.';


@Injectable({ providedIn: 'root' })
export class HubMenuBuilder extends ServiceBuilder<HubMenu> implements IServiceBuilder<HubMenu> {

  constructor() {
        super();
    }

  
  BuildInstance(): HubMenu;
  BuildInstance(id: number): HubMenu;
  BuildInstance(id: number, descriptor: string): HubMenu;
  BuildInstance(id: number = 0, descriptor: string = ''): HubMenu {
    return new HubMenu(id, descriptor);
  }

  BuildSeekInstance(): HubMenu {
    return HubMenuBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): HubMenu {
    let hubMenu = new HubMenu();
    hubMenu.addMethodIsActive = undefined;
		hubMenu.navigationIsActive = undefined;
    return hubMenu;
  }
}