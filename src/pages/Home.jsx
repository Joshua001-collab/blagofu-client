import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import ContactForm from '../components/ContactForm';

const Home = () => {
  return (
    <main>
      <Hero />
      <ProductGrid />
      <ContactForm />
    </main>
  );
};

export default Home;
