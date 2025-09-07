

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Status, StatusService } from '..';


@Component({
  selector: 'core-status-delete',
  templateUrl: './status.delete.html',
  styleUrls: ['./status.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class StatusDeleteUI extends DeleteUI<Status> implements IDeleteUI<Status> {

  constructor() {
    super(inject(StatusService));
  }

}
