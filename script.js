// Sample video data
let videos = [
    {
        id: 1,
        title: "Beautiful Nature Documentary",
        description: "Explore the wonders of nature in this stunning documentary featuring wildlife and landscapes from around the world.",
        thumbnail: "https://via.placeholder.com/400x225/4a90e2/ffffff?text=Nature+Documentary",
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        category: "education",
        views: "1.2M views",
        date: "2 days ago"
    },
    {
        id: 2,
        title: "Cooking Masterclass",
        description: "Learn to cook delicious meals with professional chef techniques and secret recipes.",
        thumbnail: "https://via.placeholder.com/400x225/e74c3c/ffffff?text=Cooking+Show",
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        category: "entertainment",
        views: "850K views",
        date: "1 week ago"
    },
    {
        id: 3,
        title: "Latest Technology News",
        description: "Stay updated with the latest trends and innovations in technology and gadgets.",
        thumbnail: "https://via.placeholder.com/400x225/2ecc71/ffffff?text=Tech+News",
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        category: "news",
        views: "2.1M views",
        date: "3 days ago"
    },
    {
        id: 4,
        title: "Music Concert Highlights",
        description: "Best moments from the recent music concert featuring top artists and amazing performances.",
        thumbnail: "https://via.placeholder.com/400x225/9b59b6/ffffff?text=Music+Concert",
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        category: "music",
        views: "3.5M views",
        date: "5 days ago"
    },
    {
        id: 5,
        title: "Sports Championship Final",
        description: "Exciting highlights from the championship final with incredible plays and unforgettable moments.",
        thumbnail: "https://via.placeholder.com/400x225/f39c12/ffffff?text=Sports+Final",
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        category: "sports",
        views: "4.2M views",
        date: "1 week ago"
    },
    {
        id: 6,
        title: "Gaming Tutorial",
        description: "Master advanced gaming techniques with this comprehensive tutorial for beginners and experts.",
        thumbnail: "https://via.placeholder.com/400x225/1abc9c/ffffff?text=Gaming+Tutorial",
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        category: "gaming",
        views: "1.8M views",
        date: "4 days ago"
    }
];

let currentVideos = [...videos];
let currentView = 'grid';
let currentPage = 1;
const videosPerPage = 6;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadVideos();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchVideos();
        }
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('videoModal');
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Load videos into the grid
function loadVideos() {
    const videoGrid = document.getElementById('videoGrid');
    const startIndex = (currentPage - 1) * videosPerPage;
    const endIndex = startIndex + videosPerPage;
    const videosToShow = currentVideos.slice(startIndex, endIndex);
    
    if (currentPage === 1) {
        videoGrid.innerHTML = '';
    }
    
    videosToShow.forEach(video => {
        const videoCard = createVideoCard(video);
        videoGrid.appendChild(videoCard);
    });
    
    // Hide load more button if no more videos
    const loadMoreBtn = document.querySelector('.load-more');
    if (endIndex >= currentVideos.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Create video card element
function createVideoCard(video) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.onclick = () => openVideoModal(video);
    
    card.innerHTML = `
        <div class="video-thumbnail">
            <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
            <div class="play-overlay">
                <i class="fas fa-play"></i>
            </div>
        </div>
        <div class="video-info">
            <h4 class="video-title">${video.title}</h4>
            <p class="video-description">${video.description}</p>
            <div class="video-meta">
                <span>${video.views}</span>
                <span>${video.date}</span>
                <span class="video-category">${video.category}</span>
            </div>
        </div>
    `;
    
    return card;
}

// Open video in modal
function openVideoModal(video) {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalViews = document.getElementById('modalViews');
    const modalDate = document.getElementById('modalDate');
    
    modalVideo.src = video.videoUrl;
    modalTitle.textContent = video.title;
    modalDescription.textContent = video.description;
    modalViews.textContent = video.views;
    modalDate.textContent = video.date;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close video modal
function closeModal() {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    modal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
    document.body.style.overflow = 'auto';
}

// Search videos
function searchVideos() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        currentVideos = [...videos];
    } else {
        currentVideos = videos.filter(video => 
            video.title.toLowerCase().includes(searchTerm) ||
            video.description.toLowerCase().includes(searchTerm) ||
            video.category.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    loadVideos();
    
    // Show search results message
    if (currentVideos.length === 0) {
        document.getElementById('videoGrid').innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <h3>No videos found</h3>
                <p>Try searching with different keywords</p>
            </div>
        `;
    }
}

// Filter by category
function filterByCategory(category) {
    currentVideos = videos.filter(video => video.category === category);
    currentPage = 1;
    loadVideos();
    
    // Update active category visual feedback
    document.querySelectorAll('.category-item').forEach(item => {
        item.style.backgroundColor = '#f8f9fa';
        item.style.borderColor = 'transparent';
    });
    
    event.target.closest('.category-item').style.backgroundColor = '#e9ecef';
    event.target.closest('.category-item').style.borderColor = '#667eea';
}

// Change view between grid and list
function changeView(view) {
    currentView = view;
    const videoGrid = document.getElementById('videoGrid');
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Update button states
    viewButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update grid class
    if (view === 'list') {
        videoGrid.classList.add('list-view');
    } else {
        videoGrid.classList.remove('list-view');
    }
}

// Load more videos
function loadMoreVideos() {
    currentPage++;
    loadVideos();
}

// Add new video (for admin functionality)
function addNewVideo(videoData) {
    const newVideo = {
        id: videos.length + 1,
        title: videoData.title,
        description: videoData.description,
        thumbnail: videoData.thumbnail || `https://via.placeholder.com/400x225/667eea/ffffff?text=${encodeURIComponent(videoData.title)}`,
        videoUrl: videoData.videoUrl,
        category: videoData.category,
        views: "0 views",
        date: "Just now"
    };
    
    videos.unshift(newVideo);
    currentVideos = [...videos];
    currentPage = 1;
    loadVideos();
    
    // Show success message
    showNotification('Video uploaded successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00b894' : type === 'error' ? '#e17055' : '#74b9ff'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Export functions for admin panel
window.addNewVideo = addNewVideo;
window.showNotification = showNotification;