import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';

type Skill = {
  name: string;
  level: number;
};

type SkillCategory = {
  title: string;
  items: Skill[];
};

type Project = {
  title: string;
  description: string;
  stack: string[];
};

type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  description: string;
};

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  scrolled = false;
  menuOpen = false;
  typedRole = '';

  readonly sections = [
    { id: 'hero', label: 'Inicio' },
    { id: 'about', label: 'Sobre mí' },
    { id: 'approach', label: 'Enfoque' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'contact', label: 'Contacto' }
  ];

  // Typewriter (alineado a tu perfil real)
  readonly roles = [
    'Full Stack Developer (Java + Angular)',
    'Spring Boot / REST APIs / JWT',
    'Angular 20+ / UI / Integraciones',
    'PostgreSQL / Docker Compose'
  ];

  // “Strengths” orientado a tu stack + tesis
  readonly strengths = [
    {
      title: 'Full Stack con foco en arquitectura',
      description:
        'Diseño soluciones con backend en Spring Boot y frontend en Angular, aplicando arquitectura en capas, DTOs y buenas prácticas.'
    },
    {
      title: 'Seguridad y autenticación',
      description:
        'Implemento autenticación y autorización con JWT, protegiendo rutas y endpoints con roles y control de acceso.'
    },
    {
      title: 'Entrega y despliegue',
      description:
        'Trabajo con PostgreSQL y Docker Compose para entornos reproducibles, priorizando mantenibilidad y calidad de entrega.'
    }
  ];

  // “Cómo trabajo” (práctico, orientado a proyecto real)
  readonly approach = [
    {
      title: 'Diseño antes de codear',
      description:
        'Defino modelo de datos, contratos de API (DTOs) y responsabilidades para evitar acoplamiento y retrabajo.'
    },
    {
      title: 'Iteración y feedback',
      description:
        'Construyo por incrementos: endpoints + UI, pruebas rápidas y mejoras continuas en base a resultados.'
    },
    {
      title: 'Buenas prácticas',
      description:
        'Mantengo el código ordenado con estructura clara (Controller/Service/Repository), validaciones y estándares consistentes.'
    }
  ];

  // Skills realistas para lo que venís haciendo (sin inventar cosas raras)
  readonly skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      items: [
        { name: 'Angular 20+', level: 88 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML / CSS / UI', level: 82 }
      ]
    },
    {
      title: 'Backend',
      items: [
        { name: 'Java / Spring Boot', level: 86 },
        { name: 'REST API Design', level: 84 },
        { name: 'JWT (AuthN/AuthZ)', level: 82 }
      ]
    },
    {
      title: 'Base de datos / DevOps',
      items: [
        { name: 'PostgreSQL', level: 80 },
        { name: 'Docker / Docker Compose', level: 78 },
        { name: 'Git / GitHub', level: 82 }
      ]
    },
    {
      title: 'Integraciones / Herramientas',
      items: [
        { name: 'Postman', level: 80 },
        { name: 'Leaflet (Mapas en web)', level: 70 },
        { name: 'Linux / CLI básica', level: 68 }
      ]
    }
  ];

  // Proyectos: meto ManitasApp como principal + extras coherentes
  readonly featuredProjects: Project[] = [
    {
      title: 'ManitasApp (Tesis) — Microservicios',
      description:
        'Plataforma web para gestión de servicios domésticos con roles (ADMIN, PRESTADOR, CONTRATADOR), autenticación JWT y despliegue con Docker Compose.',
      stack: ['Spring Boot', 'Angular 20+', 'PostgreSQL', 'JWT', 'Docker Compose']
    },
    {
      title: 'Módulo de mapas con Leaflet',
      description:
        'Integración de mapas interactivos para visualizar ubicaciones y marcadores dinámicos, consumiendo datos desde APIs REST.',
      stack: ['Angular', 'Leaflet.js', 'OpenStreetMap', 'REST API']
    },
     {
      title: 'Auth & Roles (JWT) — Boilerplate',
      description:
        'Estructura base para login, guards/interceptors y control de acceso por roles en frontend + backend.',
      stack: ['Spring Security', 'JWT', 'Angular', 'TypeScript']
    },
    {
      title: 'CRUD + DTOs + Validaciones',
      description:
        'Implementación de CRUDs con separación por capas y DTOs para contratos estables entre frontend y backend.',
      stack: ['Spring Boot', 'DTOs', 'PostgreSQL', 'Angular']
    },
  ];

  readonly secondaryProjects: Project[] = [

  ];

  // Experiencia: lo dejo honesto (tesis + formación), sin inventar empresas
  readonly experience: ExperienceItem[] = [
    {
      period: '2025 - 2026',
      role: 'Desarrollo de Tesis — Full Stack',
      company: 'UTN-FRC (Tecnicatura en Programación)',
      description:
        'Diseño e implementación de ManitasApp: microservicios, APIs REST, JWT, PostgreSQL y frontend Angular 20+.'
    },
    {
      period: '2024 - 2026',
      role: 'Proyectos académicos y personales',
      company: 'GitHub / Portfolio',
      description:
        'Construcción de proyectos full stack, buenas prácticas, documentación y enfoque en calidad y mantenibilidad.'
    }
  ];

  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private typingTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.onWindowScroll();
    this.runTypewriter();
  }

  ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled = window.scrollY > 12;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  private runTypewriter(): void {
    const currentRole = this.roles[this.roleIndex];
    let delay = this.deleting ? 48 : 92;

    if (this.deleting) {
      this.charIndex -= 1;
      this.typedRole = currentRole.slice(0, Math.max(this.charIndex, 0));
      if (this.charIndex <= 0) {
        this.deleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
        delay = 280;
      }
    } else {
      this.charIndex += 1;
      this.typedRole = currentRole.slice(0, this.charIndex);
      if (this.charIndex >= currentRole.length) {
        this.deleting = true;
        delay = 1400;
      }
    }

    this.typingTimer = setTimeout(() => this.runTypewriter(), delay);
  }
}
