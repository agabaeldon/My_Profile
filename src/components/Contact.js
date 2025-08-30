import React, { useState } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    // Try different paths since everything will be in XAMPP
    const urls = [
      '/portfolio-backend/api/contact.php',
      '/api/contact.php',
      'http://localhost/portfolio-backend/api/contact.php'
    ];
    
    let lastError = null;
    
    for (const url of urls) {
      try {
        console.log('Trying URL:', url);
        
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message
          })
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);

        const result = await response.json();
        console.log('Response data:', result);
        
        if (response.ok) {
          setSubmitStatus({ type: 'success', message: result.message });
          // Clear form on success
          setName('');
          setEmail('');
          setMessage('');
          return; // Success, exit the loop
        } else {
          setSubmitStatus({ type: 'error', message: result.message });
          return; // Got response, exit the loop
        }
      } catch (error) {
        console.error('Fetch error for', url, ':', error);
        lastError = error;
        continue; // Try next URL
      }
    }
    
    // If we get here, all URLs failed
    console.error('All URLs failed. Last error:', lastError);
    setSubmitStatus({ 
      type: 'error', 
      message: `All connection attempts failed. Last error: ${lastError?.message}. Please check XAMPP is running and backend files are in htdocs folder.` 
    });
    
    setIsSubmitting(false);
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h3 style={{ textAlign: 'center', marginBottom: 16 }}>Get In Touch</h3>
        <p style={{ textAlign: 'center', marginBottom: 48, color: 'var(--muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 48px' }}>
          I'm always interested in hearing about new opportunities and exciting projects. 
          Feel free to reach out if you'd like to collaborate or just want to say hello!
        </p>
        
        <div style={{ display: 'grid', gap: 48, gridTemplateColumns: '1fr', alignItems: 'start', maxWidth: '800px', margin: '0 auto' }}>
          <div className="form-wrap">
            <div style={{ 
              width: '100%', 
              border: '1px solid var(--border)', 
              borderRadius: 16, 
              padding: 32, 
              background: 'var(--panel)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
            }}>
              {submitStatus && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  marginBottom: '20px',
                  backgroundColor: submitStatus.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  border: `1px solid ${submitStatus.type === 'success' ? '#10b981' : '#ef4444'}`,
                  color: submitStatus.type === 'success' ? '#10b981' : '#ef4444'
                }}>
                  {submitStatus.message}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gap: 20 }}>
                  <label>
                    <div style={{ marginBottom: 8, color: 'var(--muted)', fontWeight: '500' }}>Full Name</div>
                    <input 
                      className="field" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      placeholder="John Doe" 
                      required 
                    />
                  </label>
                  <label>
                    <div style={{ marginBottom: 8, color: 'var(--muted)', fontWeight: '500' }}>Email Address</div>
                    <input 
                      className="field" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder="you@example.com" 
                      type="email" 
                      required 
                    />
                  </label>
                  <label>
                    <div style={{ marginBottom: 8, color: 'var(--muted)', fontWeight: '500' }}>Message</div>
                    <textarea 
                      className="field" 
                      value={message} 
                      onChange={(e) => setMessage(e.target.value)} 
                      placeholder="Tell me about your project or how I can help you..." 
                      rows={6} 
                      required 
                    />
                  </label>
                  <button 
                    type="submit" 
                    className="btn" 
                    disabled={isSubmitting}
                    style={{ marginTop: '8px' }}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ marginBottom: 24, color: 'var(--text)' }}>Other Ways to Connect</h4>
            <div style={{ display: 'grid', gap: 20 }}>
              <div>
                <h5 style={{ marginBottom: 8, color: 'var(--muted)', fontSize: '1rem' }}>Email</h5>
                <a href="mailto:eldon@example.com" style={{ color: 'var(--brand)', textDecoration: 'none' }}>
                  eldon@example.com
                </a>
              </div>
              <div>
                <h5 style={{ marginBottom: 8, color: 'var(--muted)', fontSize: '1rem' }}>LinkedIn</h5>
                <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)', textDecoration: 'none' }}>
                  linkedin.com/in/yourprofile
                </a>
              </div>
              <div>
                <h5 style={{ marginBottom: 8, color: 'var(--muted)', fontSize: '1rem' }}>GitHub</h5>
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)', textDecoration: 'none' }}>
                  github.com/yourusername
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;


