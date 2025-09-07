

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveService } from '..';


@Component({
  selector: 'core-staffRoleSuspensionResolve-delete',
  templateUrl: './staffRoleSuspensionResolve.delete.html',
  styleUrls: ['./staffRoleSuspensionResolve.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class StaffRoleSuspensionResolveDeleteUI extends DeleteUI<StaffRoleSuspensionResolve> implements IDeleteUI<StaffRoleSuspensionResolve> {

  constructor() {
    super(inject(StaffRoleSuspensionResolveService));
  }

}
