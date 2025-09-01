import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FreelancerProfileDetailsComponent } from './freelancer-profile-details.component';

const routes: Routes = [{ path: '', component: FreelancerProfileDetailsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FreelancerProfileDetailsRoutingModule { }
