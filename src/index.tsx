import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Header from './components/header';
import Brands from './components/brands';
import NewArrivals from './components/NewArrivals';
import PaydayBanner from './components/paydayBanner';   
import YoungsFavourite from './components/YoungsFavourite';
import Mobile from './components/mobile';
import Community from './components/community';
import Footer from './components/footer';


const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');
const root = ReactDOM.createRoot(rootElement);


root.render(
  <React.StrictMode>
    <Header/>
    <Brands/>
    <NewArrivals /> 
    <PaydayBanner />
    <YoungsFavourite/>
    <Mobile/>
    <Community/>
    <Footer/> 
  </React.StrictMode>

);


reportWebVitals();
