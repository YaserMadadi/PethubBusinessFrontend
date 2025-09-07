
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { StaffRoleSuspension, StaffRoleSuspensionServiceCollection } from '../../staffRoleSuspension';
import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveBuilder } from '../../staffRoleSuspensionResolve';
import { StaffRoleSuspensionResolveEditUI } from '../../staffRoleSuspensionResolve/edit/staffRoleSuspensionResolve.edit'
import { StaffRoleSuspensionResolveDeleteUI } from '../../staffRoleSuspensionResolve/delete/staffRoleSuspensionResolve.delete'



@Component({
  selector: 'core-staffRoleSuspension-staffRoleSuspensionResolve-detail',
  templateUrl: './staffRoleSuspension-staffRoleSuspensionResolve.detail.html',
  styleUrls: ['./staffRoleSuspension-staffRoleSuspensionResolve.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    StaffRoleSuspensionResolveEditUI,        
    StaffRoleSuspensionResolveDeleteUI,
  ]
}) 
export class StaffRoleSuspension_StaffRoleSuspensionResolve_DetailUI extends DetailUI<StaffRoleSuspension, StaffRoleSuspensionResolve> {

  constructor(private serviceCollection: StaffRoleSuspensionServiceCollection = inject(StaffRoleSuspensionServiceCollection)) {
    super(serviceCollection.CollectionOfStaffRoleSuspensionResolve.bind(serviceCollection), inject(StaffRoleSuspensionResolveBuilder));
    this.currentInstance = new StaffRoleSuspensionResolve();
  }

  @Input()
  public set staffRoleSuspension(value: StaffRoleSuspension) {
    this.masterInstance = { ...value };
    //this.currentInstance.staffRoleSuspension = { ...value };
    this.sourceInstance.staffRoleSuspension = { ...value };
  }

  

}
