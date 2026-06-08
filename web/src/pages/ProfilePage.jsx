import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

const ProfilePage = () => {
  const { currentUser, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    fitness_level: '',
    sports_interests: '',
    experience_level: '',
    location: '',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        fitness_level: currentUser.fitness_level || '',
        sports_interests: currentUser.sports_interests || '',
        experience_level: currentUser.experience_level || '',
        location: currentUser.location || '',
      });
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile(formData);
      toast('Profile updated successfully');
    } catch (error) {
      toast('Failed to update profile');
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Helmet>
        <title>My Profile - SportVerse</title>
        <meta name="description" content="Manage your SportVerse profile and preferences." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold mb-2">My profile</h1>
              <p className="text-muted-foreground mb-8">
                Update your information to get better sport recommendations
              </p>

              <Card>
                <CardHeader>
                  <CardTitle>Personal information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="fitness_level">Fitness level</Label>
                      <Select 
                        value={formData.fitness_level} 
                        onValueChange={(value) => handleChange('fitness_level', value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select your fitness level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="experience_level">Experience level</Label>
                      <Select 
                        value={formData.experience_level} 
                        onValueChange={(value) => handleChange('experience_level', value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select your experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New to sports</SelectItem>
                          <SelectItem value="casual">Casual participant</SelectItem>
                          <SelectItem value="regular">Regular athlete</SelectItem>
                          <SelectItem value="competitive">Competitive athlete</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="sports_interests">Sports interests</Label>
                      <Input
                        id="sports_interests"
                        type="text"
                        placeholder="e.g., climbing, water sports, urban sports"
                        value={formData.sports_interests}
                        onChange={(e) => handleChange('sports_interests', e.target.value)}
                        className="mt-2"
                      />
                      <p className="text-sm text-muted-foreground mt-1">
                        Separate multiple interests with commas
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        type="text"
                        placeholder="e.g., New York, NY"
                        value={formData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                      {loading ? 'Saving...' : 'Save changes'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ProfilePage;