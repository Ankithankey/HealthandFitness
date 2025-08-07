import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import NewsletterSignup from '../NewsletterSignup/NewsletterSignup';
import { Activity } from 'lucide-react';
import '../Styles/reset.css';
import '../Styles/utils.css';
import '../Styles/layout.css';

function AboutPage() {
    return (
        <div>
            <Header />

            <main className="main">
                <div className="container">
                    <section className="about-section">
                        <h1 className="section-title">About: Healthy World</h1>

                        <div className="about-intro" style={{
                            maxWidth: '800px',
                            margin: '0 auto 3rem auto',
                            textAlign: 'center'
                        }}>
                            <div className="about-logo" style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '2rem 0'
                            }}>
                                <Activity size={48} color="var(--color-primary)" />
                                <span style={{
                                    fontSize: '2.5rem',
                                    fontWeight: 700,
                                    marginLeft: '0.5rem',
                                    color: 'var(--color-primary)'
                                }}>Healthy<span style={{ color: 'var(--color-accent)' }}> world</span></span>
                            </div>

                            <p style={{ fontSize: '1.2rem', lineHeight: 1.6 }}>
                                We believe that true wellness comes from the balanced integration of physical fitness,
                                proper nutrition, and mental wellbeing. Our mission is to provide evidence-based,
                                accessible information that empowers you to make informed decisions about your health.
                            </p>
                        </div>

                        <div className="about-content" style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: '2rem',
                            margin: '2rem 0'
                        }}>
                            <div className="about-image" style={{
                                borderRadius: 'var(--radius-lg)',
                                overflow: 'hidden',
                                height: '400px'
                            }}>
                                <img
                                    src="https://images.pexels.com/photos/4098354/pexels-photo-4098354.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                                    alt="Team of health professionals"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>

                            <div className="about-text">
                                <h2>Our Story</h2>
                                <p>
                                    Healthy World began in 2020 when a group of health professionals, fitness enthusiasts,
                                    and wellness advocates came together with a common frustration: the overwhelming amount
                                    of conflicting, misleading, and non-scientific health information available online.
                                </p>
                                <p>
                                    We set out to create a trusted resource where readers could find information that is
                                    not only engaging and practical but also backed by scientific research and professional
                                    expertise. Our team combines decades of experience in various health-related fields to
                                    bring you content that is both reliable and applicable to your daily life.
                                </p>

                                <h2>Our Approach</h2>
                                <p>
                                    What sets Healthy World apart is our commitment to:
                                </p>
                                <ul style={{
                                    listStyleType: 'disc',
                                    marginLeft: '1.5rem',
                                    marginBottom: '1rem'
                                }}>
                                    <li><strong>Evidence-based content:</strong> Every article is thoroughly researched and fact-checked</li>
                                    <li><strong>Holistic perspective:</strong> We recognize the interconnectedness of physical, mental, and nutritional health</li>
                                    <li><strong>Practical application:</strong> We focus on actionable advice you can implement today</li>
                                    <li><strong>Inclusivity:</strong> Our content addresses the needs of individuals at all stages of their wellness journey</li>
                                </ul>
                            </div>
                        </div>

                        <div className="team-section" style={{ margin: '4rem 0' }}>
                            <h2 className="section-title">Meet Our Team</h2>

                            <div className="team-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                                gap: '2rem',
                                margin: '2rem 0'
                            }}>
                                <div className="team-member card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                    <div className="team-member-image" style={{
                                        width: '150px',
                                        height: '150px',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        margin: '0 auto 1rem auto'
                                    }}>
                                        <img
                                            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
                                            alt="Dr. Michael Chen"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <h3>Dr. Michael Chen</h3>
                                    <p style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Founder & Medical Advisor</p>
                                    <p>Board-certified physician with a specialization in sports medicine and nutrition.</p>
                                </div>

                                <div className="team-member card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                    <div className="team-member-image" style={{
                                        width: '150px',
                                        height: '150px',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        margin: '0 auto 1rem auto'
                                    }}>
                                        <img
                                            src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
                                            alt="Sarah Johnson"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <h3>Sarah Johnson</h3>
                                    <p style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Lead Nutritionist</p>
                                    <p>Registered dietitian with 10+ years of experience in performance nutrition and wellness.</p>
                                </div>

                                <div className="team-member card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                    <div className="team-member-image" style={{
                                        width: '150px',
                                        height: '150px',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        margin: '0 auto 1rem auto'
                                    }}>
                                        <img
                                            src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150"
                                            alt="Marcus Rodriguez"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <h3>Marcus Rodriguez</h3>
                                    <p style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Fitness Director</p>
                                    <p>Certified strength and conditioning specialist who has trained professional athletes and everyday fitness enthusiasts.</p>
                                </div>

                                <div className="team-member card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                    <div className="team-member-image" style={{
                                        width: '150px',
                                        height: '150px',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        margin: '0 auto 1rem auto'
                                    }}>
                                        <img
                                            src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
                                            alt="Dr. Priya Patel"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <h3>Dr. Priya Patel</h3>
                                    <p style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Mental Health Specialist</p>
                                    <p>Clinical psychologist specializing in the connection between mental health and physical wellbeing.</p>
                                </div>
                            </div>
                        </div>

                        <div className="values-section" style={{
                            backgroundColor: 'var(--color-gray-100)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '3rem',
                            margin: '3rem 0'
                        }}>
                            <h2 className="section-title">Our Values</h2>

                            <div className="values-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                                gap: '2rem',
                                margin: '2rem 0'
                            }}>
                                <div className="value-item">
                                    <h3 style={{ color: 'var(--color-primary)' }}>Integrity</h3>
                                    <p>We are committed to honesty, transparency, and ethical practices in all our content and recommendations.</p>
                                </div>

                                <div className="value-item">
                                    <h3 style={{ color: 'var(--color-primary)' }}>Evidence-Based</h3>
                                    <p>We prioritize science and research, avoiding fads and unsubstantiated claims that can lead readers astray.</p>
                                </div>

                                <div className="value-item">
                                    <h3 style={{ color: 'var(--color-primary)' }}>Inclusivity</h3>
                                    <p>We create content that respects and addresses the diverse needs, backgrounds, and goals of our readership.</p>
                                </div>

                                <div className="value-item">
                                    <h3 style={{ color: 'var(--color-primary)' }}>Empowerment</h3>
                                    <p>Our goal is to provide you with the knowledge and tools to make informed decisions about your health.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <NewsletterSignup />
            </main>

            <Footer />
        </div>
    );
}

export default AboutPage;
