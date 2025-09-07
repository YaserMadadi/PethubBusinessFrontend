

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { StaffRole, StaffRoleService } from '..';


@Component({
  selector: 'core-staffRole-delete',
  templateUrl: './staffRole.delete.html',
  styleUrls: ['./staffRole.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class StaffRoleDeleteUI extends DeleteUI<StaffRole> implements IDeleteUI<StaffRole> {

  constructor() {
    super(inject(StaffRoleService));
  }

}
