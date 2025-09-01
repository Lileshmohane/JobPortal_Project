import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FreelancerService } from 'src/app/services/freelancer.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-freelancers',
  templateUrl: './freelancers.component.html',
  styleUrls: ['./freelancers.component.css']
})
export class FreelancersComponent implements OnInit {
  freelancersList: any[];
  constructor(
    private router: Router, 
    private freelancerService: FreelancerService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.freelancerService.listAll()
      .subscribe(
        data => {
          this.freelancersList = data;
          console.log(data);
        },
        err => {
          this.toastr.error(err.error, 'Error');
        }
      );
  }
  
  goBack() {
    this.router.navigate(['../admin']);
  }
}
