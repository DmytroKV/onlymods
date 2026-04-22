document.getElementById('changeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const newPassword = document.getElementById('newPassword').value;
    
    // Store in localStorage
    localStorage.setItem(email, newPassword);
    
    document.getElementById('message').textContent = 'Password changed successfully!';
    document.getElementById('message').style.color = 'green';
    
    // Clear form
    document.getElementById('changeForm').reset();
});