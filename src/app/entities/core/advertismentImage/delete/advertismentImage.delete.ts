

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { AdvertismentImage, AdvertismentImageService } from '..';


@Component({
  selector: 'core-advertismentImage-delete',
  templateUrl: './advertismentImage.delete.html',
  styleUrls: ['./advertismentImage.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class AdvertismentImageDeleteUI extends DeleteUI<AdvertismentImage> implements IDeleteUI<AdvertismentImage> {

  constructor() {
    super(inject(AdvertismentImageService));
  }

}
