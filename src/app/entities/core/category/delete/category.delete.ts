

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Category, CategoryService } from '..';


@Component({
  selector: 'core-category-delete',
  templateUrl: './category.delete.html',
  styleUrls: ['./category.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class CategoryDeleteUI extends DeleteUI<Category> implements IDeleteUI<Category> {

  constructor() {
    super(inject(CategoryService));
  }

}
