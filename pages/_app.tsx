import type { AppProps } from 'next/app';
import '../styles/globals.css';
import Nav from '../components/Nav';
import BottomNav from '../components/BottomNav';
import { AnimatePresence, motion } from 'framer-motion';

export default function MyApp({ Component, pageProps, router }: AppProps & { router: any }) {
  return (
    <>
      <Nav />
      <main className="container">
        <AnimatePresence mode="wait">
          <motion.div
            key={router.route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Component {...pageProps} />
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav />
    </>
  );
}
