

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { MenuSection, MenuSectionService } from '..';


@Component({
  selector: 'app-menuSection-delete',
  templateUrl: './menuSection.delete.html',
  styleUrls: ['./menuSection.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class MenuSectionDeleteUI extends DeleteUI<MenuSection> implements IDeleteUI<MenuSection> {

  constructor() {
    super(inject(MenuSectionService));
  }

}
