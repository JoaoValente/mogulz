import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="jobs-container">
      <div class="jobs-header">
        <div class="header-content">
          <div class="icon-wrapper">
            <div class="jobs-icon">💼</div>
          </div>
          <h1>Career Opportunities</h1>
          <p>Discover your next career move within our platform</p>
          <div class="search-bar">
            <input type="text" placeholder="Search jobs, companies, or skills..." class="search-input">
            <button class="search-btn">🔍</button>
          </div>
        </div>
      </div>

      <div class="filters-section">
        <div class="filter-pills">
          <span class="filter-pill active">All Jobs</span>
          <span class="filter-pill">Remote</span>
          <span class="filter-pill">Full-time</span>
          <span class="filter-pill">Part-time</span>
          <span class="filter-pill">Contract</span>
        </div>
      </div>

      <div class="job-grid">
        <div class="job-card featured">
          <div class="job-badge">Featured</div>
          <div class="company-logo">🚀</div>
          <div class="job-content">
            <h3>Senior Software Engineer</h3>
            <p class="company">Tech Innovators Inc.</p>
            <div class="job-details">
              <span class="detail-item">📍 San Francisco, CA</span>
              <span class="detail-item">⏰ Full-time</span>
              <span class="detail-item">💰 $120k - $180k</span>
            </div>
            <p class="job-description">Join our elite engineering team and build the future of technology. Work with cutting-edge tools and make a real impact.</p>
            <div class="job-tags">
              <span class="tag">React</span>
              <span class="tag">TypeScript</span>
              <span class="tag">Node.js</span>
            </div>
          </div>
          <button class="apply-btn primary">Apply Now</button>
        </div>

        <div class="job-card">
          <div class="company-logo">🎨</div>
          <div class="job-content">
            <h3>UX/UI Designer</h3>
            <p class="company">Creative Solutions Ltd.</p>
            <div class="job-details">
              <span class="detail-item">📍 Remote</span>
              <span class="detail-item">⏰ Full-time</span>
              <span class="detail-item">💰 $80k - $120k</span>
            </div>
            <p class="job-description">Design intuitive and beautiful user experiences for our growing portfolio of digital products.</p>
            <div class="job-tags">
              <span class="tag">Figma</span>
              <span class="tag">Adobe XD</span>
              <span class="tag">Prototyping</span>
            </div>
          </div>
          <button class="apply-btn">Apply Now</button>
        </div>

        <div class="job-card">
          <div class="company-logo">📊</div>
          <div class="job-content">
            <h3>Product Manager</h3>
            <p class="company">Growth Dynamics</p>
            <div class="job-details">
              <span class="detail-item">📍 New York, NY</span>
              <span class="detail-item">⏰ Full-time</span>
              <span class="detail-item">💰 $100k - $150k</span>
            </div>
            <p class="job-description">Lead product strategy and drive growth initiatives across multiple product lines in a fast-paced environment.</p>
            <div class="job-tags">
              <span class="tag">Strategy</span>
              <span class="tag">Analytics</span>
              <span class="tag">Agile</span>
            </div>
          </div>
          <button class="apply-btn">Apply Now</button>
        </div>

        <div class="job-card">
          <div class="company-logo">💼</div>
          <div class="job-content">
            <h3>DevOps Engineer</h3>
            <p class="company">CloudFirst Technologies</p>
            <div class="job-details">
              <span class="detail-item">📍 Austin, TX</span>
              <span class="detail-item">⏰ Contract</span>
              <span class="detail-item">💰 $90k - $130k</span>
            </div>
            <p class="job-description">Build and maintain scalable cloud infrastructure while ensuring high availability and performance.</p>
            <div class="job-tags">
              <span class="tag">AWS</span>
              <span class="tag">Docker</span>
              <span class="tag">Kubernetes</span>
            </div>
          </div>
          <button class="apply-btn">Apply Now</button>
        </div>
      </div>

      <div class="load-more-section">
        <button class="load-more-btn">Load More Opportunities</button>
      </div>
    </div>
  `,
  styles: [`
    .jobs-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 0;
      margin: 0;
    }

    .jobs-header {
      background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%);
      backdrop-filter: blur(20px);
      padding: 60px 20px;
      text-align: center;
      border-bottom: 1px solid rgba(255,255,255,0.2);
    }

    .header-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .icon-wrapper {
      margin-bottom: 20px;
    }

    .jobs-icon {
      font-size: 3.5rem;
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-10px); }
      60% { transform: translateY(-5px); }
    }

    .jobs-header h1 {
      font-size: 3.5rem;
      font-weight: 700;
      margin: 20px 0;
      background: linear-gradient(135deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .jobs-header p {
      font-size: 1.3rem;
      color: #666;
      margin-bottom: 40px;
    }

    .search-bar {
      display: flex;
      max-width: 500px;
      margin: 0 auto;
      background: white;
      border-radius: 25px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .search-input {
      flex: 1;
      padding: 15px 25px;
      border: none;
      outline: none;
      font-size: 1rem;
      background: transparent;
    }

    .search-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      border: none;
      padding: 15px 20px;
      color: white;
      cursor: pointer;
      font-size: 1.2rem;
      transition: all 0.3s ease;
    }

    .search-btn:hover {
      transform: scale(1.05);
    }

    .filters-section {
      padding: 30px 20px;
      text-align: center;
    }

    .filter-pills {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
      max-width: 800px;
      margin: 0 auto;
    }

    .filter-pill {
      background: rgba(255,255,255,0.2);
      color: white;
      padding: 10px 20px;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.3);
    }

    .filter-pill:hover,
    .filter-pill.active {
      background: rgba(255,255,255,0.9);
      color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .job-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 60px;
    }

    .job-card {
      background: rgba(255,255,255,0.95);
      border-radius: 20px;
      padding: 30px;
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.2);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .job-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #667eea, #764ba2);
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .job-card:hover::before {
      transform: scaleX(1);
    }

    .job-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.15);
    }

    .job-card.featured {
      border: 2px solid #667eea;
      background: linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%);
    }

    .job-badge {
      position: absolute;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 5px 15px;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .company-logo {
      font-size: 3rem;
      margin-bottom: 20px;
      display: inline-block;
      padding: 15px;
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      border-radius: 15px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
    }

    .job-content h3 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #333;
      margin-bottom: 10px;
    }

    .company {
      font-size: 1.1rem;
      color: #667eea;
      font-weight: 600;
      margin-bottom: 15px;
    }

    .job-details {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 20px;
    }

    .detail-item {
      background: #f8f9fa;
      padding: 5px 12px;
      border-radius: 12px;
      font-size: 0.9rem;
      color: #666;
    }

    .job-description {
      color: #666;
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .job-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 25px;
    }

    .tag {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .apply-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 12px 30px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      width: 100%;
      font-size: 1rem;
    }

    .apply-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102,126,234,0.3);
    }

    .apply-btn.primary {
      background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
    }

    .apply-btn.primary:hover {
      box-shadow: 0 8px 25px rgba(255,107,107,0.3);
    }

    .load-more-section {
      text-align: center;
      padding: 40px 20px;
    }

    .load-more-btn {
      background: rgba(255,255,255,0.2);
      color: white;
      border: 2px solid rgba(255,255,255,0.3);
      padding: 15px 40px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
    }

    .load-more-btn:hover {
      background: rgba(255,255,255,0.9);
      color: #667eea;
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .jobs-header h1 {
        font-size: 2.5rem;
      }
      
      .job-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .search-bar {
        max-width: 100%;
      }
      
      .filter-pills {
        justify-content: center;
      }
    }
  `]
})
export class JobsComponent {}
