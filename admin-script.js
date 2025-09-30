// Admin Panel JavaScript

// Global variables for admin functionality
let currentSection = 'dashboard';
let selectedVideos = [];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
    loadVideosTable();
    setupAdminEventListeners();
});

// Initialize admin panel
function initializeAdmin() {
    // Show dashboard by default
    showSection('dashboard');
    
    // Update stats
    updateDashboardStats();
}

// Setup event listeners for admin panel
function setupAdminEventListeners() {
    // Upload form submission
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', handleVideoUpload);
    }

    // File upload drag and drop
    setupFileUploadHandlers();
    
    // Search and filter for manage videos
    const manageSearch = document.getElementById('manageSearch');
    const manageCategory = document.getElementById('manageCategory');
    
    if (manageSearch) {
        manageSearch.addEventListener('input', filterVideosTable);
    }
    
    if (manageCategory) {
        manageCategory.addEventListener('change', filterVideosTable);
    }
}

// Show specific admin section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Add active class to clicked menu item
    event.target.closest('.menu-item').classList.add('active');
    
    currentSection = sectionName;
    
    // Load section-specific data
    switch(sectionName) {
        case 'dashboard':
            updateDashboardStats();
            break;
        case 'manage':
            loadVideosTable();
            break;
    }
}

// Update dashboard statistics
function updateDashboardStats() {
    const totalVideos = videos.length;
    const totalViews = videos.reduce((sum, video) => {
        const views = parseFloat(video.views.replace(/[^\d.]/g, ''));
        const multiplier = video.views.includes('M') ? 1000000 : video.views.includes('K') ? 1000 : 1;
        return sum + (views * multiplier);
    }, 0);
    
    document.getElementById('totalVideos').textContent = totalVideos;
    document.getElementById('totalViews').textContent = formatNumber(totalViews);
}

// Format large numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Handle video upload
function handleVideoUpload(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const videoData = {
        title: formData.get('title'),
        description: formData.get('description'),
        category: formData.get('category'),
        tags: formData.get('tags')
    };
    
    // Validate required fields
    if (!videoData.title || !videoData.description || !videoData.category) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const videoFile = formData.get('video');
    const thumbnailFile = formData.get('thumbnail');
    
    if (!videoFile || videoFile.size === 0) {
        showNotification('Please select a video file', 'error');
        return;
    }
    
    // Check file size (500MB limit)
    if (videoFile.size > 500 * 1024 * 1024) {
        showNotification('Video file is too large. Maximum size is 500MB', 'error');
        return;
    }
    
    // Show upload progress
    showUploadProgress();
    
    // Simulate file upload process
    simulateUpload(videoData, videoFile, thumbnailFile);
}

// Simulate upload progress
function simulateUpload(videoData, videoFile, thumbnailFile) {
    const progressElement = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    const progressStatus = document.getElementById('progressStatus');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressElement.style.width = progress + '%';
        progressPercent.textContent = Math.round(progress) + '%';
        
        if (progress < 30) {
            progressStatus.textContent = 'Uploading video file...';
        } else if (progress < 60) {
            progressStatus.textContent = 'Processing video...';
        } else if (progress < 90) {
            progressStatus.textContent = 'Generating thumbnail...';
        } else {
            progressStatus.textContent = 'Finalizing upload...';
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                completeUpload(videoData, videoFile, thumbnailFile);
            }, 1000);
        }
    }, 200);
}

// Complete the upload process
function completeUpload(videoData, videoFile, thumbnailFile) {
    // Create video URL (in real implementation, this would be the uploaded file URL)
    const videoUrl = URL.createObjectURL(videoFile);
    
    // Create thumbnail URL
    let thumbnailUrl;
    if (thumbnailFile && thumbnailFile.size > 0) {
        thumbnailUrl = URL.createObjectURL(thumbnailFile);
    } else {
        // Generate placeholder thumbnail
        thumbnailUrl = `https://via.placeholder.com/400x225/667eea/ffffff?text=${encodeURIComponent(videoData.title)}`;
    }
    
    // Add video data
    videoData.videoUrl = videoUrl;
    videoData.thumbnail = thumbnailUrl;
    
    // Add to videos array
    addNewVideo(videoData);
    
    // Hide upload progress and show success
    hideUploadProgress();
    showNotification('Video uploaded successfully!', 'success');
    
    // Reset form
    resetForm();
    
    // Update dashboard stats
    updateDashboardStats();
}

// Show upload progress
function showUploadProgress() {
    document.getElementById('uploadForm').style.display = 'none';
    document.getElementById('uploadProgress').style.display = 'block';
}

// Hide upload progress
function hideUploadProgress() {
    document.getElementById('uploadForm').style.display = 'block';
    document.getElementById('uploadProgress').style.display = 'none';
    
    // Reset progress
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('progressPercent').textContent = '0%';
    document.getElementById('progressStatus').textContent = 'Preparing upload...';
}

// Reset upload form
function resetForm() {
    document.getElementById('uploadForm').reset();
    
    // Reset file upload areas
    document.querySelectorAll('.file-upload-area').forEach(area => {
        area.style.borderColor = '#ddd';
        area.style.backgroundColor = 'transparent';
    });
}

// Setup file upload handlers
function setupFileUploadHandlers() {
    const fileAreas = document.querySelectorAll('.file-upload-area');
    
    fileAreas.forEach(area => {
        const input = area.querySelector('input[type="file"]');
        
        // Drag and drop handlers
        area.addEventListener('dragover', (e) => {
            e.preventDefault();
            area.style.borderColor = '#667eea';
            area.style.backgroundColor = '#f8f9fa';
        });
        
        area.addEventListener('dragleave', (e) => {
            e.preventDefault();
            area.style.borderColor = '#ddd';
            area.style.backgroundColor = 'transparent';
        });
        
        area.addEventListener('drop', (e) => {
            e.preventDefault();
            area.style.borderColor = '#ddd';
            area.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                input.files = files;
                handleFileSelection(input, area);
            }
        });
        
        // File input change handler
        input.addEventListener('change', () => {
            handleFileSelection(input, area);
        });
    });
}

// Handle file selection
function handleFileSelection(input, area) {
    if (input.files.length > 0) {
        const file = input.files[0];
        const content = area.querySelector('.file-upload-content');
        
        content.innerHTML = `
            <i class="fas fa-check-circle" style="color: #00b894;"></i>
            <p><strong>File selected:</strong> ${file.name}</p>
            <p class="file-info">Size: ${formatFileSize(file.size)}</p>
        `;
        
        area.style.borderColor = '#00b894';
        area.style.backgroundColor = '#f8f9fa';
    }
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Load videos table
function loadVideosTable() {
    const tableBody = document.getElementById('videosTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    videos.forEach(video => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="checkbox" value="${video.id}" onchange="toggleVideoSelection(${video.id})"></td>
            <td><img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail-small"></td>
            <td>
                <strong>${video.title}</strong>
                <br>
                <small style="color: #636e72;">${video.description.substring(0, 50)}...</small>
            </td>
            <td><span class="video-category">${video.category}</span></td>
            <td>${video.views}</td>
            <td>${video.date}</td>
            <td>
                <div class="video-actions">
                    <button class="action-btn edit" onclick="editVideo(${video.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete" onclick="deleteVideo(${video.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Filter videos table
function filterVideosTable() {
    const searchTerm = document.getElementById('manageSearch').value.toLowerCase();
    const categoryFilter = document.getElementById('manageCategory').value;
    
    let filteredVideos = videos;
    
    if (searchTerm) {
        filteredVideos = filteredVideos.filter(video => 
            video.title.toLowerCase().includes(searchTerm) ||
            video.description.toLowerCase().includes(searchTerm)
        );
    }
    
    if (categoryFilter) {
        filteredVideos = filteredVideos.filter(video => video.category === categoryFilter);
    }
    
    // Update table with filtered results
    const tableBody = document.getElementById('videosTableBody');
    tableBody.innerHTML = '';
    
    filteredVideos.forEach(video => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="checkbox" value="${video.id}" onchange="toggleVideoSelection(${video.id})"></td>
            <td><img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail-small"></td>
            <td>
                <strong>${video.title}</strong>
                <br>
                <small style="color: #636e72;">${video.description.substring(0, 50)}...</small>
            </td>
            <td><span class="video-category">${video.category}</span></td>
            <td>${video.views}</td>
            <td>${video.date}</td>
            <td>
                <div class="video-actions">
                    <button class="action-btn edit" onclick="editVideo(${video.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete" onclick="deleteVideo(${video.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Toggle video selection
function toggleVideoSelection(videoId) {
    const index = selectedVideos.indexOf(videoId);
    if (index > -1) {
        selectedVideos.splice(index, 1);
    } else {
        selectedVideos.push(videoId);
    }
}

// Toggle select all
function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll');
    const checkboxes = document.querySelectorAll('#videosTableBody input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = selectAll.checked;
        const videoId = parseInt(checkbox.value);
        
        if (selectAll.checked) {
            if (!selectedVideos.includes(videoId)) {
                selectedVideos.push(videoId);
            }
        } else {
            const index = selectedVideos.indexOf(videoId);
            if (index > -1) {
                selectedVideos.splice(index, 1);
            }
        }
    });
}

// Edit video
function editVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;
    
    // Switch to upload section with video data pre-filled
    showSection('upload');
    
    // Pre-fill form
    document.getElementById('videoTitle').value = video.title;
    document.getElementById('videoDescription').value = video.description;
    document.getElementById('videoCategory').value = video.category;
    
    // Change form submit behavior for editing
    const uploadForm = document.getElementById('uploadForm');
    uploadForm.setAttribute('data-edit-id', videoId);
    
    // Change button text
    const submitBtn = uploadForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Video';
    
    showNotification('Video loaded for editing', 'info');
}

// Delete video
function deleteVideo(videoId) {
    if (confirm('Are you sure you want to delete this video?')) {
        const index = videos.findIndex(v => v.id === videoId);
        if (index > -1) {
            videos.splice(index, 1);
            currentVideos = [...videos];
            loadVideosTable();
            loadVideos(); // Refresh main page
            updateDashboardStats();
            showNotification('Video deleted successfully', 'success');
        }
    }
}

// Bulk delete
function bulkDelete() {
    if (selectedVideos.length === 0) {
        showNotification('Please select videos to delete', 'error');
        return;
    }
    
    if (confirm(`Are you sure you want to delete ${selectedVideos.length} video(s)?`)) {
        selectedVideos.forEach(videoId => {
            const index = videos.findIndex(v => v.id === videoId);
            if (index > -1) {
                videos.splice(index, 1);
            }
        });
        
        currentVideos = [...videos];
        selectedVideos = [];
        loadVideosTable();
        loadVideos(); // Refresh main page
        updateDashboardStats();
        showNotification(`${selectedVideos.length} video(s) deleted successfully`, 'success');
    }
}

// Export admin functions
window.showSection = showSection;
window.handleVideoUpload = handleVideoUpload;
window.resetForm = resetForm;
window.editVideo = editVideo;
window.deleteVideo = deleteVideo;
window.bulkDelete = bulkDelete;
window.toggleVideoSelection = toggleVideoSelection;
window.toggleSelectAll = toggleSelectAll;