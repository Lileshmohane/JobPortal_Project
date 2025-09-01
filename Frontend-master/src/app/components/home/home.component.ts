import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  skillQuery: string = '';
  locationQuery: string = '';
  experience: string = 'Select experience';
  skillSuggestions: string[] = [];
  locationSuggestions: string[] = [];

  // Predefined lists of suggestions
  private skillList: string[] = [
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'DevOps Engineer',
    'Data Scientist',
    'Machine Learning Engineer',
    'Mobile Developer',
    'UI/UX Designer',
    'Product Manager',
    'Project Manager',
    'Business Analyst',
    'QA Engineer',
    'System Administrator',
    'Cloud Engineer',
    'Security Engineer',
    'Blockchain Developer',
    'Game Developer',
    'Embedded Systems Engineer',
    'Network Engineer'
  ];

  private locationList: string[] = [
    'Bangalore',
    'Hyderabad',
    'Pune',
    'Chennai',
    'Mumbai',
    'NCR',
    'Kochi',
    'Indore',
    'Bhopal',
    'India',
    'Austin',
    'Jacksonville',
    'Fort Worth',
    'Columbus',
    'San Francisco',
    'Charlotte',
    'Indianapolis',
    'Seattle',
    'Denver',
    'Boston'
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onSkillInput(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.skillQuery = query;
    
    if (query.length > 1) {
      // Filter suggestions based on input
      this.skillSuggestions = this.skillList.filter(skill => 
        skill.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Limit to 5 suggestions
    } else {
      this.skillSuggestions = [];
    }
  }

  onLocationInput(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.locationQuery = query;
    
    if (query.length > 1) {
      // Filter suggestions based on input
      this.locationSuggestions = this.locationList.filter(location => 
        location.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Limit to 5 suggestions
    } else {
      this.locationSuggestions = [];
    }
  }

  selectSuggestion(type: 'skill' | 'location', suggestion: string): void {
    if (type === 'skill') {
      this.skillQuery = suggestion;
      this.skillSuggestions = []; // Clear suggestions after selection
    } else {
      this.locationQuery = suggestion;
      this.locationSuggestions = []; // Clear suggestions after selection
    }
  }

  searchJobs(): void {
    if (!this.skillQuery.trim()) {
      alert('Please enter a skill or job title');
      return;
    }

    // Navigate to search results with query parameters
    this.router.navigate(['/search-results'], {
      queryParams: {
        skill: this.skillQuery,
        location: this.locationQuery,
        experience: this.experience
      }
    });
  }
}
