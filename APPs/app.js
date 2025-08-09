// Application data
const skillsData = [
  {
    skill: "Artificial Intelligence",
    volatility: 7.2,
    trend: "rising",
    demandLevel: "very-high",
    marketGrowth: 45,
    averageSalary: "$125,000",
    category: "emerging-tech"
  },
  {
    skill: "Machine Learning",
    volatility: 6.8,
    trend: "rising",
    demandLevel: "very-high",
    marketGrowth: 42,
    averageSalary: "$118,000",
    category: "emerging-tech"
  },
  {
    skill: "Python Programming",
    volatility: 3.5,
    trend: "stable",
    demandLevel: "high",
    marketGrowth: 25,
    averageSalary: "$95,000",
    category: "programming"
  },
  {
    skill: "Data Analysis",
    volatility: 4.2,
    trend: "stable",
    demandLevel: "high",
    marketGrowth: 28,
    averageSalary: "$85,000",
    category: "analytics"
  },
  {
    skill: "Cloud Computing",
    volatility: 7.8,
    trend: "rising",
    demandLevel: "very-high",
    marketGrowth: 38,
    averageSalary: "$110,000",
    category: "infrastructure"
  },
  {
    skill: "Cybersecurity",
    volatility: 3.8,
    trend: "stable",
    demandLevel: "high",
    marketGrowth: 31,
    averageSalary: "$105,000",
    category: "security"
  },
  {
    skill: "Project Management",
    volatility: 2.1,
    trend: "stable",
    demandLevel: "medium",
    marketGrowth: 8,
    averageSalary: "$78,000",
    category: "management"
  },
  {
    skill: "JavaScript",
    volatility: 4.5,
    trend: "stable",
    demandLevel: "high",
    marketGrowth: 22,
    averageSalary: "$88,000",
    category: "programming"
  },
  {
    skill: "SQL",
    volatility: 2.8,
    trend: "stable",
    demandLevel: "medium",
    marketGrowth: 15,
    averageSalary: "$72,000",
    category: "database"
  },
  {
    skill: "DevOps",
    volatility: 6.2,
    trend: "rising",
    demandLevel: "high",
    marketGrowth: 35,
    averageSalary: "$98,000",
    category: "operations"
  }
];

const industryTrends = [
  {
    industry: "Technology",
    growth: "25%",
    volatility: "high",
    topSkills: ["AI/ML", "Cloud Computing", "DevOps"]
  },
  {
    industry: "Healthcare",
    growth: "18%",
    volatility: "medium",
    topSkills: ["Data Analysis", "AI/ML", "Project Management"]
  },
  {
    industry: "Finance",
    growth: "15%",
    volatility: "medium",
    topSkills: ["Cybersecurity", "Data Analysis", "Python"]
  }
];

const marketInsights = {
  emergingSkills: ["Generative AI", "Edge Computing", "Quantum Computing"],
  decliningSkills: ["Flash Development", "COBOL", "Perl"],
  stableSkills: ["SQL", "Project Management", "Communication"],
  volatileSkills: ["Blockchain", "AR/VR", "IoT"]
};

// Global variables
let trendsChart = null;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Get DOM elements
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  const browseBtn = document.getElementById('browseBtn');
  const uploadProgress = document.getElementById('uploadProgress');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const uploadSection = document.getElementById('uploadSection');
  const dashboardSection = document.getElementById('dashboardSection');
  const newAnalysisBtn = document.getElementById('newAnalysisBtn');
  const exportBtn = document.getElementById('exportBtn');
  const exportModal = document.getElementById('exportModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const exportPDF = document.getElementById('exportPDF');
  const exportCSV = document.getElementById('exportCSV');

  // Event Listeners
  browseBtn.addEventListener('click', function(e) {
    e.preventDefault();
    fileInput.click();
  });

  uploadArea.addEventListener('click', function(e) {
    e.preventDefault();
    fileInput.click();
  });

  fileInput.addEventListener('change', handleFileUpload);
  
  uploadArea.addEventListener('dragover', handleDragOver);
  uploadArea.addEventListener('drop', handleFileDrop);
  uploadArea.addEventListener('dragleave', handleDragLeave);
  
  newAnalysisBtn.addEventListener('click', resetAnalysis);
  exportBtn.addEventListener('click', showExportModal);
  modalClose.addEventListener('click', hideExportModal);
  modalOverlay.addEventListener('click', hideExportModal);
  exportPDF.addEventListener('click', exportToPDF);
  exportCSV.addEventListener('click', exportToCSV);

  // File Upload Handlers
  function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  }

  function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
  }

  function handleFileDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  }

  function handleFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  }

  function processFile(file) {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const fileName = file.name.toLowerCase();
    
    if (!allowedTypes.includes(file.type) && !fileName.match(/\.(pdf|doc|docx)$/i)) {
      alert('Please upload a PDF, DOC, or DOCX file.');
      return;
    }

    // Show progress
    uploadArea.style.display = 'none';
    uploadProgress.classList.remove('hidden');

    // Simulate upload progress
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress > 100) progress = 100;
      
      progressFill.style.width = progress + '%';
      progressText.textContent = `Processing resume... ${Math.round(progress)}%`;
      
      if (progress >= 100) {
        clearInterval(progressInterval);
        setTimeout(() => {
          analyzeResume(file);
        }, 800);
      }
    }, 150);
  }

  function analyzeResume(file) {
    // Simulate skill extraction (random selection from our skills data)
    const extractedSkills = getRandomSkills(5, 8);
    
    // Hide upload section and show dashboard
    uploadSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    
    // Display results with slight delays for better UX
    setTimeout(() => displaySkills(extractedSkills), 200);
    setTimeout(() => calculatePortfolioScore(extractedSkills), 600);
    setTimeout(() => renderTrendsChart(), 1000);
    setTimeout(() => displayIndustryInsights(), 1200);
    setTimeout(() => displayRecommendations(), 1400);
    
    // Scroll to dashboard
    setTimeout(() => {
      dashboardSection.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  }

  function getRandomSkills(min, max) {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...skillsData].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  function displaySkills(skills) {
    const skillsGrid = document.getElementById('skillsGrid');
    skillsGrid.innerHTML = '';
    
    skills.forEach((skill, index) => {
      const skillCard = document.createElement('div');
      skillCard.className = 'skill-card';
      skillCard.style.animationDelay = `${index * 100}ms`;
      
      const volatilityLevel = getVolatilityLevel(skill.volatility);
      const trendIcon = skill.trend === 'rising' ? '📈' : skill.trend === 'falling' ? '📉' : '➡️';
      
      skillCard.innerHTML = `
        <div class="skill-header">
          <h4 class="skill-name">${skill.skill}</h4>
          <span class="volatility-badge volatility-${volatilityLevel}">${skill.volatility.toFixed(1)}</span>
        </div>
        <div class="skill-metrics">
          <div class="metric-row">
            <span class="metric-label">Market Growth</span>
            <span class="metric-value trend-indicator">
              <span class="trend-arrow">${trendIcon}</span>
              ${skill.marketGrowth}%
            </span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Demand Level</span>
            <span class="metric-value">${skill.demandLevel.replace('-', ' ')}</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Avg. Salary</span>
            <span class="metric-value">${skill.averageSalary}</span>
          </div>
          <div class="metric-row">
            <span class="metric-label">Category</span>
            <span class="metric-value">${skill.category.replace('-', ' ')}</span>
          </div>
        </div>
      `;
      
      skillsGrid.appendChild(skillCard);
    });
  }

  function getVolatilityLevel(volatility) {
    if (volatility < 4) return 'low';
    if (volatility < 7) return 'medium';
    return 'high';
  }

  function calculatePortfolioScore(skills) {
    const avgVolatility = skills.reduce((sum, skill) => sum + skill.volatility, 0) / skills.length;
    const roundedScore = Math.round(avgVolatility * 10) / 10;
    
    const scoreValue = document.getElementById('scoreValue');
    
    // Animate score
    let currentScore = 0;
    const targetScore = roundedScore;
    const increment = targetScore / 50;
    
    const scoreInterval = setInterval(() => {
      currentScore += increment;
      if (currentScore >= targetScore) {
        currentScore = targetScore;
        clearInterval(scoreInterval);
      }
      scoreValue.textContent = currentScore.toFixed(1);
    }, 30);
    
    // Update score circle color and interpretation
    setTimeout(() => updateScoreDisplay(roundedScore), 1000);
  }

  function updateScoreDisplay(score) {
    const scoreCircle = document.getElementById('portfolioScore');
    const scoreInterpretation = document.getElementById('scoreInterpretation');
    let interpretation, color;
    
    if (score < 3.5) {
      interpretation = {
        title: "Low Volatility - Stable Portfolio",
        description: "Your skills are in stable, consistent demand. Consider adding some emerging technologies to boost your market competitiveness."
      };
      color = 'var(--color-success)';
    } else if (score < 6.5) {
      interpretation = {
        title: "Medium Volatility - Balanced Portfolio",
        description: "You have a good mix of stable and emerging skills. Your portfolio is well-positioned for current market demands."
      };
      color = 'var(--color-warning)';
    } else {
      interpretation = {
        title: "High Volatility - Dynamic Portfolio",
        description: "Your skills are in high-growth, rapidly evolving areas. Stay updated with latest trends to maintain your competitive edge."
      };
      color = 'var(--color-error)';
    }
    
    // Update score circle color
    const percentage = (score / 10) * 360;
    scoreCircle.style.background = `conic-gradient(${color} ${percentage}deg, var(--color-secondary) ${percentage}deg)`;
    
    // Update interpretation
    scoreInterpretation.innerHTML = `
      <h4>${interpretation.title}</h4>
      <p>${interpretation.description}</p>
    `;
  }

  function renderTrendsChart() {
    const ctx = document.getElementById('trendsChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (trendsChart) {
      trendsChart.destroy();
    }
    
    const chartData = {
      labels: skillsData.slice(0, 6).map(skill => skill.skill),
      datasets: [{
        label: 'Market Growth (%)',
        data: skillsData.slice(0, 6).map(skill => skill.marketGrowth),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
        borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
        borderWidth: 2
      }]
    };
    
    trendsChart = new Chart(ctx, {
      type: 'bar',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          title: {
            display: true,
            text: 'Market Growth by Skill',
            font: {
              size: 16,
              weight: 'bold'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Growth Percentage (%)'
            }
          },
          x: {
            ticks: {
              maxRotation: 45,
              minRotation: 45
            }
          }
        }
      }
    });
  }

  function displayIndustryInsights() {
    const industryGrid = document.getElementById('industryGrid');
    industryGrid.innerHTML = '';
    
    industryTrends.forEach(industry => {
      const industryCard = document.createElement('div');
      industryCard.className = 'industry-card';
      
      industryCard.innerHTML = `
        <h4 class="industry-name">${industry.industry}</h4>
        <div class="industry-growth">+${industry.growth}</div>
        <p class="metric-label">Volatility: ${industry.volatility}</p>
        <div class="industry-skills">
          ${industry.topSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
      `;
      
      industryGrid.appendChild(industryCard);
    });
  }

  function displayRecommendations() {
    const emergingSkills = document.getElementById('emergingSkills');
    const decliningSkills = document.getElementById('decliningSkills');
    const stableSkills = document.getElementById('stableSkills');
    
    // Emerging Skills
    emergingSkills.innerHTML = marketInsights.emergingSkills
      .map(skill => `<span class="skill-tag">${skill}</span>`)
      .join('');
    
    // Declining Skills
    decliningSkills.innerHTML = marketInsights.decliningSkills
      .map(skill => `<span class="skill-tag">${skill}</span>`)
      .join('');
    
    // Stable Skills
    stableSkills.innerHTML = marketInsights.stableSkills
      .map(skill => `<span class="skill-tag">${skill}</span>`)
      .join('');
  }

  function resetAnalysis() {
    // Reset file input
    fileInput.value = '';
    
    // Reset upload area
    uploadArea.style.display = 'block';
    uploadProgress.classList.add('hidden');
    progressFill.style.width = '0%';
    progressText.textContent = 'Uploading... 0%';
    
    // Show upload section, hide dashboard
    uploadSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    
    // Reset score display
    const scoreValue = document.getElementById('scoreValue');
    const scoreInterpretation = document.getElementById('scoreInterpretation');
    scoreValue.textContent = '0.0';
    scoreInterpretation.innerHTML = '<p>Calculating...</p>';
    
    // Destroy chart
    if (trendsChart) {
      trendsChart.destroy();
      trendsChart = null;
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showExportModal() {
    exportModal.classList.remove('hidden');
  }

  function hideExportModal() {
    exportModal.classList.add('hidden');
  }

  function exportToPDF() {
    // Simulate PDF export
    const loadingBtn = exportPDF;
    const originalText = loadingBtn.textContent;
    
    loadingBtn.textContent = 'Generating PDF...';
    loadingBtn.disabled = true;
    
    setTimeout(() => {
      alert('PDF report would be downloaded in a real application!');
      loadingBtn.textContent = originalText;
      loadingBtn.disabled = false;
      hideExportModal();
    }, 2000);
  }

  function exportToCSV() {
    // Simulate CSV export
    const loadingBtn = exportCSV;
    const originalText = loadingBtn.textContent;
    
    loadingBtn.textContent = 'Generating CSV...';
    loadingBtn.disabled = true;
    
    setTimeout(() => {
      alert('CSV data would be downloaded in a real application!');
      loadingBtn.textContent = originalText;
      loadingBtn.disabled = false;
      hideExportModal();
    }, 1500);
  }

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !exportModal.classList.contains('hidden')) {
      hideExportModal();
    }
  });
}