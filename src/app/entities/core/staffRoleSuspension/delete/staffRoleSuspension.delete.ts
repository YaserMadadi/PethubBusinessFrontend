

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { StaffRoleSuspension, StaffRoleSuspensionService } from '..';


@Component({
  selector: 'core-staffRoleSuspension-delete',
  templateUrl: './staffRoleSuspension.delete.html',
  styleUrls: ['./staffRoleSuspension.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class StaffRoleSuspensionDeleteUI extends DeleteUI<StaffRoleSuspension> implements IDeleteUI<StaffRoleSuspension> {

  constructor() {
    super(inject(StaffRoleSuspensionService));
  }

}
