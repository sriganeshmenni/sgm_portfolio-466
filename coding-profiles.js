
function animateNeutronOnLine(neutron, path, offset) {
    let t = offset;
    function animate() {
        t = (t + 0.004) % 1;
        const len = path.getTotalLength();
        
        let posT = t * 1.08;
        if (posT > 1) posT -= 1;
        const pos = path.getPointAtLength(posT * len);
        neutron.setAttribute('cx', pos.x);
        neutron.setAttribute('cy', pos.y);
        requestAnimationFrame(animate);
    }
    animate();
}

function animateNeutron(neutron, path, offset) {
    let t = offset;
    function animate() {
        t = (t + 0.003) % 1;
        const len = path.getTotalLength();
        const pos = path.getPointAtLength(t * len);
        neutron.setAttribute('cx', pos.x);
        neutron.setAttribute('cy', pos.y);
        requestAnimationFrame(animate);
    }
    animate();
}

window.addEventListener('DOMContentLoaded', () => {
    setLeetCodeProfile('sriganeshmenni');
    setCodeChefProfile('sriganeshmenni');
    setGFGProfile('sriganeshmenni');
    setHackerRankProfile('sriganeshmenni');
    setCodeforcesProfile('sriganeshmenni');
    setTimeout(createConnectorLine, 400); 
    window.addEventListener('resize', () => setTimeout(createConnectorLine, 300));
});


function setLeetCodeProfile(username) {
    const card = document.getElementById('leetcode-profile');
    if (card) {
        card.querySelector('.profile-logo').innerHTML = `<img src="assets/images/coding_profiles/icons8-leetcode-48.png" alt="LeetCode" />`;
        card.querySelector('.profile-info').innerHTML = `
            <div class="profile-title">LeetCode</div>
            <button class="profile-btn" onclick="window.open('https://leetcode.com/${username}/','_blank')">View Profile</button>
            <div class="profile-username">${username}</div>
            <div class="profile-link">Profile: <a href='https://leetcode.com/${username}/' target='_blank'>View</a></div>
        `;
    }
}

function setCodeChefProfile(username) {
    const card = document.getElementById('codechef-profile');
    if (card) {
        card.querySelector('.profile-logo').innerHTML = `<img src="assets/images/coding_profiles/icons8-codechef-100.png" alt="CodeChef" />`;
        card.querySelector('.profile-info').innerHTML = `
            <div class="profile-title">CodeChef</div>
            <button class="profile-btn" onclick="window.open('https://www.codechef.com/users/${username}','_blank')">View Profile</button>
            <div class="profile-username">${username}</div>
            <div class="profile-link">Profile: <a href='https://www.codechef.com/users/${username}' target='_blank'>View</a></div>
        `;
    }
}

function setGFGProfile(username) {
    const card = document.getElementById('gfg-profile');
    if (card) {
        card.querySelector('.profile-logo').innerHTML = `<img src="assets/images/coding_profiles/icons8-geeksforgeeks-48.png" alt="GeeksforGeeks" />`;
        card.querySelector('.profile-info').innerHTML = `
            <div class="profile-title">GeeksforGeeks</div>
            <button class="profile-btn" onclick="window.open('https://auth.geeksforgeeks.org/user/${username}/','_blank')">View Profile</button>
            <div class="profile-username">${username}</div>
            <div class="profile-link">Profile: <a href='https://auth.geeksforgeeks.org/user/${username}/' target='_blank'>View</a></div>
        `;
    }
}

function setHackerRankProfile(username) {
    const card = document.getElementById('hackerrank-profile');
    if (card) {
        card.querySelector('.profile-logo').innerHTML = `<img src="assets/images/coding_profiles/icons8-hackerrank-48.png" alt="HackerRank" />`;
        card.querySelector('.profile-info').innerHTML = `
            <div class="profile-title">HackerRank</div>
            <button class="profile-btn" onclick="window.open('https://www.hackerrank.com/${username}','_blank')">View Profile</button>
            <div class="profile-username">${username}</div>
            <div class="profile-link">Profile: <a href='https://www.hackerrank.com/${username}' target='_blank'>View</a></div>
        `;
    }
}

function setCodeforcesProfile(username) {
    const card = document.getElementById('codeforces-profile');
    if (card) {
        card.querySelector('.profile-logo').innerHTML = `<img src="assets/images/coding_profiles/icons8-codeforces-48.png" alt="Codeforces" />`;
        card.querySelector('.profile-info').innerHTML = `
            <div class="profile-title">Codeforces</div>
            <button class="profile-btn" onclick="window.open('https://codeforces.com/profile/${username}','_blank')">View Profile</button>
            <div class="profile-username">${username}</div>
            <div class="profile-link">Profile: <a href='https://codeforces.com/profile/${username}' target='_blank'>View</a></div>
        `;
    }
}


document.addEventListener('DOMContentLoaded', function() {
    setLeetCodeProfile('sriganeshmenni');
    setCodeChefProfile('sriganeshmenni');
    setGFGProfile('sriganeshmenni');
    setHackerRankProfile('sriganeshmenni');
    setCodeforcesProfile('sriganeshmenni');
});
document.addEventListener('DOMContentLoaded', loadAllCodingProfiles);

