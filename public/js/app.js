/**
 * CV Analyzer - Upload & State Management
 * Handles file upload, drag & drop, and UI state transitions
 */

// DOM Elements
const uploadSection = document.getElementById('upload-section');
const loadingSection = document.getElementById('loading-section');
const dashboardSection = document.getElementById('dashboard-section');
const uploadArea = document.getElementById('upload-area');
const fileInput = document.getElementById('file-input');
const selectBtn = document.getElementById('select-btn');
const newAnalysisBtn = document.getElementById('new-analysis-btn');
const toggleJsonBtn = document.getElementById('toggle-json-btn');
const jsonContent = document.getElementById('json-content');

// Drag & Drop Event Handlers
uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
  uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadArea.classList.remove('drag-over');

  const file = e.dataTransfer.files[0];
  if (file && file.type === 'application/pdf') {
    uploadFile(file);
  } else {
    alert('Por favor sube un archivo PDF');
  }
});

// Click to Select File
selectBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    uploadFile(file);
  }
});

// Upload and Analyze File
async function uploadFile(file) {
  console.log('Uploading file:', file.name);

  // Show loading state
  uploadSection.classList.add('hidden');
  loadingSection.classList.remove('hidden');

  try {
    // Create FormData
    const formData = new FormData();
    formData.append('pdf', file);

    // Call API
    const response = await fetch('/api/analyze', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (data.success && data.result) {
      console.log('Analysis completed:', data.analysisId);

      // Show dashboard with result
      loadingSection.classList.add('hidden');
      dashboardSection.classList.remove('hidden');
      renderDashboard(data.result);
    } else {
      throw new Error(data.error || 'Error en el análisis');
    }

  } catch (error) {
    console.error('Error:', error);
    alert(`Error: ${error.message}`);
    resetToUpload();
  }
}

// Reset to Upload State
function resetToUpload() {
  loadingSection.classList.add('hidden');
  dashboardSection.classList.add('hidden');
  uploadSection.classList.remove('hidden');
  fileInput.value = '';
}

// New Analysis Button
newAnalysisBtn.addEventListener('click', resetToUpload);

// Toggle JSON Display
toggleJsonBtn.addEventListener('click', () => {
  if (jsonContent.classList.contains('hidden')) {
    jsonContent.classList.remove('hidden');
    toggleJsonBtn.textContent = 'Ocultar JSON';
  } else {
    jsonContent.classList.add('hidden');
    toggleJsonBtn.textContent = 'Mostrar JSON';
  }
});
