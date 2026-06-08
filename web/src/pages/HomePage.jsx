import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, Target, Users, TrendingUp } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient';

const HomePage = () => {
  const [featuredSports, setFeaturedSports] = useState([]);

  useEffect(() => {
    const fetchFeaturedSports = async () => {
      try {
        const records = await pb.collection('sports').getList(1, 4, {
          sort: '-created',
          $autoCancel: false,
        });
        setFeaturedSports(records.items);
      } catch (error) {
        console.error('Error fetching featured sports:', error);
      }
    };

    fetchFeaturedSports();
  }, []);

  const categories = [
    { name: 'Urban', icon: '🏙️', path: '/sports?category=urban' },
    { name: 'Water', icon: '🌊', path: '/sports?category=water' },
    { name: 'Outdoor', icon: '⛰️', path: '/sports?category=outdoor' },
  ];

  const features = [
    {
      icon: Target,
      title: 'Personalized matches',
      description: 'Find sports that align with your fitness level and interests',
    },
    {
      icon: Users,
      title: 'Community reviews',
      description: 'Learn from others who have tried these sports',
    },
    {
      icon: TrendingUp,
      title: 'Track your journey',
      description: 'Log your experiences and watch your progress grow',
    },
  ];

  return (
    <>
      <Helmet>
        <title>SportVerse - Discover Your Next Adventure Sport</title>
        <meta name="description" content="Explore niche and adventure sports tailored to your fitness level. Find facilities, read reviews, and track your journey." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDk5RkYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-4xl mx-auto"
              >
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Zap className="h-4 w-4" />
                  <span>Discover your next adventure</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 text-center" style={{ letterSpacing: '-0.02em' }}>
                  Your next sport awaits
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                  From parkour to rock climbing, discover sports you never knew existed. Get personalized recommendations based on your fitness and interests.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/sports">
                    <Button size="lg" className="text-lg px-8 h-14 group">
                      Explore Sports
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link to="/recommendations">
                    <Button size="lg" variant="outline" className="text-lg px-8 h-14">
                      Get Recommendations
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Browse by category</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Choose your environment and discover sports that fit your style
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={category.path}>
                      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                        <CardContent className="p-8 text-center">
                          <div className="text-6xl mb-4">{category.icon}</div>
                          <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                          <p className="text-muted-foreground">
                            Explore {category.name.toLowerCase()} sports
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why choose SportVerse</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Your personal guide to discovering and mastering new sports
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardContent className="p-8">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                          <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {featuredSports.length > 0 && (
            <section className="py-20 bg-secondary">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-center mb-12"
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured sports</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Start your adventure with these popular picks
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredSports.map((sport, index) => {
                    const imageUrl = sport.image 
                      ? pb.files.getUrl(sport, sport.image)
                      : 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800';

                    return (
                      <motion.div
                        key={sport.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Link to={`/sports/${sport.id}`}>
                          <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                            <div className="relative h-48 overflow-hidden">
                              <img 
                                src={imageUrl} 
                                alt={sport.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                              <div className="absolute bottom-4 left-4 right-4">
                                <h3 className="text-white font-bold text-lg">{sport.name}</h3>
                              </div>
                            </div>
                          </Card>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="text-center mt-12">
                  <Link to="/sports">
                    <Button size="lg" variant="outline">
                      View All Sports
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </section>
          )}

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-primary rounded-3xl p-12 text-center text-white"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Ready to start your adventure?
                </h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                  Join SportVerse today and discover sports that match your unique interests and fitness level
                </p>
                <Link to="/auth">
                  <Button size="lg" variant="secondary" className="text-lg px-8 h-14">
                    Get Started Free
                  </Button>
                </Link>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;