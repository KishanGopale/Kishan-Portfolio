import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [NgFor],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
})
export class Resume {
  contact = {
    email: 'kishangopale09@gmail.com',
    phone: '+91-7385528563',
    github: 'https://github.com/KishanGopale',
    linkedin: 'https://www.linkedin.com/in/kishan-gopale-0a84831bb/'
  };

  skills = [
    'LLMs','RAG','Vector DB','LangChain','Hugging Face',
    'Java','Spring Boot','React','Python','JavaScript','SQL','MySQL','Docker','Git/GitHub'
  ];

  education = [
    { title: "B.E. Computer Engineering — JSPM’s Bhivarabai Sawant Institute of Technology",
      period: 'Dec 2021 – Jun 2025', detail: 'CGPA: 7, Maharashtra, India' },
    { title: 'Higher Secondary School Certificate — Dr. D. Y. Patil ACS College',
      period: 'May 2019 – Sep 2021', detail: 'Percentage: 80%' },
    { title: 'Secondary School Certificate — Shree Swami Samarath Vidyamandir',
      period: '2018 – 2019', detail: 'Percentage: 81%' }
  ];

  certifications = [
    { name: 'Java Foundations (LinkedIn & JetBrains)' },
    { name: 'Data Science (Internshala)', proof: 'https://trainings.internshala.com/verify-certificate/?certificate_number=eil47clnpz4' },
    { name: 'SQL Database for Developers (Oracle DevGym)' }
  ];
}
