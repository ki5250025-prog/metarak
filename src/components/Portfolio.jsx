import React, { useState } from 'react';
import './Portfolio.css';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'نظام رفوف متقدم',
      category: 'storage',
      image: '/project_assets/racking_system.png',
      description: 'تصميم وتنفيذ نظام رفوف ثقيل متقدم',
      company: 'Technometal'
    },
    {
      id: 2,
      title: 'تحليل إجهادات معقد',
      category: 'analysis',
      image: '/project_assets/die_design_1.png',
      description: 'تحليل هندسي متقدم باستخدام SAP2000',
      company: 'Beeco'
    },
    {
      id: 3,
      title: 'ماكينة تشكيل معادن',
      category: 'machines',
      image: '/project_assets/roll_forming.png',
      description: 'تصميم وتصنيع ماكينة تشكيل معادن عالية الدقة',
      company: 'Technometal'
    },
    {
      id: 4,
      title: 'قالب بلاستيكي متخصص',
      category: 'design',
      image: '/project_assets/die_design_2.png',
      description: 'تصميم قالب بلاستيكي باستخدام SOLIDWORKS',
      company: 'Asfour Crystal'
    },
    {
      id: 5,
      title: 'روبوت 4 محاور',
      category: 'machines',
      image: '/project_assets/mcs_robot.png',
      description: 'تصميم وتطوير روبوت متقدم للمراقبة تحت الماء',
      company: 'MCS'
    },
    {
      id: 6,
      title: 'نظام تخزين ذكي',
      category: 'storage',
      image: '/project_assets/partners.png',
      description: 'نظام تخزين مدمج مع تقنيات حديثة',
      company: 'IRack'
    }
  ];

  const filters = [
    { value: 'all', label: 'الكل' },
    { value: 'storage', label: 'أنظمة التخزين' },
    { value: 'machines', label: 'الآلات' },
    { value: 'design', label: 'التصميم' },
    { value: 'analysis', label: 'التحليل' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <h2 className="section-title">المشاريع</h2>
        
        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter.value}
              className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="portfolio-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="portfolio-image-wrapper">
                <img src={project.image} alt={project.title} className="portfolio-image" />
                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
              <div className="portfolio-content">
                <h3>{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
                <span className="company-badge">{project.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
