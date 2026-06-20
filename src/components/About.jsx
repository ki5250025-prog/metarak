import React from 'react';
import './About.css';

export default function About() {
  const stats = [
    { number: '18+', label: 'سنة خبرة' },
    { number: '50+', label: 'شركة شريكة' },
    { number: '100+', label: 'مشروع منجز' }
  ];

  const reasons = [
    { title: 'الجودة العالية', description: 'التزام كامل بأعلى معايير الجودة العالمية' },
    { title: 'التنفيذ السريع', description: 'تسليم المشاريع في الوقت المحدد مع الكفاءة' },
    { title: 'أسعار تنافسية', description: 'أفضل قيمة مقابل المال دون التضحية بالجودة' },
    { title: 'فريق محترف', description: 'فريق متخصص وذو خبرة عالية في المجال' }
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">من نحن</h2>
        
        <div className="about-content">
          <div className="about-text">
            <h3>الهندسة المتقدمة والابتكار</h3>
            <p>
              أنا المهندس عمرو طه، متخصص في الهندسة الميكانيكية مع خبرة تزيد عن 18 سنة في مجالات متعددة تشمل أنظمة التخزين والرفوف الثقيلة، تصميم المنتجات، التحليل الهندسي المتقدم، تصميم القوالب البلاستيكية، وتصنيع الماكينات المتخصصة.
            </p>
            <p>
              تركز خدماتنا على تقديم حلول هندسية متكاملة من مرحلة التصميم الأولي إلى التصنيع والتركيب والمراقبة الجودة، مع الالتزام الكامل بأعلى المعايير الدولية.
            </p>
          </div>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="partners-section">
          <h3>شركاؤنا</h3>
          <img src="/project_assets/partners.png" alt="شركاء العمل" className="partners-image" />
        </div>

        <div className="reasons-section">
          <h3>لماذا تختارنا؟</h3>
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-card">
                <div className="reason-icon">
                  <span>{index + 1}</span>
                </div>
                <h4>{reason.title}</h4>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
