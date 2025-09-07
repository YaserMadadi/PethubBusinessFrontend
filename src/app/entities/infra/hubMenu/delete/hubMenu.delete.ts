

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { HubMenu, HubMenuService } from '..';


@Component({
  selector: 'infra-hubMenu-delete',
  templateUrl: './hubMenu.delete.html',
  styleUrls: ['./hubMenu.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class HubMenuDeleteUI extends DeleteUI<HubMenu> implements IDeleteUI<HubMenu> {

  constructor() {
    super(inject(HubMenuService));
  }

}
