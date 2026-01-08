import React, { useEffect, useRef, useState } from 'react';
import 'ui-css-components/dist/ui-components.css';
import { Dropdown } from 'ui-css-components/dist/ui-components.js';

function App() {
    const dropdownRef = useRef(null);
    const multiSelectRef = useRef(null);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        // Initialize single-select dropdown
        if (dropdownRef.current) {
            new Dropdown(dropdownRef.current);

            dropdownRef.current.addEventListener('dropdown-change', (e) => {
                setSelectedCountry(e.detail.value);
            });
        }

        // Initialize multi-select dropdown
        if (multiSelectRef.current) {
            new Dropdown(multiSelectRef.current);

            multiSelectRef.current.addEventListener('dropdown-change', (e) => {
                setSelectedSkills(e.detail.values);
            });
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({
            email,
            password,
            country: selectedCountry,
            skills: selectedSkills
        });
        alert('Form submitted! Check console for values.');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '2rem' }}>
            <div className="card">
                <div className="card-header">
                    <h1 className="card-title">React Example - UI CSS Components</h1>
                    <p className="card-subtitle">
                        Framework-independent CSS library working seamlessly with React
                    </p>
                </div>

                <div className="card-body">
                    {/* Button Examples */}
                    <section style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Buttons</h2>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <button className="btn btn-primary">Primary</button>
                            <button className="btn btn-secondary">Secondary</button>
                            <button className="btn btn-outline">Outline</button>
                            <button className="btn btn-primary btn-sm">Small</button>
                            <button className="btn btn-primary" disabled>Disabled</button>
                        </div>
                    </section>

                    {/* Form Example */}
                    <section style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Form Inputs</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label className="input-label required">Email Address</label>
                                <input
                                    type="email"
                                    className="input"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <span className="input-helper">We'll never share your email</span>
                            </div>

                            <div className="input-group">
                                <label className="input-label required">Password</label>
                                <input
                                    type="password"
                                    className="input input-password"
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Dropdown - Single Select */}
                            <div className="input-group">
                                <label className="input-label">Country</label>
                                <div className="dropdown" ref={dropdownRef}>
                                    <button type="button" className="dropdown-toggle">
                                        {selectedCountry || 'Select a Country'}
                                    </button>
                                    <div className="dropdown-menu">
                                        <button className="dropdown-item" data-value="United States">United States</button>
                                        <button className="dropdown-item" data-value="United Kingdom">United Kingdom</button>
                                        <button className="dropdown-item" data-value="Canada">Canada</button>
                                        <button className="dropdown-item" data-value="Australia">Australia</button>
                                        <button className="dropdown-item" data-value="India">India</button>
                                    </div>
                                </div>
                            </div>

                            {/* Dropdown - Multi Select */}
                            <div className="input-group">
                                <label className="input-label">Skills</label>
                                <div className="dropdown dropdown-multiselect" ref={multiSelectRef}>
                                    <button type="button" className="dropdown-toggle">Select Skills</button>
                                    <div className="dropdown-menu">
                                        <button className="dropdown-item" data-value="JavaScript">JavaScript</button>
                                        <button className="dropdown-item" data-value="React">React</button>
                                        <button className="dropdown-item" data-value="Vue.js">Vue.js</button>
                                        <button className="dropdown-item" data-value="CSS">CSS</button>
                                        <button className="dropdown-item" data-value="HTML">HTML</button>
                                    </div>
                                </div>
                                {selectedSkills.length > 0 && (
                                    <span className="input-helper success">
                                        Selected: {selectedSkills.join(', ')}
                                    </span>
                                )}
                            </div>

                            <button type="submit" className="btn btn-primary btn-block">
                                Submit Form
                            </button>
                        </form>
                    </section>

                    {/* Card Example */}
                    <section>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Nested Card</h2>
                        <div className="card card-bordered">
                            <div className="card-body">
                                <h3 className="card-title">Card Component</h3>
                                <p className="card-text">
                                    Cards can be nested and styled independently. This is a bordered
                                    variant inside another card.
                                </p>
                                <button className="btn btn-outline btn-sm">Learn More</button>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="card-footer">
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-secondary-600)' }}>
                        Built with React + UI CSS Components Library
                    </p>
                </div>
            </div>
        </div>
    );
}

export default App;
