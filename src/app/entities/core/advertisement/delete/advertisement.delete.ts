

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Advertisement, AdvertisementService } from '..';


@Component({
  selector: 'core-advertisement-delete',
  templateUrl: './advertisement.delete.html',
  styleUrls: ['./advertisement.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class AdvertisementDeleteUI extends DeleteUI<Advertisement> implements IDeleteUI<Advertisement> {

  constructor() {
    super(inject(AdvertisementService));
  }

}
