document.addEventListener('DOMContentLoaded', () => {
    const users = [
        { "id": 1, "name": "John Doe", "email": "john.doe@techcorp.com", "company": { "name": "TechCorp Solutions" } },
        { "id": 2, "name": "Sarah Johnson", "email": "sarah.johnson@innovate.io", "company": { "name": "Innovate Technologies" } },
        { "id": 3, "name": "Mike Chen", "email": "mike.chen@webdev.co", "company": { "name": "WebDev Co." } },
        { "id": 4, "name": "Emma Wilson", "email": "emma.wilson@startup.xyz", "company": { "name": "StartupXYZ" } },
        { "id": 5, "name": "David Rodriguez", "email": "david.rodriguez@agency.net", "company": { "name": "Creative Agency" } },
        { "id": 6, "name": "Lisa Park", "email": "lisa.park@design.studio", "company": { "name": "Design Studio Pro" } },
        { "id": 7, "name": "Alex Thompson", "email": "alex.thompson@code.works", "company": { "name": "CodeWorks Inc." } },
        { "id": 8, "name": "Maria Garcia", "email": "maria.garcia@digital.hub", "company": { "name": "Digital Hub Solutions" } }
    ];

    const commentsData = [
        { "id": 1, "postId": 1, "name": "John Doe", "email": "john.doe@techcorp.com", "body": "This is a really insightful post! I've been working with similar technologies and found this approach quite effective. The examples you provided are clear and well-documented." },
        { "id": 2, "postId": 1, "name": "Sarah Johnson", "email": "sarah.johnson@innovate.io", "body": "Great explanation! I had some questions about the implementation details, but your code samples cleared everything up. Looking forward to trying this out in my project." },
        { "id": 3, "postId": 1, "name": "Mike Chen", "email": "mike.chen@webdev.co", "body": "Thanks for sharing this! The performance improvements you mentioned are exactly what we needed for our application. The before/after benchmarks really help demonstrate the impact." },
        { "id": 4, "postId": 1, "name": "Emma Wilson", "email": "emma.wilson@startup.xyz", "body": "Excellent tutorial! I appreciate how you broke down complex concepts into digestible steps. The troubleshooting section at the end is particularly valuable." },
        { "id": 5, "postId": 1, "name": "David Rodriguez", "email": "david.rodriguez@agency.net", "body": "This approach saved us hours of development time. The integration was smoother than expected, and the documentation quality is outstanding. Highly recommended!" }
    ];

    let comments = commentsData.map(comment => {
        const user = users.find(u => u.email === comment.email);
        return {
            ...comment,
            companyName: user ? user.company.name : 'Unknown Company'
        };
    });

    const userSelect = document.getElementById('user-select');
    const commentForm = document.getElementById('add-comment-form');
    const commentsList = document.getElementById('comments-list');
    const commentCount = document.getElementById('comment-count');
    const sortNewestBtn = document.getElementById('sort-newest');
    const sortOldestBtn = document.getElementById('sort-oldest');


    const getInitials = (name) => {
        const nameParts = name.split(' ');
        const firstNameInitial = nameParts[0] ? nameParts[0][0] : '';
        const lastNameInitial = nameParts.length > 1 ? nameParts[nameParts.length - 1][0] : '';
        return `${firstNameInitial}${lastNameInitial}`.toUpperCase();
    };

    const renderComments = () => {
        commentsList.innerHTML = '';
        comments.forEach(comment => {
            const commentCard = document.createElement('div');
            commentCard.className = 'comment-card';
            commentCard.innerHTML = `
                <div class="avatar">${getInitials(comment.name)}</div>
                <div class="comment-content">
                    <div class="comment-info">
                        <div class="user-details">
                            <p class="name">${comment.name}</p>
                            <p class="email">${comment.email}</p>
                        </div>
                        <div class="company-name">${comment.companyName}</div>
                    </div>
                    <p class="comment-body">${comment.body}</p>
                </div>
            `;
            commentsList.appendChild(commentCard);
        });
        commentCount.textContent = comments.length;
    };


    const populateUserDropdown = () => {
        users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.id;
            option.textContent = user.name;
            userSelect.appendChild(option);
        });
    };

    const handleAddComment = (event) => {
        event.preventDefault();
        const selectedUserId = parseInt(userSelect.value);
        const commentText = document.getElementById('comment-text').value;

        if (!selectedUserId || !commentText.trim()) {
            alert('Please select a user and write a comment.');
            return;
        }

        const user = users.find(u => u.id === selectedUserId);
        const newComment = {
            id: comments.length > 0 ? Math.max(...comments.map(c => c.id)) + 1 : 1,
            postId: 1,
            name: user.name,
            email: user.email,
            body: commentText,
            companyName: user.company.name
        };

        comments.unshift(newComment); 
        sortNewestBtn.click();
        commentForm.reset();
        userSelect.selectedIndex = 0;
    };
    commentForm.addEventListener('submit', handleAddComment);

    sortNewestBtn.addEventListener('click', () => {
        comments.sort((a, b) => b.id - a.id);
        renderComments();
        sortNewestBtn.classList.add('active');
        sortOldestBtn.classList.remove('active');
    });

    sortOldestBtn.addEventListener('click', () => {
        comments.sort((a, b) => a.id - b.id);
        renderComments();
        sortOldestBtn.classList.add('active');
        sortNewestBtn.classList.remove('active');
    });

    populateUserDropdown();
    sortNewestBtn.click();
});

