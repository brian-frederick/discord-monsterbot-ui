import React from 'react';
import { Provider } from 'react-redux';
import { applyMiddleware, createStore } from 'redux';
import reduxThunk from 'redux-thunk';
import { render } from '@testing-library/react';
import App from './App';
import reducers from './reducers';

const renderAt = (path) => {
  window.history.pushState({}, '', path);
  const store = createStore(reducers, applyMiddleware(reduxThunk));
  return render(<Provider store={store}><App /></Provider>);
};

test('renders the landing page', () => {
  const { getByText } = renderAt('/');
  expect(getByText('A Discord Bot for Monster of the Week')).toBeInTheDocument();
  expect(getByText('Bot Commands')).toHaveAttribute('href', '/docs');
});

test('renders the privacy policy route', () => {
  const { getByText } = renderAt('/privacy');
  expect(getByText('Privacy Policy', { selector: 'h1' })).toBeInTheDocument();
});
