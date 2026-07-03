document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the form from refreshing the page

    // Grab input values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const termsChecked = document.getElementById('terms').checked;

    // Basic Validation check
    if (!fullName || !email || !password) {
        alert('Please fill out all the fields.');
        return;
    }

    if (!termsChecked) {
        alert('You must agree to the terms of use & privacy policy.');
        return;
    }

    // Logic implementation simulation
    console.log('Account Created Successfully!');
    console.log('User Details:', { fullName, email });

    alert(`Welcome to QuickChat, ${fullName}! Your account has been simulated.`);
    
    // Optional: Reset form after success
    this.reset();
});