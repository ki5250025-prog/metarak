import React from 'react';
import './Services.css';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'أنظمة الرفوف الثقيلة',
      image: '/project_assets/racking_system.png',
      items: ['نظام الرفوف العادي', 'نظام الكابولي', 'نظام الجاذبية', 'نظام الدخول المباشر']
    },
    {
      id: 2,
      title: 'تحليل الإجهادات',
      image: '/project_assets/die_design_1.png',
      items: ['SAP2000', 'SOLIDWORKS', 'AISC 360-10', 'معايير دولية']
    },
    {
      id: 3,
      title: 'ماكينات تشكيل المعادن',
      image: '/project_assets/roll_forming.png',
      items: ['كفاءة عالية', 'دقة عالية', 'إنتاجية سريعة', 'تصميم مخصص']
    },
    {
      id: 4,
      title: 'تصميم القوالب والأدوات',
      image: '/project_assets/die_design_2.png',
      items: ['قوالب بلاستيك', 'قوالب صب', 'تصميم 3D', 'تصنيع دقيق']
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="section-title">خدماتنا</h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={service.id} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-image-wrapper">
                <img src={service.image} alt={service.title} className="service-image" />
                <div className="service-overlay">
                  <h3>{service.title}</h3>
                </div>
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <ul className="service-items">
                  {service.items.map((item, idx) => (
                    <li key={idx}>
                      <span className="bullet"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
