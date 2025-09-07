

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Placement, PlacementService } from '..';


@Component({
  selector: 'core-placement-delete',
  templateUrl: './placement.delete.html',
  styleUrls: ['./placement.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class PlacementDeleteUI extends DeleteUI<Placement> implements IDeleteUI<Placement> {

  constructor() {
    super(inject(PlacementService));
  }

}
