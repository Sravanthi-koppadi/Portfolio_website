import { Injectable } from '@angular/core';
import { Project } from '../models/project';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private projects: Project[] = [
    {
      title: 'To-Do List',
      description: 'A simple and easy-to-use app to write down your daily tasks and check them off when they are done.',
      image: 'images/todo_list.jpeg',
      tags: ['Angular', 'Forms', 'Storage'],
      repoLink: 'https://github.com/your-username/todo-app', 
      liveLink: 'https://angular-app-umber.vercel.app/'
    },
    {
      title: 'E-Commerce Platform',
      description: 'An online shopping website model where you can browse different products and add them to a shopping cart.',
      image: 'images/ecommerce.jpeg',
      tags: ['Angular', 'RxJS', 'SASS'],
      repoLink: 'https://github.com/your-username/online-shop',
      liveLink: 'https://online-shopping-lime.vercel.app/'
    },
    {
      title: 'Space Planets Explorer',
      description: 'An interactive website that shows how planets move around the sun using cool animations and colors.',
      image: 'images/solar.jpg',
      tags: ['Angular', 'CSS Animations', 'TypeScript'],
      repoLink: 'https://solar-system-sigma.vercel.app/',
      liveLink: 'https://solar-system-sigma.vercel.app/'
    },
    {
      title: 'Internship Registration Form',
      description: 'A clean and professional form for students to register for IT courses. It checks if all details are entered correctly.',
      image: 'images/register.jpg',
      tags: ['Angular', 'Reactive Forms', 'Validation'],
      repoLink: 'https://registration-form-kappa-coral.vercel.app/register',
      liveLink: 'https://registration-form-kappa-coral.vercel.app/register'
    },
    {
      title: 'Lottery Game',
      description: 'A fun and interactive game where users can try their luck and play a digital lottery.',
      image: 'images/winlottery.jpg', // You can update this to your actual image filename
      tags: ['Angular', 'TypeScript', 'Game Logic'], // Feel free to adjust these tags!
      repoLink: 'https://lottery-game-black.vercel.app/', // Placeholder: replace with your GitHub link if you have one
      liveLink: 'https://lottery-game-black.vercel.app/'
    }
    
  ];

  getProjects() {
    return this.projects;
  }
}