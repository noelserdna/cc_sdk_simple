/**
 * CV Analyzer - Dashboard Rendering (Lite Mode)
 * Versión optimizada con solo candidate_info + radar chart
 */

/**
 * Main render function - Lite version
 */
function renderDashboard(result) {
  renderCandidateInfo(result);
  renderRadarChart(result.dimension_scores);
  renderJSON(result);
}

/**
 * Render Candidate Information
 */
function renderCandidateInfo(result) {
  const summaryContent = document.getElementById('summary-content');
  const { candidate_info, seniority_level, overall_score } = result;

  // Update candidate name in header
  const candidateName = candidate_info.name || 'Resultado del Análisis';
  document.getElementById('candidate-name').textContent = candidateName;

  // Determine overall score badge color
  let scoreClass = '';
  let scoreLabel = '';
  if (overall_score !== undefined && overall_score !== null) {
    if (overall_score >= 8.5) {
      scoreClass = 'expert';
      scoreLabel = 'Expert';
    } else if (overall_score >= 7) {
      scoreClass = 'senior';
      scoreLabel = 'Senior';
    } else if (overall_score >= 5) {
      scoreClass = 'mid';
      scoreLabel = 'Mid-Level';
    } else if (overall_score >= 3) {
      scoreClass = 'junior-plus';
      scoreLabel = 'Junior+';
    } else {
      scoreClass = 'junior';
      scoreLabel = 'Junior';
    }
  }

  summaryContent.innerHTML = `
    <div class="summary-item">
      <strong>Candidato:</strong> ${candidate_info.name || 'No especificado'}
    </div>
    <div class="summary-item">
      <strong>Contacto:</strong> ${formatContact(candidate_info)}
    </div>
    <div class="summary-item">
      <strong>Ubicación:</strong> ${candidate_info.location || 'No especificado'}
    </div>
    <div class="summary-item">
      <strong>Rol:</strong> ${candidate_info.title || 'No especificado'}
    </div>
    <div class="summary-item">
      <strong>Nivel:</strong>
      <span class="badge badge-${seniority_level.toLowerCase()}">
        ${seniority_level}
      </span>
    </div>
    ${overall_score !== undefined && overall_score !== null ? `
    <div class="summary-item">
      <strong>Puntuación Global:</strong>
      <span class="badge badge-score badge-score-${scoreClass}">
        ${overall_score.toFixed(1)} / 10 - ${scoreLabel}
      </span>
    </div>
    ` : ''}
  `;
}

/**
 * Format contact information
 */
function formatContact(candidateInfo) {
  if (!candidateInfo) {
    return 'No especificado';
  }

  const parts = [];
  if (candidateInfo.email) parts.push(candidateInfo.email);
  if (candidateInfo.phone) parts.push(candidateInfo.phone);
  if (candidateInfo.linkedin) {
    const linkedinUrl = candidateInfo.linkedin.startsWith('http')
      ? candidateInfo.linkedin
      : `https://${candidateInfo.linkedin}`;
    parts.push(`<a href="${linkedinUrl}" target="_blank">LinkedIn</a>`);
  }
  if (candidateInfo.github) {
    const githubUrl = candidateInfo.github.startsWith('http')
      ? candidateInfo.github
      : `https://${candidateInfo.github}`;
    parts.push(`<a href="${githubUrl}" target="_blank">GitHub</a>`);
  }
  if (candidateInfo.website) {
    const websiteUrl = candidateInfo.website.startsWith('http')
      ? candidateInfo.website
      : `https://${candidateInfo.website}`;
    parts.push(`<a href="${websiteUrl}" target="_blank">Website</a>`);
  }
  return parts.length > 0 ? parts.join(' | ') : 'No especificado';
}

/**
 * Global variable to store chart instance
 */
let radarChartInstance = null;

/**
 * Render Radar Chart for Dimension Scores
 */
function renderRadarChart(scores) {
  const canvas = document.getElementById('radar-chart');
  const ctx = canvas.getContext('2d');

  // Destroy existing chart if it exists
  if (radarChartInstance) {
    radarChartInstance.destroy();
    radarChartInstance = null;
  }

  // Filter only non-null scores
  const validScores = Object.entries(scores)
    .filter(([_, value]) => value !== null && value !== 'N/E' && typeof value === 'number')
    .slice(0, 24); // Show all 24 dimensions

  if (validScores.length === 0) {
    canvas.parentElement.innerHTML = '<p>No hay datos de dimensiones disponibles</p>';
    return;
  }

  // Format labels (snake_case to Title Case)
  const labels = validScores.map(([key, _]) =>
    key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  );

  const data = validScores.map(([_, value]) => value);

  // Create new chart and store reference
  radarChartInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label: 'Score (0-10)',
        data,
        backgroundColor: 'rgba(33, 150, 243, 0.2)',
        borderColor: 'rgba(33, 150, 243, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(33, 150, 243, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(33, 150, 243, 1)'
      }]
    },
    options: {
      scales: {
        r: {
          min: 0,
          max: 10,
          ticks: { stepSize: 2 }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      }
    }
  });
}

/**
 * Render JSON (collapsed by default)
 */
function renderJSON(result) {
  const jsonContent = document.getElementById('json-content');
  jsonContent.textContent = JSON.stringify(result, null, 2);
}
