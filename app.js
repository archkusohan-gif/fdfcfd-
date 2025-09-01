// Bangladesh SDG Framework - Interactive Application
// Data from the research project
const appData = {
  "metadata": {
    "title": "Transforming Bangladesh's Coastal Belt: Integrated SDG Framework",
    "author": "Architect Md. Sohanujjaman Sohan",
    "organization": "ShapeSpire Organisation",
    "lastUpdated": "2025-09-02",
    "dataPoints": 15847,
    "researchPeriod": "October 2024 - August 2025"
  },
  "heroStats": [
    {"label": "Seasonal Workers", "value": 35000, "suffix": "+", "color": "blue"},
    {"label": "Annual Industry Value", "value": 700, "suffix": "M BDT", "color": "green"},
    {"label": "SDGs Integrated", "value": 17, "suffix": "", "color": "purple"},
    {"label": "Global Impact Potential", "value": 570, "suffix": "M People", "color": "orange"}
  ],
  "summaryStats": [
    {
      "id": "population",
      "title": "Population Impact",
      "value": "35,000+",
      "subtitle": "Seasonal workers affected",
      "trend": "+12% annually",
      "color": "blue",
      "icon": "👥",
      "details": {
        "current": 35000,
        "projected": 50000,
        "growth_rate": 12,
        "demographics": {"male": 85, "female": 15, "youth": 40, "experienced": 60}
      }
    },
    {
      "id": "economic",
      "title": "Economic Value",
      "value": "৳600-800M",
      "subtitle": "Annual industry value",
      "trend": "80% national production",
      "color": "green",
      "icon": "💰",
      "details": {
        "min_value": 600000000,
        "max_value": 800000000,
        "national_share": 80,
        "employment_created": 35000,
        "value_chain_impact": 150000
      }
    },
    {
      "id": "climate",
      "title": "Climate Risk",
      "value": "77.33%",
      "subtitle": "Cyclone exposure rate",
      "trend": "Increasing with climate change",
      "color": "red",
      "icon": "🌪️",
      "details": {
        "cyclone_risk": 77.33,
        "flood_risk": 40.66,
        "sea_level_rise": 20.0,
        "economic_loss": 200000000
      }
    },
    {
      "id": "sdg",
      "title": "SDG Integration",
      "value": "All 17",
      "subtitle": "Goals addressed simultaneously",
      "trend": "First comprehensive framework",
      "color": "purple",
      "icon": "🎯",
      "details": {
        "goals_integrated": 17,
        "targets_addressed": 85,
        "indicators_tracked": 150,
        "innovation_score": 95
      }
    }
  ],
  "incomeDistribution": [
    {
      "category": "Boat Owners",
      "low_income": 28.57,
      "moderate_income": 40.47,
      "high_income": 30.96,
      "total_workers": 15000,
      "avg_annual_income": 250000,
      "debt_ratio": 65
    },
    {
      "category": "Laborers",
      "low_income": 14.81,
      "moderate_income": 39.81,
      "high_income": 45.38,
      "total_workers": 20000,
      "avg_annual_income": 120000,
      "debt_ratio": 45
    }
  ],
  "fishProcessing": [
    {
      "species": "Loitta",
      "processing_rate": 90.0,
      "market_value": "280-320 BDT/kg",
      "sustainability": "High Risk",
      "annual_volume": 2500,
      "export_potential": 40,
      "conservation_status": "Declining"
    },
    {
      "species": "Churi",
      "processing_rate": 88.66,
      "market_value": "250-290 BDT/kg",
      "sustainability": "High Risk",
      "annual_volume": 2200,
      "export_potential": 35,
      "conservation_status": "Stable"
    },
    {
      "species": "Faissa",
      "processing_rate": 42.67,
      "market_value": "180-220 BDT/kg",
      "sustainability": "Medium Risk",
      "annual_volume": 1800,
      "export_potential": 25,
      "conservation_status": "Improving"
    },
    {
      "species": "Rupchada",
      "processing_rate": 23.33,
      "market_value": "350-400 BDT/kg",
      "sustainability": "Critical Risk",
      "annual_volume": 800,
      "export_potential": 60,
      "conservation_status": "Critical"
    }
  ],
  "disasterVulnerability": [
    {
      "disaster_type": "Cyclone",
      "exposure_percent": 77.33,
      "severity": "Extreme",
      "economic_impact": "150,000-300,000 BDT",
      "frequency": "8-12 per decade",
      "preparedness_score": 30,
      "adaptation_measures": ["Early warning", "Cyclone shelters", "Evacuation plans"]
    },
    {
      "disaster_type": "Tidal Surge",
      "exposure_percent": 40.66,
      "severity": "High",
      "economic_impact": "50,000-100,000 BDT",
      "frequency": "15-20 per decade",
      "preparedness_score": 45,
      "adaptation_measures": ["Embankments", "Mangrove restoration"]
    },
    {
      "disaster_type": "Flooding",
      "exposure_percent": 20.0,
      "severity": "Moderate",
      "economic_impact": "75,000-150,000 BDT",
      "frequency": "5-8 per decade",
      "preparedness_score": 60,
      "adaptation_measures": ["Drainage systems", "Flood barriers"]
    },
    {
      "disaster_type": "River Erosion",
      "exposure_percent": 12.66,
      "severity": "Gradual",
      "economic_impact": "100,000-200,000 BDT",
      "frequency": "3-5 per decade",
      "preparedness_score": 25,
      "adaptation_measures": ["River training", "Protective works"]
    }
  ],
  "sdgFramework": [
    {
      "sdg_number": 1,
      "goal": "No Poverty",
      "target_intervention": "Microfinance cooperatives, asset ownership",
      "target_5_year": "60% poverty reduction",
      "success_metric": "Income increase, debt reduction",
      "current_progress": 25,
      "investment_required": 50000000,
      "beneficiaries": 15000
    },
    {
      "sdg_number": 5,
      "goal": "Gender Equality",
      "target_intervention": "Eco-tourism homestays, leadership roles",
      "target_5_year": "35% women employed",
      "success_metric": "400+ women engaged",
      "current_progress": 15,
      "investment_required": 25000000,
      "beneficiaries": 8000
    },
    {
      "sdg_number": 13,
      "goal": "Climate Action",
      "target_intervention": "Mangrove restoration, early warning",
      "target_5_year": "8,000+ tons CO₂ offset",
      "success_metric": "Carbon neutrality achievement",
      "current_progress": 40,
      "investment_required": 75000000,
      "beneficiaries": 43000000
    },
    {
      "sdg_number": 14,
      "goal": "Life Below Water",
      "target_intervention": "Sustainable fishing zones, marine reserves",
      "target_5_year": "50% stock recovery",
      "success_metric": "Biodiversity restoration",
      "current_progress": 30,
      "investment_required": 60000000,
      "beneficiaries": 35000
    }
  ],
  "timeSeriesData": {
    "populationGrowth": [
      {"year": 2020, "population": 28000, "projection": 28000},
      {"year": 2021, "population": 30000, "projection": 30500},
      {"year": 2022, "population": 32000, "projection": 33000},
      {"year": 2023, "population": 34000, "projection": 35500},
      {"year": 2024, "population": 35000, "projection": 38000},
      {"year": 2025, "population": 37000, "projection": 40500}
    ],
    "economicGrowth": [
      {"year": 2020, "value": 500, "projection": 500},
      {"year": 2021, "value": 580, "projection": 590},
      {"year": 2022, "value": 650, "projection": 680},
      {"year": 2023, "value": 720, "projection": 770},
      {"year": 2024, "value": 780, "projection": 860},
      {"year": 2025, "value": 820, "projection": 950}
    ]
  },
  "investmentAnalysis": [
    {"category": "Infrastructure Development", "year_1_2": 2500000, "year_3_5": 3000000, "year_6_10": 1500000},
    {"category": "Eco-tourism Revenue", "year_1_2": 50000, "year_3_5": 250000, "year_6_10": 500000},
    {"category": "Employment Creation", "year_1_2": 200, "year_3_5": 600, "year_6_10": 1200},
    {"category": "Carbon Offset Sales", "year_1_2": 25000, "year_3_5": 100000, "year_6_10": 200000},
    {"category": "Healthcare Savings", "year_1_2": 100000, "year_3_5": 300000, "year_6_10": 500000},
    {"category": "Disaster Loss Reduction", "year_1_2": 500000, "year_3_5": 1200000, "year_6_10": 2000000}
  ]
};

// SDG Colors and Details
const sdgDetails = {
  1: { color: '#E5243B', icon: '🚫', title: 'No Poverty' },
  2: { color: '#DDA63A', icon: '🌾', title: 'Zero Hunger' },
  3: { color: '#4C9F38', icon: '🏥', title: 'Good Health' },
  4: { color: '#C5192D', icon: '🎓', title: 'Quality Education' },
  5: { color: '#FF3A21', icon: '⚖️', title: 'Gender Equality' },
  6: { color: '#26BDE2', icon: '💧', title: 'Clean Water' },
  7: { color: '#FCC30B', icon: '⚡', title: 'Clean Energy' },
  8: { color: '#A21942', icon: '💼', title: 'Decent Work' },
  9: { color: '#FD6925', icon: '🏭', title: 'Industry Innovation' },
  10: { color: '#DD1367', icon: '📊', title: 'Reduced Inequalities' },
  11: { color: '#FD9D24', icon: '🏙️', title: 'Sustainable Cities' },
  12: { color: '#BF8B2E', icon: '♻️', title: 'Responsible Consumption' },
  13: { color: '#3F7E44', icon: '🌍', title: 'Climate Action' },
  14: { color: '#0A97D9', icon: '🌊', title: 'Life Below Water' },
  15: { color: '#56C02B', icon: '🌱', title: 'Life on Land' },
  16: { color: '#00689D', icon: '⚖️', title: 'Peace & Justice' },
  17: { color: '#19486A', icon: '🤝', title: 'Partnerships' }
};

// Global state
let currentStakeholder = 'policyMaker';
let charts = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeHeroStats();
    initializeSDGWheel();
    initializeDataTables();
    initializeCharts();
    initializeCalculator();
    initializeModals();
    initializeSDGFramework();
    initializeExportFunctionality();
    initializeSearch();
    
    // Show dashboard by default
    showSection('dashboard');
});

// Navigation functionality
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const section = item.dataset.section;
            showSection(section);
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Hero stats animation
function initializeHeroStats() {
    const statItems = document.querySelectorAll('.stat-item');
    
    statItems.forEach((item, index) => {
        const target = parseInt(item.dataset.target);
        const numberElement = item.querySelector('.stat-number');
        
        setTimeout(() => {
            animateCounter(numberElement, 0, target, 2000);
        }, index * 300);
    });
}

function animateCounter(element, start, end, duration) {
    const increment = (end - start) / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// SDG Wheel initialization
function initializeSDGWheel() {
    createSDGWheel('.sdg-segments', 350);
    createSDGWheel('.sdg-segments-large', 500);
    
    // Add click handlers for large wheel
    setTimeout(() => {
        const largeSegments = document.querySelectorAll('.sdg-segments-large .sdg-segment');
        largeSegments.forEach(segment => {
            segment.addEventListener('click', () => {
                const sdgNumber = parseInt(segment.dataset.sdg);
                showSDGDetails(sdgNumber);
            });
        });
    }, 100);
}

function createSDGWheel(selector, size) {
    const container = document.querySelector(selector);
    if (!container) return;
    
    const radius = (size / 2) - 40;
    const centerX = size / 2;
    const centerY = size / 2;
    
    for (let i = 1; i <= 17; i++) {
        const angle = (i - 1) * (360 / 17) - 90;
        const radian = (angle * Math.PI) / 180;
        
        const x = centerX + radius * Math.cos(radian) - 30;
        const y = centerY + radius * Math.sin(radian) - 30;
        
        const segment = document.createElement('div');
        segment.className = 'sdg-segment';
        segment.style.left = x + 'px';
        segment.style.top = y + 'px';
        segment.style.backgroundColor = sdgDetails[i].color;
        segment.dataset.sdg = i;
        segment.innerHTML = i;
        segment.title = sdgDetails[i].title;
        
        container.appendChild(segment);
    }
}

function showSDGDetails(sdgNumber) {
    const detailCard = document.getElementById('sdgDetailCard');
    const sdgData = appData.sdgFramework.find(item => item.sdg_number === sdgNumber);
    const sdgInfo = sdgDetails[sdgNumber];
    
    if (sdgData && sdgInfo) {
        detailCard.innerHTML = `
            <div class="detail-header">
                <div class="sdg-icon" style="background-color: ${sdgInfo.color}20; color: ${sdgInfo.color}">
                    ${sdgInfo.icon}
                </div>
                <div>
                    <h3>SDG ${sdgNumber}: ${sdgData.goal}</h3>
                    <p>${sdgData.target_intervention}</p>
                </div>
            </div>
            <div class="sdg-metrics">
                <div class="metric-item">
                    <strong>5-Year Target:</strong> ${sdgData.target_5_year}
                </div>
                <div class="metric-item">
                    <strong>Current Progress:</strong> ${sdgData.current_progress}%
                </div>
                <div class="metric-item">
                    <strong>Investment Required:</strong> ৳${(sdgData.investment_required / 1000000).toFixed(0)}M
                </div>
                <div class="metric-item">
                    <strong>Beneficiaries:</strong> ${sdgData.beneficiaries.toLocaleString()}
                </div>
                <div class="metric-item">
                    <strong>Success Metric:</strong> ${sdgData.success_metric}
                </div>
            </div>
        `;
    }
}

// Data tables initialization
function initializeDataTables() {
    populateIncomeTable();
    populateFishTable();
    populateDisasterTable();
}

function populateIncomeTable() {
    const tbody = document.getElementById('incomeTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = appData.incomeDistribution.map(row => `
        <tr>
            <td><strong>${row.category}</strong></td>
            <td>${row.low_income.toFixed(2)}%</td>
            <td>${row.moderate_income.toFixed(2)}%</td>
            <td>${row.high_income.toFixed(2)}%</td>
            <td>${row.total_workers.toLocaleString()}</td>
            <td>৳${row.avg_annual_income.toLocaleString()}</td>
            <td>${row.debt_ratio}%</td>
        </tr>
    `).join('');
}

function populateFishTable() {
    const tbody = document.getElementById('fishTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = appData.fishProcessing.map(row => `
        <tr>
            <td><strong>${row.species}</strong></td>
            <td>${row.processing_rate.toFixed(2)}%</td>
            <td>${row.market_value}</td>
            <td><span class="status status--${row.sustainability.includes('High') ? 'error' : row.sustainability.includes('Critical') ? 'error' : 'warning'}">${row.sustainability}</span></td>
            <td>${row.annual_volume.toLocaleString()} tons</td>
            <td>${row.export_potential}%</td>
            <td>${row.conservation_status}</td>
        </tr>
    `).join('');
}

function populateDisasterTable() {
    const tbody = document.getElementById('disasterTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = appData.disasterVulnerability.map(row => `
        <tr>
            <td><strong>${row.disaster_type}</strong></td>
            <td>${row.exposure_percent.toFixed(2)}%</td>
            <td><span class="status status--${row.severity === 'Extreme' ? 'error' : row.severity === 'High' ? 'warning' : 'info'}">${row.severity}</span></td>
            <td>${row.economic_impact}</td>
            <td>${row.frequency}</td>
            <td>${row.preparedness_score}%</td>
            <td>${row.adaptation_measures.join(', ')}</td>
        </tr>
    `).join('');
}

// Charts initialization
function initializeCharts() {
    createMiniCharts();
    createMainCharts();
}

function createMiniCharts() {
    // Population mini chart
    const populationCtx = document.getElementById('populationChart');
    if (populationCtx) {
        charts.population = new Chart(populationCtx, {
            type: 'line',
            data: {
                labels: appData.timeSeriesData.populationGrowth.map(d => d.year),
                datasets: [{
                    data: appData.timeSeriesData.populationGrowth.map(d => d.population),
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { display: false },
                    y: { display: false }
                },
                elements: { point: { radius: 0 } }
            }
        });
    }
    
    // Economic mini chart
    const economicCtx = document.getElementById('economicChart');
    if (economicCtx) {
        charts.economic = new Chart(economicCtx, {
            type: 'bar',
            data: {
                labels: appData.timeSeriesData.economicGrowth.map(d => d.year),
                datasets: [{
                    data: appData.timeSeriesData.economicGrowth.map(d => d.value),
                    backgroundColor: '#FFC185'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { display: false },
                    y: { display: false }
                }
            }
        });
    }
    
    // Climate mini chart
    const climateCtx = document.getElementById('climateChart');
    if (climateCtx) {
        charts.climate = new Chart(climateCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [77.33, 22.67],
                    backgroundColor: ['#B4413C', '#ECEBD5']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                cutout: '70%'
            }
        });
    }
    
    // SDG Progress mini chart
    const sdgCtx = document.getElementById('sdgProgressChart');
    if (sdgCtx) {
        charts.sdgProgress = new Chart(sdgCtx, {
            type: 'radar',
            data: {
                labels: ['Progress', 'Investment', 'Impact', 'Innovation'],
                datasets: [{
                    data: [78, 65, 85, 95],
                    backgroundColor: 'rgba(31, 184, 205, 0.2)',
                    borderColor: '#1FB8CD',
                    pointBackgroundColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    r: {
                        display: false,
                        max: 100
                    }
                }
            }
        });
    }
}

function createMainCharts() {
    // Income Distribution Chart
    const incomeCtx = document.getElementById('incomeDistributionChart');
    if (incomeCtx) {
        charts.incomeDistribution = new Chart(incomeCtx, {
            type: 'bar',
            data: {
                labels: appData.incomeDistribution.map(d => d.category),
                datasets: [
                    {
                        label: 'Low Income',
                        data: appData.incomeDistribution.map(d => d.low_income),
                        backgroundColor: '#B4413C'
                    },
                    {
                        label: 'Moderate Income',
                        data: appData.incomeDistribution.map(d => d.moderate_income),
                        backgroundColor: '#FFC185'
                    },
                    {
                        label: 'High Income',
                        data: appData.incomeDistribution.map(d => d.high_income),
                        backgroundColor: '#1FB8CD'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: false },
                    legend: { position: 'top' }
                },
                scales: {
                    x: { stacked: true },
                    y: { 
                        stacked: true,
                        title: { display: true, text: 'Percentage (%)' }
                    }
                }
            }
        });
    }
    
    // Disaster Exposure Chart
    const disasterCtx = document.getElementById('disasterExposureChart');
    if (disasterCtx) {
        charts.disasterExposure = new Chart(disasterCtx, {
            type: 'pie',
            data: {
                labels: appData.disasterVulnerability.map(d => d.disaster_type),
                datasets: [{
                    data: appData.disasterVulnerability.map(d => d.exposure_percent),
                    backgroundColor: ['#B4413C', '#FFC185', '#1FB8CD', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right' },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // SDG Progress Radar
    const sdgRadarCtx = document.getElementById('sdgProgressRadarChart');
    if (sdgRadarCtx) {
        charts.sdgRadar = new Chart(sdgRadarCtx, {
            type: 'radar',
            data: {
                labels: appData.sdgFramework.map(d => `SDG ${d.sdg_number}`),
                datasets: [{
                    label: 'Current Progress',
                    data: appData.sdgFramework.map(d => d.current_progress),
                    backgroundColor: 'rgba(31, 184, 205, 0.2)',
                    borderColor: '#1FB8CD',
                    pointBackgroundColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { stepSize: 20 }
                    }
                }
            }
        });
    }
    
    // Investment Timeline Chart
    const investmentCtx = document.getElementById('investmentTimelineChart');
    if (investmentCtx) {
        charts.investment = new Chart(investmentCtx, {
            type: 'line',
            data: {
                labels: appData.investmentAnalysis.map(d => d.category),
                datasets: [
                    {
                        label: 'Year 1-2',
                        data: appData.investmentAnalysis.map(d => d.year_1_2),
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        fill: true
                    },
                    {
                        label: 'Year 3-5',
                        data: appData.investmentAnalysis.map(d => d.year_3_5),
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.1)',
                        fill: true
                    },
                    {
                        label: 'Year 6-10',
                        data: appData.investmentAnalysis.map(d => d.year_6_10),
                        borderColor: '#B4413C',
                        backgroundColor: 'rgba(180, 65, 60, 0.1)',
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: {
                    x: { title: { display: true, text: 'Investment Categories' } },
                    y: { title: { display: true, text: 'Amount (BDT)' } }
                }
            }
        });
    }
    
    // Time Series Chart
    const timeSeriesCtx = document.getElementById('timeSeriesChart');
    if (timeSeriesCtx) {
        charts.timeSeries = new Chart(timeSeriesCtx, {
            type: 'line',
            data: {
                labels: appData.timeSeriesData.populationGrowth.map(d => d.year),
                datasets: [
                    {
                        label: 'Population (Actual)',
                        data: appData.timeSeriesData.populationGrowth.map(d => d.population),
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        yAxisID: 'y'
                    },
                    {
                        label: 'Population (Projected)',
                        data: appData.timeSeriesData.populationGrowth.map(d => d.projection),
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        borderDash: [5, 5],
                        yAxisID: 'y'
                    },
                    {
                        label: 'Economic Value (M BDT)',
                        data: appData.timeSeriesData.economicGrowth.map(d => d.value),
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.1)',
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: { legend: { position: 'top' } },
                scales: {
                    x: { title: { display: true, text: 'Year' } },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: { display: true, text: 'Population' }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: { display: true, text: 'Economic Value (M BDT)' },
                        grid: { drawOnChartArea: false }
                    }
                }
            }
        });
    }
    
    // Fish Processing Chart
    const fishCtx = document.getElementById('fishProcessingChart');
    if (fishCtx) {
        charts.fishProcessing = new Chart(fishCtx, {
            type: 'bar',
            data: {
                labels: appData.fishProcessing.map(d => d.species),
                datasets: [{
                    label: 'Processing Rate (%)',
                    data: appData.fishProcessing.map(d => d.processing_rate),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { 
                        beginAtZero: true,
                        max: 100,
                        title: { display: true, text: 'Processing Rate (%)' }
                    }
                }
            }
        });
    }
}

// Impact Calculator
function initializeCalculator() {
    const investmentSlider = document.getElementById('investmentAmount');
    const timeSlider = document.getElementById('timeHorizon');
    const focusSelect = document.getElementById('focusArea');
    
    if (investmentSlider) {
        investmentSlider.addEventListener('input', updateCalculator);
        updateSliderValue(investmentSlider, '৳', 'M');
    }
    
    if (timeSlider) {
        timeSlider.addEventListener('input', updateCalculator);
        updateSliderValue(timeSlider, '', ' Years');
    }
    
    if (focusSelect) {
        focusSelect.addEventListener('change', updateCalculator);
    }
    
    // Initialize scenario chart
    createScenarioChart();
    updateCalculator();
}

function updateSliderValue(slider, prefix = '', suffix = '') {
    const valueElement = slider.parentElement.querySelector('.slider-value');
    if (valueElement) {
        valueElement.textContent = prefix + slider.value + suffix;
    }
}

function updateCalculator() {
    const investment = parseInt(document.getElementById('investmentAmount')?.value || 300);
    const timeHorizon = parseInt(document.getElementById('timeHorizon')?.value || 5);
    const focusArea = document.getElementById('focusArea')?.value || 'balanced';
    
    // Update slider values
    updateSliderValue(document.getElementById('investmentAmount'), '৳', 'M');
    updateSliderValue(document.getElementById('timeHorizon'), '', ' Years');
    
    // Calculate impacts
    const baseMultiplier = investment / 300; // Base investment is 300M
    const timeMultiplier = timeHorizon / 5; // Base time is 5 years
    
    let focusMultipliers = {
        balanced: { beneficiaries: 1.0, roi: 1.0, carbon: 1.0, sdg: 1.0 },
        climate: { beneficiaries: 0.8, roi: 0.9, carbon: 1.5, sdg: 1.1 },
        economic: { beneficiaries: 1.2, roi: 1.4, carbon: 0.7, sdg: 0.9 },
        social: { beneficiaries: 1.3, roi: 0.8, carbon: 0.8, sdg: 1.2 },
        environmental: { beneficiaries: 0.9, roi: 0.9, carbon: 1.4, sdg: 1.1 }
    };
    
    const multipliers = focusMultipliers[focusArea];
    
    // Update results
    const beneficiaries = Math.floor(101000 * baseMultiplier * multipliers.beneficiaries);
    const roi = Math.floor(340 * multipliers.roi * timeMultiplier);
    const carbon = Math.floor(8000 * baseMultiplier * multipliers.carbon);
    const sdgScore = Math.floor(78 * multipliers.sdg);
    
    document.getElementById('beneficiariesResult').textContent = beneficiaries.toLocaleString();
    document.getElementById('roiResult').textContent = roi + '%';
    document.getElementById('carbonResult').textContent = carbon.toLocaleString();
    document.getElementById('sdgResult').textContent = sdgScore + '%';
    
    // Update scenario chart
    updateScenarioChart(investment, timeHorizon, focusArea);
}

function createScenarioChart() {
    const ctx = document.getElementById('scenarioChart');
    if (!ctx) return;
    
    charts.scenario = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Beneficiaries', 'Economic Return', 'Carbon Offset', 'SDG Progress', 'Innovation Score'],
            datasets: [
                {
                    label: 'Current Scenario',
                    data: [85, 75, 80, 78, 90],
                    backgroundColor: 'rgba(31, 184, 205, 0.2)',
                    borderColor: '#1FB8CD',
                    pointBackgroundColor: '#1FB8CD'
                },
                {
                    label: 'Projected Scenario',
                    data: [95, 85, 90, 88, 95],
                    backgroundColor: 'rgba(255, 193, 133, 0.2)',
                    borderColor: '#FFC185',
                    pointBackgroundColor: '#FFC185'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { stepSize: 20 }
                }
            }
        }
    });
}

function updateScenarioChart(investment, timeHorizon, focusArea) {
    if (!charts.scenario) return;
    
    const baseValues = [85, 75, 80, 78, 90];
    const multiplier = (investment / 300) * (timeHorizon / 5);
    
    const newValues = baseValues.map(val => Math.min(100, Math.floor(val * multiplier)));
    
    charts.scenario.data.datasets[1].data = newValues;
    charts.scenario.update();
}

// Modal functionality
function initializeModals() {
    // Stakeholder selector
    const stakeholderSelector = document.getElementById('stakeholderSelector');
    if (stakeholderSelector) {
        stakeholderSelector.addEventListener('click', () => {
            openModal('stakeholderModal');
        });
    }
    
    // Stakeholder options
    const stakeholderOptions = document.querySelectorAll('.stakeholder-option');
    stakeholderOptions.forEach(option => {
        option.addEventListener('click', () => {
            const stakeholder = option.dataset.stakeholder;
            selectStakeholder(stakeholder);
            closeModal('stakeholderModal');
        });
    });
    
    // Citation generator
    const generateCitation = document.getElementById('generateCitation');
    if (generateCitation) {
        generateCitation.addEventListener('click', () => {
            openModal('citationModal');
        });
    }
    
    // Copy citation buttons
    const copyCitationBtns = document.querySelectorAll('.copy-citation');
    copyCitationBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const citationText = btn.previousElementSibling.textContent;
            navigator.clipboard.writeText(citationText).then(() => {
                btn.textContent = 'Copied!';
                setTimeout(() => btn.textContent = 'Copy', 2000);
            });
        });
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

function selectStakeholder(stakeholder) {
    currentStakeholder = stakeholder;
    
    const stakeholderNames = {
        policyMaker: 'Policy Maker',
        investor: 'Investor',
        researcher: 'Researcher',
        community: 'Community',
        military: 'Military Partnership'
    };
    
    const selectorText = document.querySelector('#stakeholderSelector span');
    if (selectorText) {
        selectorText.textContent = stakeholderNames[stakeholder];
    }
    
    // Update stakeholder options
    const options = document.querySelectorAll('.stakeholder-option');
    options.forEach(option => {
        option.classList.toggle('active', option.dataset.stakeholder === stakeholder);
    });
}

// SDG Framework
function initializeSDGFramework() {
    const clusterList = document.getElementById('clusterList');
    if (clusterList) {
        const clusters = [
            'Economic Empowerment Cluster',
            'Environmental Restoration Cluster',
            'Social Development Cluster',
            'Governance & Partnership Cluster'
        ];
        
        clusterList.innerHTML = clusters.map(cluster => `
            <div class="cluster-item">${cluster}</div>
        `).join('');
    }
    
    // Update progress circle
    updateProgressCircle();
}

function updateProgressCircle() {
    const circle = document.getElementById('progressCircle');
    if (circle) {
        const circumference = 2 * Math.PI * 50;
        const progress = 78;
        const offset = circumference - (progress / 100) * circumference;
        
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = offset;
    }
}

// Export functionality
function initializeExportFunctionality() {
    const exportButtons = document.querySelectorAll('[data-format]');
    exportButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const format = btn.dataset.format;
            exportData(format);
        });
    });
    
    const generateShareLink = document.getElementById('generateShareLink');
    if (generateShareLink) {
        generateShareLink.addEventListener('click', generateShareableLink);
    }
    
    const apiDocs = document.getElementById('apiDocs');
    if (apiDocs) {
        apiDocs.addEventListener('click', showApiDocs);
    }
}

function exportData(format) {
    // Simulate export functionality
    const loadingBtn = event.target;
    const originalText = loadingBtn.innerHTML;
    
    loadingBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    loadingBtn.disabled = true;
    
    setTimeout(() => {
        switch (format) {
            case 'csv':
                downloadCSV();
                break;
            case 'excel':
                downloadExcel();
                break;
            case 'pdf':
                generatePDFReport();
                break;
            case 'json':
                downloadJSON();
                break;
            case 'png':
                exportChartsAsPNG();
                break;
            case 'svg':
                exportChartsAsSVG();
                break;
            case 'pptx':
                generatePowerPoint();
                break;
        }
        
        loadingBtn.innerHTML = originalText;
        loadingBtn.disabled = false;
    }, 2000);
}

function downloadCSV() {
    const csvData = convertToCSV(appData.incomeDistribution);
    downloadFile(csvData, 'bangladesh-sdg-data.csv', 'text/csv');
}

function downloadJSON() {
    const jsonData = JSON.stringify(appData, null, 2);
    downloadFile(jsonData, 'bangladesh-sdg-data.json', 'application/json');
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

function convertToCSV(data) {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');
    
    return csvContent;
}

function generateShareableLink() {
    const url = window.location.href + '?stakeholder=' + currentStakeholder;
    navigator.clipboard.writeText(url).then(() => {
        const btn = event.target;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Link Copied!';
        setTimeout(() => btn.innerHTML = originalText, 2000);
    });
}

function showApiDocs() {
    alert('API Documentation:\n\nEndpoints:\n- GET /api/data - Returns all research data\n- GET /api/sdg/{id} - Returns specific SDG data\n- GET /api/charts/{type} - Returns chart data\n\nAuthentication: API Key required\nRate Limit: 1000 requests/hour');
}

// Search functionality
function initializeSearch() {
    const globalSearch = document.getElementById('globalSearch');
    const dataSearch = document.getElementById('dataSearch');
    
    if (globalSearch) {
        globalSearch.addEventListener('input', performGlobalSearch);
    }
    
    if (dataSearch) {
        dataSearch.addEventListener('input', performDataSearch);
    }
}

function performGlobalSearch(event) {
    const query = event.target.value.toLowerCase();
    if (query.length < 2) return;
    
    // Simple search implementation
    console.log('Searching for:', query);
    // In a real application, this would search through all data and highlight results
}

function performDataSearch(event) {
    const query = event.target.value.toLowerCase();
    const tables = document.querySelectorAll('.data-table tbody tr');
    
    tables.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

// Utility functions
function formatNumber(num) {
    return new Intl.NumberFormat().format(num);
}

function formatCurrency(num) {
    return '৳' + new Intl.NumberFormat().format(num);
}

// Additional export functions (placeholders)
function downloadExcel() {
    console.log('Generating Excel file...');
}

function generatePDFReport() {
    console.log('Generating PDF report...');
}

function exportChartsAsPNG() {
    console.log('Exporting charts as PNG...');
}

function exportChartsAsSVG() {
    console.log('Exporting charts as SVG...');
}

function generatePowerPoint() {
    console.log('Generating PowerPoint presentation...');
}

// Make functions globally available for HTML onclick handlers
window.openModal = openModal;
window.closeModal = closeModal;