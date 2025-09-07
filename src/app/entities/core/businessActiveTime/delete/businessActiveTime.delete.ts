

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessActiveTime, BusinessActiveTimeService } from '..';


@Component({
  selector: 'core-businessActiveTime-delete',
  templateUrl: './businessActiveTime.delete.html',
  styleUrls: ['./businessActiveTime.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessActiveTimeDeleteUI extends DeleteUI<BusinessActiveTime> implements IDeleteUI<BusinessActiveTime> {

  constructor() {
    super(inject(BusinessActiveTimeService));
  }

}
