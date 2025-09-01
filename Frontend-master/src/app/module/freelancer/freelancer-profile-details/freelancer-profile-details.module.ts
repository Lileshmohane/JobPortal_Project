import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FreelancerProfileDetailsRoutingModule } from './freelancer-profile-details-routing.module';
import { FreelancerProfileDetailsComponent } from './freelancer-profile-details.component';


@NgModule({
  declarations: [FreelancerProfileDetailsComponent],
  imports: [
    CommonModule,
    FreelancerProfileDetailsRoutingModule
  ]
})
export class FreelancerProfileDetailsModule { }
