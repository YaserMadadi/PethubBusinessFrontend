

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { AdvertisementType, AdvertisementTypeService } from '..';


@Component({
  selector: 'core-advertisementType-delete',
  templateUrl: './advertisementType.delete.html',
  styleUrls: ['./advertisementType.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class AdvertisementTypeDeleteUI extends DeleteUI<AdvertisementType> implements IDeleteUI<AdvertisementType> {

  constructor() {
    super(inject(AdvertisementTypeService));
  }

}
