// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenNFTMesh title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenNFTMesh/i);
    expect(titleElement).toBeInTheDocument();
});
