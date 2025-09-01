import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-freelancer',
  templateUrl: './freelancer.component.html',
  styleUrls: ['./freelancer.component.css']
})
export class FreelancerComponent implements OnInit {

  freelancerUName: string | null = null;
  profileCompletion: number = 40; // Placeholder for profile completion percentage
  hoursPerWeek: string = 'More than 30 hrs/week'; // Placeholder
  profileVisibility: string = 'Public'; // Placeholder
  jobPreference: string = 'No preference set'; // Placeholder
  myCategories: string[] = ['Web Development']; // Placeholder
  showPreferences: boolean = true; // Control toggle state for preferences

  constructor(private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.freelancerUName = localStorage.getItem('freelancerUName');
    // In a real application, you would fetch the freelancer's profile
    // data and preferences here from a service.
    // Example: this.freelancerService.getProfile(freelancerId).subscribe(data => { ... });
  }
  logOut() {
    localStorage.clear();
    this.router.navigate(['/']).then(() => { window.location.reload(); });
  }

  // Placeholder methods for actions
  editHoursPerWeek(): void {
    console.log('Edit Hours per week');
    // Implement modal or navigation for editing
  }

  editProfileVisibility(): void {
    console.log('Edit Profile Visibility');
    // Implement modal or navigation for editing
  }

  editJobPreference(): void {
    console.log('Edit Job Preference');
    // Implement modal or navigation for editing
  }

  editMyCategories(): void {
    console.log('Edit My Categories');
    // Implement modal or navigation for editing
  }

  togglePreferences(): void {
    this.showPreferences = !this.showPreferences;
  }
}
