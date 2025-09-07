

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Duration, DurationService } from '..';


@Component({
  selector: 'core-duration-delete',
  templateUrl: './duration.delete.html',
  styleUrls: ['./duration.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class DurationDeleteUI extends DeleteUI<Duration> implements IDeleteUI<Duration> {

  constructor() {
    super(inject(DurationService));
  }

}
