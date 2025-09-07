

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessBranch, BusinessBranchService } from '..';


@Component({
  selector: 'core-businessBranch-delete',
  templateUrl: './businessBranch.delete.html',
  styleUrls: ['./businessBranch.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessBranchDeleteUI extends DeleteUI<BusinessBranch> implements IDeleteUI<BusinessBranch> {

  constructor() {
    super(inject(BusinessBranchService));
  }

}
