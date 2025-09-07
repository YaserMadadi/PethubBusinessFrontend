

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Plan, PlanService } from '..';


@Component({
  selector: 'core-plan-delete',
  templateUrl: './plan.delete.html',
  styleUrls: ['./plan.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class PlanDeleteUI extends DeleteUI<Plan> implements IDeleteUI<Plan> {

  constructor() {
    super(inject(PlanService));
  }

}
