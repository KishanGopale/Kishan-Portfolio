import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { ProjectCard } from '../../components/project-card/project-card';

type Project = { title: string; desc: string; tags: string[]; link: string; };

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor, ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  // additional cards beneath the featured one
  projects: Project[] = [
    {
      title: 'Research Tool',
      desc: 'Fetch, organize, and summarize web info with AI assistance.',
      tags: ['Python','Streamlit','LangChain','FAISS','Google GenAI'],
      link: 'https://github.com/KishanGopale/Research-Tool'
    },
    {
      title: 'SQL Query Generator Bot',
      desc: 'Generate optimized SQL from natural language prompts.',
      tags: ['Python','Streamlit','LangChain','FAISS','Google GenAI'],
      link: 'https://github.com/KishanGopale/SQL-Query-Generator-Bot'
    },
    {
      title: 'Mini E-Commerce Web App',
      desc: 'Browse, add to cart, and place orders; simple full-stack shop.',
      tags: ['Spring Boot','JPA','MySQL','HTML','CSS','JS','Bootstrap'],
      link: 'https://github.com/KishanGopale/Mini_E-Commerce_Web_Application'
    },
    {
      title: 'File Hider (Java)',
      desc: 'Hide files with login, email auth, and encryption.',
      tags: ['Java','MySQL'],
      link: 'https://github.com/KishanGopale/File-Hider-Java-Project'
    },
    {
      title: 'Recipe Finder',
      desc: 'Search meals and see ingredients & steps in a popup.',
      tags: ['JavaScript','HTML','CSS','Fetch API'],
      link: 'https://github.com/KishanGopale/Recipe_Finder_Application'
    }
  ];
}
