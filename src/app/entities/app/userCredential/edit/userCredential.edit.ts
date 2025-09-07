

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { UserCredential, UserCredentialService } from '..';



@Component({
  selector: 'app-userCredential-edit',
  templateUrl: './userCredential.edit.html',
  styleUrls: ['./userCredential.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class UserCredentialEditUI extends EditUI<UserCredential> {
    
  constructor(public override service: UserCredentialService = inject(UserCredentialService )) {
    super(service); 
    
  }

  

  

}
