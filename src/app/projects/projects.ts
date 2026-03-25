import { Component } from '@angular/core';
import { ProjectService } from '../services/project';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects  {
  projects: any[] = [];

  // This is Dependency Injection at work
  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.projects = this.projectService.getProjects();
  }
}
