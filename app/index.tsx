import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Award,
  Bike,
  ChevronRight,
  Clock,
  Flame,
  Heart,
  LogOut,
  Map as MapIcon,
  MapPin,
  Minus,
  Navigation,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Star,
  TrendingUp,
  User,
  Utensils,
  Zap,
} from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

/**
 * CASSCROTTE PREMIUM - VERSION CORRIGÉE
 * Ultra-modern food delivery app with premium animations
 */

const { width, height } = Dimensions.get('window');

// --- ENHANCED THEME ---
const COLORS = {
  dark: '#0a0e27',
  darker: '#050714',
  orange: '#ff6b35',
  orangeLight: '#ff8c61',
  red: '#e74c3c',
  redDark: '#c0392b',
  purple: '#9b59b6',
  blue: '#3498db',
  green: '#2ecc71',
  white: '#FFFFFF',
  offWhite: '#f8f9fa',
  textGray: '#a0aec0',
  textDark: '#2d3748',
  glassBorder: 'rgba(255,255,255,0.18)',
  glassBg: 'rgba(255,255,255,0.12)',
  shadowDark: 'rgba(0,0,0,0.4)',
};

// --- MOCK DATA ---
const IMAGES = {
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60",
  tacos: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=500&q=60",
  pizza: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=60",
  sushi: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=60",
  pasta: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=60",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
  map_dark: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
};

const CATEGORIES = [
  { id: 1, name: 'Tacos', icon: '🌮', color: '#ff6b35' },
  { id: 2, name: 'Burgers', icon: '🍔', color: '#e74c3c' },
  { id: 3, name: 'Pizza', icon: '🍕', color: '#f39c12' },
  { id: 4, name: 'Sushi', icon: '🍣', color: '#3498db' },
  { id: 5, name: 'Pasta', icon: '🍝', color: '#9b59b6' },
  { id: 6, name: 'Drinks', icon: '🥤', color: '#2ecc71' },
];

const POPULAR_ITEMS = [
  { id: 1, name: 'Double Cheese XL', vendor: 'Snack Amine', price: '45', rating: 4.8, image: IMAGES.burger, time: '15-20', discount: 15 },
  { id: 2, name: 'Tacos Supreme', vendor: 'Magic Tacos', price: '35', rating: 4.5, image: IMAGES.tacos, time: '20-30', discount: 0 },
  { id: 3, name: 'Pizza Royale', vendor: "Luigi's", price: '60', rating: 4.9, image: IMAGES.pizza, time: '25-40', discount: 20 },
  { id: 4, name: 'Pasta Carbonara', vendor: 'Bella Italia', price: '50', rating: 4.7, image: IMAGES.pasta, time: '20-25', discount: 0 },
];

// --- ANIMATED UTILITY COMPONENTS ---

const AnimatedPressable = ({ children, onPress, style, scaleValue = 0.96 }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: scaleValue,
      useNativeDriver: true,
      damping: 15,
      stiffness: 400,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      damping: 12,
      stiffness: 300,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

const FadeInView = ({ children, delay = 0, duration = 600 }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY }],
      }}
    >
      {children}
    </Animated.View>
  );
};

const PulseView = ({ children, style }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[style, { transform: [{ scale: pulseAnim }] }]}>
      {children}
    </Animated.View>
  );
};

const GlassCard = ({ children, style, onPress }) => {
  return (
    <AnimatedPressable onPress={onPress} style={[styles.glassCardContainer, style]}>
      <BlurView intensity={35} tint="light" style={StyleSheet.absoluteFill} />
      <View style={styles.glassContent}>{children}</View>
    </AnimatedPressable>
  );
};

const PrimaryButton = ({ title, icon: Icon, onPress, style, gradient = true }) => (
  <AnimatedPressable onPress={onPress} style={[styles.primaryButton, style]}>
    {gradient ? (
      <LinearGradient
        colors={[COLORS.orange, COLORS.red]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
    ) : (
      <View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.dark }]} />
    )}
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {Icon && <Icon size={20} color="white" style={{ marginRight: 8 }} />}
      <Text style={styles.primaryButtonText}>{title}</Text>
    </View>
  </AnimatedPressable>
);

const IconButton = ({ icon: Icon, onPress, active, badge, style }) => (
  <AnimatedPressable onPress={onPress} scaleValue={0.9} style={[styles.iconButton, active && styles.iconButtonActive, style]}>
    <Icon size={24} color={active ? COLORS.white : COLORS.textGray} />
    {badge && (
      <View style={styles.iconBadge}>
        <Text style={styles.iconBadgeText}>{badge}</Text>
      </View>
    )}
  </AnimatedPressable>
);

// --- SCREENS ---

const LoginScreen = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('client');
  const floatAnim1 = useRef(new Animated.Value(0)).current;
  const floatAnim2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(floatAnim1, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(floatAnim1, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(floatAnim2, {
            toValue: -1,
            duration: 4000,
            useNativeDriver: true,
          }),
          Animated.timing(floatAnim2, {
            toValue: 0,
            duration: 4000,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  const float1Y = floatAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -30],
  });

  const float2Y = floatAnim2.interpolate({
    inputRange: [-1, 0],
    outputRange: [30, 0],
  });

  return (
    <View style={styles.loginContainer}>
      <StatusBar barStyle="light-content" />
      
      {/* Animated Background */}
      <Image source={{ uri: IMAGES.burger }} style={styles.backgroundImage} blurRadius={2} />
      <LinearGradient
        colors={['rgba(10, 14, 39, 0.95)', 'rgba(5, 7, 20, 0.85)', 'rgba(10, 14, 39, 0.98)']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Animated Orbs */}
      <Animated.View
        style={[
          styles.orb,
          {
            top: -120,
            right: -120,
            backgroundColor: COLORS.orange,
            transform: [{ translateY: float1Y }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.orb,
          {
            bottom: -120,
            left: -120,
            backgroundColor: COLORS.purple,
            transform: [{ translateY: float2Y }],
          },
        ]}
      />
      <View style={[styles.orb, { top: height / 2, right: -100, backgroundColor: COLORS.red, opacity: 0.2 }]} />

      {/* Content */}
      <SafeAreaView style={{ flex: 1, justifyContent: 'flex-end', padding: 28 }}>
        <FadeInView delay={100}>
          <View style={{ marginBottom: 48 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <LinearGradient colors={[COLORS.orange, COLORS.red]} style={styles.logoIcon}>
                <Flame size={28} color="white" fill="white" />
              </LinearGradient>
              <Text style={styles.logoText}>Casscrotte</Text>
            </View>
            <Text style={styles.logoSubtitle}>
              Craving something{' '}
              <Text style={{ color: COLORS.orange, fontWeight: '900' }}>extraordinary</Text>?
            </Text>
            <Text style={styles.logoDescription}>
              Order from the best restaurants in Casablanca 🇲🇦
            </Text>
          </View>
        </FadeInView>

        {/* Enhanced Login Card */}
        <FadeInView delay={300}>
          <View style={styles.loginCard}>
            <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
            
            {/* Role Selector with Animation */}
            <View style={styles.roleSwitcher}>
              {['Client', 'Vendor', 'Driver'].map((role, index) => (
                <TouchableOpacity
                  key={role}
                  onPress={() => setSelectedRole(role.toLowerCase())}
                  style={[
                    styles.roleBtn,
                    selectedRole === role.toLowerCase() && styles.roleBtnActive,
                  ]}
                >
                  {selectedRole === role.toLowerCase() && (
                    <LinearGradient
                      colors={[COLORS.orange, COLORS.red]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={StyleSheet.absoluteFill}
                    />
                  )}
                  <Text
                    style={[
                      styles.roleBtnText,
                      selectedRole === role.toLowerCase() && styles.roleBtnTextActive,
                    ]}
                  >
                    {role}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Email Address"
                placeholderTextColor="rgba(255,255,255,0.4)"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Password"
                placeholderTextColor="rgba(255,255,255,0.4)"
                secureTextEntry
                style={styles.input}
              />
            </View>

            <PrimaryButton
              title="Start Your Experience"
              icon={Flame}
              onPress={() => onLogin(selectedRole)}
              style={{ marginTop: 24 }}
            />
            
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>
        </FadeInView>

        <FadeInView delay={500}>
          <Text style={styles.disclaimer}>
            By continuing, you agree to our Terms of Service & Privacy Policy
          </Text>
        </FadeInView>
      </SafeAreaView>
    </View>
  );
};

const ClientHomeScreen = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Home');
  const [selectedCategory, setSelectedCategory] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.9],
    extrapolate: 'clamp',
  });

  const headerScale = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.98],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" />
      
      {/* Animated Header */}
      <Animated.View style={{ opacity: headerOpacity, transform: [{ scale: headerScale }] }}>
        <SafeAreaView style={styles.header}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.deliverLabel}>DELIVERING TO</Text>
              <TouchableOpacity style={styles.locationSelector}>
                <MapPin size={18} color={COLORS.orange} />
                <Text style={styles.locationText}>Casablanca, Maarif</Text>
                <ChevronRight size={18} color={COLORS.textGray} />
              </TouchableOpacity>
            </View>
            <View>
              <Image source={{ uri: IMAGES.avatar }} style={styles.avatar} />
              <PulseView style={styles.statusDot} />
            </View>
          </View>
        </SafeAreaView>
      </Animated.View>

      <Animated.ScrollView
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        scrollEventThrottle={16}
      >
        {/* Enhanced Search Bar */}
        <FadeInView delay={100}>
          <View style={styles.searchContainer}>
            <LinearGradient
              colors={['rgba(255, 107, 53, 0.08)', 'rgba(231, 76, 60, 0.08)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <Search size={22} color={COLORS.orange} />
            <TextInput
              placeholder="What are you craving?"
              style={styles.searchInput}
              placeholderTextColor={COLORS.textGray}
            />
            <View style={styles.searchDivider} />
            <Utensils size={20} color={COLORS.orange} />
          </View>
        </FadeInView>

        {/* Enhanced Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat, i) => (
            <FadeInView key={cat.id} delay={150 + i * 50}>
              <AnimatedPressable
                onPress={() => setSelectedCategory(i)}
                style={styles.categoryItem}
                scaleValue={0.92}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    selectedCategory === i && [
                      styles.categoryIconActive,
                      { backgroundColor: cat.color },
                    ],
                  ]}
                >
                  <Text style={{ fontSize: 28 }}>{cat.icon}</Text>
                  {selectedCategory === i && (
                    <View style={styles.categoryGlow}>
                      <LinearGradient
                        colors={[cat.color + '40', 'transparent']}
                        style={StyleSheet.absoluteFill}
                      />
                    </View>
                  )}
                </View>
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === i && [styles.categoryTextActive, { color: cat.color }],
                  ]}
                >
                  {cat.name}
                </Text>
              </AnimatedPressable>
            </FadeInView>
          ))}
        </ScrollView>

        {/* Enhanced Featured Section */}
        <View style={styles.section}>
          <FadeInView delay={300}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Trending Now <Text style={{ fontSize: 20 }}>🔥</Text>
                </Text>
                <Text style={styles.sectionSubtitle}>Most ordered this week</Text>
              </View>
              <TouchableOpacity style={styles.seeAllButton}>
                <Text style={styles.seeAll}>See All</Text>
                <ChevronRight size={16} color={COLORS.orange} />
              </TouchableOpacity>
            </View>
          </FadeInView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          >
            {POPULAR_ITEMS.map((item, index) => (
              <FadeInView key={item.id} delay={350 + index * 100}>
                <AnimatedPressable style={styles.featuredCard}>
                  <Image source={{ uri: item.image }} style={styles.featuredImage} />
                  
                  {/* Enhanced Gradient Overlay */}
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.9)']}
                    locations={[0, 0.5, 1]}
                    style={StyleSheet.absoluteFill}
                  />

                  {/* Discount Badge */}
                  {item.discount > 0 && (
                    <View style={styles.discountBadge}>
                      <LinearGradient
                        colors={[COLORS.green, '#27ae60']}
                        style={StyleSheet.absoluteFill}
                      />
                      <Text style={styles.discountText}>-{item.discount}%</Text>
                    </View>
                  )}

                  {/* Enhanced Price Tag */}
                  <View style={styles.priceTag}>
                    <BlurView intensity={90} tint="light" style={StyleSheet.absoluteFill} />
                    <Text style={styles.priceText}>{item.price}</Text>
                    <Text style={styles.priceCurrency}>MAD</Text>
                  </View>

                  {/* Content */}
                  <View style={styles.featuredContent}>
                    <View style={styles.ratingContainer}>
                      <Star size={14} color={COLORS.orange} fill={COLORS.orange} />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                      <View style={styles.ratingDivider} />
                      <Text style={styles.reviewsText}>120+ reviews</Text>
                    </View>
                    
                    <Text style={styles.featuredTitle}>{item.name}</Text>
                    <Text style={styles.featuredVendor}>📍 {item.vendor}</Text>

                    <View style={styles.metaRow}>
                      <View style={styles.metaBadge}>
                        <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
                        <Clock size={12} color="white" style={{ marginRight: 4 }} />
                        <Text style={styles.metaText}>{item.time} min</Text>
                      </View>
                      <View style={[styles.metaBadge, { marginLeft: 8 }]}>
                        <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
                        <Bike size={12} color="white" style={{ marginRight: 4 }} />
                        <Text style={styles.metaText}>Free</Text>
                      </View>
                    </View>
                  </View>
                </AnimatedPressable>
              </FadeInView>
            ))}
          </ScrollView>
        </View>

        {/* Enhanced Nearby Section */}
        <View style={styles.section}>
          <FadeInView delay={500}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Nearby Favorites</Text>
                <Text style={styles.sectionSubtitle}>Within 2 km</Text>
              </View>
            </View>
          </FadeInView>

          <View style={{ paddingHorizontal: 24 }}>
            {[
              { name: 'Sushi Master', cuisine: 'Japanese • Asian', image: IMAGES.sushi, rating: 4.9, distance: '2.4', deliveryTime: '25-35' },
              { name: 'Burger House', cuisine: 'American • Fast Food', image: IMAGES.burger, rating: 4.7, distance: '1.8', deliveryTime: '15-25' },
              { name: 'Pizza Palace', cuisine: 'Italian • Pizza', image: IMAGES.pizza, rating: 4.8, distance: '3.1', deliveryTime: '30-40' },
            ].map((restaurant, i) => (
              <FadeInView key={i} delay={550 + i * 100}>
                <AnimatedPressable style={styles.nearbyCard}>
                  <Image source={{ uri: restaurant.image }} style={styles.nearbyImage} />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.1)']}
                    style={[StyleSheet.absoluteFill, { borderRadius: 20 }]}
                  />
                  
                  <View style={{ flex: 1 }}>
                    <View style={styles.nearbyHeader}>
                      <Text style={styles.nearbyTitle}>{restaurant.name}</Text>
                      <View style={styles.verifiedBadge}>
                        <Award size={12} color={COLORS.blue} />
                      </View>
                    </View>
                    <Text style={styles.nearbySubtitle}>{restaurant.cuisine}</Text>
                    
                    <View style={styles.nearbyMeta}>
                      <View style={styles.ratingBadge}>
                        <Star size={10} color={COLORS.orange} fill={COLORS.orange} />
                        <Text style={styles.ratingBadgeText}>{restaurant.rating}</Text>
                      </View>
                      <View style={styles.distanceBadge}>
                        <MapPin size={10} color={COLORS.textGray} />
                        <Text style={styles.distanceText}>{restaurant.distance} km</Text>
                      </View>
                      <View style={styles.timeBadge}>
                        <Clock size={10} color={COLORS.textGray} />
                        <Text style={styles.distanceText}>{restaurant.deliveryTime} min</Text>
                      </View>
                    </View>
                  </View>
                  
                  <ChevronRight size={20} color={COLORS.textGray} />
                </AnimatedPressable>
              </FadeInView>
            ))}
          </View>
        </View>

        {/* Stats Banner */}
        <FadeInView delay={800}>
          <View style={styles.statsBanner}>
            <LinearGradient
              colors={[COLORS.dark, COLORS.darker]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.statItem}>
              <TrendingUp size={24} color={COLORS.orange} />
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>Restaurants</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Package size={24} color={COLORS.green} />
              <Text style={styles.statNumber}>10k+</Text>
              <Text style={styles.statLabel}>Deliveries</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Star size={24} color={COLORS.blue} />
              <Text style={styles.statNumber}>4.9</Text>
              <Text style={styles.statLabel}>Avg Rating</Text>
            </View>
          </View>
        </FadeInView>
      </Animated.ScrollView>

      {/* Enhanced Floating Bottom Nav */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNav}>
          <BlurView intensity={100} tint="light" style={StyleSheet.absoluteFill} />
          <LinearGradient
            colors={['rgba(255,255,255,0.98)', 'rgba(255,255,255,0.95)']}
            style={StyleSheet.absoluteFill}
          />
          
          <IconButton
            icon={Flame}
            active={activeTab === 'Home'}
            onPress={() => setActiveTab('Home')}
          />
          <IconButton
            icon={MapIcon}
            active={activeTab === 'Map'}
            onPress={() => setActiveTab('Map')}
          />

          {/* Spacer pour le FAB */}
          <View style={{ width: 68 }} />

          <IconButton
            icon={Heart}
            active={activeTab === 'Saved'}
            onPress={() => setActiveTab('Saved')}
          />
          <IconButton
            icon={User}
            active={activeTab === 'Profile'}
            onPress={onLogout}
          />
        </View>

        {/* FAB en dehors de la nav */}
        <View style={styles.fabContainer}>
          <View style={styles.fabGlow} />
          <TouchableOpacity style={styles.fab}>
            <LinearGradient
              colors={[COLORS.orange, COLORS.red]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <ShoppingBag size={28} color="white" strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.fabBadge}>
            <Text style={styles.fabBadgeText}>2</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const VendorDashboardScreen = ({ onLogout }) => {
  const [queueCount, setQueueCount] = useState(12);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" />
      
      {/* Enhanced Header */}
      <View style={styles.vendorHeader}>
        <LinearGradient
          colors={['#ffffff', '#f8f9fa']}
          style={StyleSheet.absoluteFill}
        />
        
        <SafeAreaView>
          <FadeInView delay={100}>
            <View style={styles.vendorHeaderContent}>
              <View>
                <Text style={styles.vendorTitle}>Dashboard</Text>
                <Text style={styles.vendorSubtitle}>Chez Amine • Casablanca</Text>
              </View>
              <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
                <LogOut size={20} color={COLORS.textGray} />
              </TouchableOpacity>
            </View>
          </FadeInView>

          {/* Enhanced Stats Cards */}
          <View style={styles.statsRow}>
            <FadeInView delay={200} style={{ flex: 1 }}>
              <View style={styles.statCardDark}>
                <LinearGradient
                  colors={[COLORS.dark, COLORS.darker]}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.statGlow} />
                <Text style={styles.statLabel}>TODAY'S REVENUE</Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 8 }}>
                  <Text style={styles.statValueWhite}>2,450</Text>
                  <Text style={styles.statCurrency}>MAD</Text>
                </View>
                <View style={styles.statTrend}>
                  <TrendingUp size={12} color={COLORS.green} />
                  <Text style={styles.statTrendText}>+12% from yesterday</Text>
                </View>
              </View>
            </FadeInView>
            
            <FadeInView delay={300} style={{ flex: 1 }}>
              <View style={styles.statCardLight}>
                <Text style={styles.statLabelDark}>TOTAL ORDERS</Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 8 }}>
                  <Text style={styles.statValueDark}>18</Text>
                  <View style={styles.greenBadge}>
                    <Text style={styles.greenBadgeText}>↑ 6</Text>
                  </View>
                </View>
                <Text style={styles.statSubtext}>3 pending • 15 completed</Text>
              </View>
            </FadeInView>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {/* Enhanced Queue Dial */}
        <FadeInView delay={400}>
          <View style={styles.queueContainer}>
            <View style={styles.queueHeader}>
              <Zap size={22} color={COLORS.orange} />
              <Text style={styles.queueTitle}>Live Queue Management</Text>
            </View>

            <View style={styles.dialWrapper}>
              <View style={styles.dialGlow}>
                <LinearGradient
                  colors={[COLORS.orange + '30', 'transparent']}
                  style={StyleSheet.absoluteFill}
                />
              </View>
              
              <Animated.View style={[styles.dialCircle, { transform: [{ scale: pulseAnim }] }]}>
                <LinearGradient
                  colors={['#ffffff', '#f8f9fa']}
                  style={StyleSheet.absoluteFill}
                />
                
                <Text style={styles.dialNumber}>{queueCount}</Text>
                <Text style={styles.dialLabel}>WAITING</Text>
                <View style={styles.dialSubtext}>
                  <Clock size={12} color={COLORS.textGray} />
                  <Text style={styles.dialTime}>~15 min wait</Text>
                </View>

                <AnimatedPressable
                  onPress={() => setQueueCount(Math.max(0, queueCount - 1))}
                  style={styles.minusBtn}
                >
                  <Minus size={22} color={COLORS.textGray} />
                </AnimatedPressable>
                
                <AnimatedPressable
                  onPress={() => setQueueCount(queueCount + 1)}
                  style={styles.plusBtn}
                >
                  <LinearGradient
                    colors={[COLORS.orange, COLORS.red]}
                    style={StyleSheet.absoluteFill}
                  />
                  <Plus size={22} color="white" />
                </AnimatedPressable>
              </Animated.View>
            </View>
          </View>
        </FadeInView>

        {/* Enhanced Orders Section */}
        <View style={{ marginTop: 32 }}>
          <FadeInView delay={500}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Incoming Orders</Text>
              <View style={styles.newBadge}>
                <View style={styles.newBadgePulse} />
                <Text style={styles.newBadgeText}>3 New</Text>
              </View>
            </View>
          </FadeInView>

          {[
            { id: 204, time: '2 mins ago', type: 'Delivery', price: 120, items: ['2x Tacos Viande Hachée (XL)', '1x Coca Cola Zero'] },
            { id: 205, time: '5 mins ago', type: 'Pickup', price: 85, items: ['1x Pizza Margherita', '1x Salade César'] },
          ].map((order, i) => (
            <FadeInView key={order.id} delay={550 + i * 100}>
              <View style={styles.orderCard}>
                <LinearGradient
                  colors={['rgba(255, 107, 53, 0.05)', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
                
                <View style={styles.orderStrip}>
                  <LinearGradient
                    colors={[COLORS.orange, COLORS.red]}
                    style={StyleSheet.absoluteFill}
                  />
                </View>
                
                <View style={styles.orderHeader}>
                  <View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={styles.orderId}>Order #{order.id}</Text>
                      <View style={[styles.orderTypeBadge, order.type === 'Pickup' && styles.pickupBadge]}>
                        <Text style={styles.orderTypeText}>{order.type}</Text>
                      </View>
                    </View>
                    <Text style={styles.orderTime}>{order.time}</Text>
                  </View>
                  <View>
                    <Text style={styles.orderPrice}>{order.price}</Text>
                    <Text style={styles.orderPriceCurrency}>MAD</Text>
                  </View>
                </View>
                
                <View style={styles.orderItems}>
                  {order.items.map((item, idx) => (
                    <Text key={idx} style={styles.orderItemText}>• {item}</Text>
                  ))}
                </View>
                
                <View style={styles.orderActions}>
                  <TouchableOpacity style={styles.declineBtn}>
                    <Text style={styles.btnTextGray}>Decline</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.acceptBtn}>
                    <LinearGradient
                      colors={[COLORS.green, '#27ae60']}
                      style={StyleSheet.absoluteFill}
                    />
                    <Text style={styles.btnTextWhite}>Accept Order</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </FadeInView>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const DriverScreen = ({ onLogout }) => {
  const mapOpacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(mapOpacity, {
          toValue: 0.7,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(mapOpacity, {
          toValue: 0.5,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.driverContainer}>
      <StatusBar barStyle="light-content" />
      
      {/* Animated Map Background */}
      <Animated.Image
        source={{ uri: IMAGES.map_dark }}
        style={[StyleSheet.absoluteFill, { opacity: mapOpacity }]}
      />
      
      {/* Gradient Overlay */}
      <LinearGradient
        colors={['rgba(10, 14, 39, 0.8)', 'rgba(5, 7, 20, 0.6)', 'rgba(10, 14, 39, 0.95)']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Top Profile */}
      <SafeAreaView style={styles.driverTop}>
        <FadeInView delay={100}>
          <View style={styles.driverProfile}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
              }}
              style={styles.driverAvatar}
            />
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>Ahmed B.</Text>
              <View style={styles.onlineBadge}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>ONLINE</Text>
              </View>
            </View>
          </View>
        </FadeInView>
        
        <FadeInView delay={200}>
          <TouchableOpacity onPress={onLogout} style={styles.driverLogout}>
            <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
            <LogOut size={18} color="white" />
          </TouchableOpacity>
        </FadeInView>
      </SafeAreaView>

      {/* Enhanced Floating Stats */}
      <View style={styles.floatingStats}>
        <FadeInView delay={300}>
          <View style={styles.floatCard}>
            <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
            <Bike size={20} color={COLORS.orange} style={styles.floatIcon} />
            <Text style={styles.floatValue}>12</Text>
            <Text style={styles.floatLabel}>TRIPS TODAY</Text>
          </View>
        </FadeInView>
        
        <FadeInView delay={400}>
          <View style={[styles.floatCard, { marginTop: 12 }]}>
            <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
            <Text style={[styles.floatValue, { color: COLORS.green }]}>145</Text>
            <Text style={styles.floatLabel}>MAD EARNED</Text>
          </View>
        </FadeInView>
        
        <FadeInView delay={500}>
          <View style={[styles.floatCard, { marginTop: 12 }]}>
            <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
            <Star size={16} color={COLORS.blue} fill={COLORS.blue} style={styles.floatIcon} />
            <Text style={[styles.floatValue, { color: 'white', fontSize: 18 }]}>4.9</Text>
            <Text style={styles.floatLabel}>RATING</Text>
          </View>
        </FadeInView>
      </View>

      {/* Enhanced Bottom Sheet */}
      <FadeInView delay={600}>
        <View style={styles.driverSheet}>
          <LinearGradient
            colors={['#ffffff', '#f8f9fa']}
            style={StyleSheet.absoluteFill}
          />
          
          <View style={styles.dragHandle} />

          <View style={styles.taskHeader}>
            <Text style={styles.taskTitle}>Current Delivery</Text>
            <View style={styles.pickupBadge}>
              <View style={styles.statusPulse} />
              <Text style={styles.pickupText}>Picking Up</Text>
            </View>
          </View>

          {/* Enhanced Route Visual */}
          <View style={styles.routeContainer}>
            <View style={styles.routeLine}>
              <View style={styles.dotStart} />
              <View style={styles.line}>
                <LinearGradient
                  colors={['#cbd5e1', COLORS.orange]}
                  style={StyleSheet.absoluteFill}
                />
              </View>
              <View style={styles.dotEnd}>
                <View style={styles.dotEndInner} />
              </View>
            </View>
            
            <View style={styles.routeDetails}>
              <View style={styles.locationBlock}>
                <Text style={styles.locName}>Snack Amine</Text>
                <Text style={styles.locAddress}>📍 Rue des FAR, Maarif</Text>
                <Text style={styles.locDistance}>800m • 3 min</Text>
              </View>
              
              <View style={[styles.locationBlock, { marginTop: 20 }]}>
                <Text style={styles.locName}>Client: Sarah M.</Text>
                <Text style={styles.locAddress}>📍 Resid. Al Yassmine, Apt 4</Text>
                <Text style={styles.locDistance}>2.4 km • 8 min</Text>
              </View>
            </View>
            
            <AnimatedPressable style={styles.navBtn}>
              <LinearGradient
                colors={[COLORS.orange, COLORS.red]}
                style={StyleSheet.absoluteFill}
              />
              <Navigation size={26} color="white" fill="white" />
            </AnimatedPressable>
          </View>

          {/* Order Details */}
          <View style={styles.orderSummary}>
            <Text style={styles.orderSummaryTitle}>Order Details</Text>
            <Text style={styles.orderSummaryText}>2x Tacos Viande Hachée</Text>
            <Text style={styles.orderSummaryText}>1x Coca Cola</Text>
            <View style={styles.orderTotal}>
              <Text style={styles.orderTotalLabel}>Total</Text>
              <Text style={styles.orderTotalValue}>120 MAD</Text>
            </View>
          </View>

          <PrimaryButton
            title="Mark as Picked Up"
            icon={Package}
            onPress={() => {}}
            style={{ marginTop: 16 }}
          />
        </View>
      </FadeInView>
    </View>
  );
};

// --- MAIN APP ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');

  const handleLogin = (role) => {
    setCurrentScreen(role);
  };

  const handleLogout = () => {
    setCurrentScreen('login');
  };

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'login' && <LoginScreen onLogin={handleLogin} />}
      {currentScreen === 'client' && <ClientHomeScreen onLogout={handleLogout} />}
      {currentScreen === 'vendor' && <VendorDashboardScreen onLogout={handleLogout} />}
      {currentScreen === 'driver' && <DriverScreen onLogout={handleLogout} />}
    </View>
  );
}

// --- STYLES (Suite dans le prochain message car fichier très long) ---

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: '#f8fafc' },
  primaryButton: {
    height: 58,
    borderRadius: 18,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryButtonText: { color: 'white', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
  
  loginContainer: { flex: 1, backgroundColor: COLORS.darker },
  backgroundImage: { ...StyleSheet.absoluteFillObject, opacity: 0.4 },
  orb: { position: 'absolute', width: 280, height: 280, borderRadius: 140, opacity: 0.35 },
  logoIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    shadowColor: COLORS.orange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  logoText: { fontSize: 44, fontWeight: '900', color: 'white', letterSpacing: -1 },
  logoSubtitle: { fontSize: 20, color: '#cbd5e1', width: '90%', lineHeight: 28, marginTop: 8 },
  logoDescription: { fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8 },
  loginCard: {
    marginTop: 40,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 28,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  roleSwitcher: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 14, padding: 5, marginBottom: 24 },
  roleBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10, overflow: 'hidden' },
  roleBtnActive: { shadowColor: COLORS.orange, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  roleBtnText: { color: 'rgba(255,255,255,0.6)', fontWeight: '600', fontSize: 14 },
  roleBtnTextActive: { color: 'white', fontWeight: '700' },
  inputContainer: { marginBottom: 18, borderBottomWidth: 2, borderBottomColor: 'rgba(255,255,255,0.15)' },
  input: { height: 54, color: 'white', fontSize: 16, fontWeight: '500' },
  forgotPassword: { alignItems: 'center', marginTop: 16 },
  forgotPasswordText: { color: COLORS.orange, fontSize: 14, fontWeight: '600' },
  disclaimer: { textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginTop: 28, fontSize: 12, lineHeight: 18 },

  header: { backgroundColor: '#f8fafc', paddingTop: Platform.OS === 'android' ? 30 : 0 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16 },
  deliverLabel: { fontSize: 11, fontWeight: '800', color: COLORS.textGray, letterSpacing: 1.2 },
  locationSelector: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  locationText: { fontSize: 17, fontWeight: '800', color: COLORS.textDark, marginHorizontal: 8 },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 3, borderColor: 'white' },
  statusDot: { position: 'absolute', right: 0, top: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.green, borderWidth: 3, borderColor: 'white' },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 24,
    marginTop: 20,
    padding: 18,
    borderRadius: 22,
    shadowColor: COLORS.orange,
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 53, 0.1)',
    overflow: 'hidden',
  },
  searchInput: { flex: 1, marginHorizontal: 14, fontSize: 16, color: COLORS.textDark, fontWeight: '500' },
  searchDivider: { width: 1, height: 28, backgroundColor: '#e2e8f0', marginRight: 14 },

  categoriesScroll: { paddingHorizontal: 24, paddingVertical: 28 },
  categoryItem: { alignItems: 'center', marginRight: 18 },
  categoryIcon: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  categoryIconActive: { shadowColor: COLORS.orange, shadowOpacity: 0.4, shadowRadius: 12, elevation: 6 },
  categoryGlow: { ...StyleSheet.absoluteFillObject, opacity: 0.2 },
  categoryText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  categoryTextActive: { fontWeight: '800' },

  section: { marginBottom: 28 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 18, alignItems: 'center' },
  sectionTitle: { fontSize: 22, fontWeight: '900', color: COLORS.textDark, letterSpacing: -0.5 },
  sectionSubtitle: { fontSize: 13, color: COLORS.textGray, fontWeight: '500', marginTop: 2 },
  seeAllButton: { flexDirection: 'row', alignItems: 'center' },
  seeAll: { fontSize: 14, fontWeight: '700', color: COLORS.orange, marginRight: 4 },

  featuredCard: {
    width: 300,
    height: 380,
    borderRadius: 32,
    marginRight: 20,
    overflow: 'hidden',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  featuredImage: { width: '100%', height: '100%' },
  discountBadge: { position: 'absolute', top: 18, left: 18, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, overflow: 'hidden' },
  discountText: { color: 'white', fontWeight: '900', fontSize: 14 },
  priceTag: {
    position: 'absolute',
    top: 18,
    right: 18,
    overflow: 'hidden',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  priceText: { fontWeight: '900', fontSize: 18, color: COLORS.dark },
  priceCurrency: { fontWeight: '700', fontSize: 12, color: COLORS.orange, marginLeft: 4 },
  featuredContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  ratingText: { color: COLORS.orange, fontWeight: '800', marginLeft: 6, fontSize: 13 },
  ratingDivider: { width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: 10 },
  reviewsText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '600' },
  featuredTitle: { fontSize: 26, fontWeight: '900', color: 'white', marginBottom: 6, letterSpacing: -0.5 },
  featuredVendor: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 14, fontWeight: '600' },
  metaRow: { flexDirection: 'row' },
  metaBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, overflow: 'hidden' },
  metaText: { color: 'white', fontSize: 11, fontWeight: '700' },

  nearbyCard: { flexDirection: 'row', padding: 14, backgroundColor: 'white', borderRadius: 26, marginBottom: 14, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  nearbyImage: { width: 90, height: 90, borderRadius: 20, marginRight: 16 },
  nearbyHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  nearbyTitle: { fontSize: 17, fontWeight: '800', color: COLORS.textDark, marginRight: 8 },
  verifiedBadge: { backgroundColor: '#eff6ff', padding: 4, borderRadius: 8 },
  nearbySubtitle: { fontSize: 13, color: COLORS.textGray, marginBottom: 10, fontWeight: '500' },
  nearbyMeta: { flexDirection: 'row', gap: 10 },
  ratingBadge: { backgroundColor: '#fff7ed', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, flexDirection: 'row', alignItems: 'center' },
  ratingBadgeText: { color: COLORS.orange, fontSize: 11, fontWeight: '800', marginLeft: 4 },
  distanceBadge: { backgroundColor: '#f1f5f9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, flexDirection: 'row', alignItems: 'center' },
  timeBadge: { backgroundColor: '#f1f5f9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, flexDirection: 'row', alignItems: 'center' },
  distanceText: { color: COLORS.textGray, fontSize: 11, fontWeight: '700', marginLeft: 4 },

  statsBanner: { marginHorizontal: 24, marginTop: 20, marginBottom: 40, borderRadius: 28, padding: 28, flexDirection: 'row', justifyContent: 'space-around', overflow: 'hidden', shadowColor: COLORS.dark, shadowOpacity: 0.3, shadowRadius: 20, elevation: 8 },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 26, fontWeight: '900', color: 'white', marginTop: 8 },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: '700', marginTop: 4, letterSpacing: 0.5 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },

  bottomNavContainer: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    paddingBottom: Platform.OS === 'ios' ? 20 : 16,
    paddingHorizontal: 20,
  },
  bottomNav: { 
    height: 72, 
    borderRadius: 36, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-around', 
    paddingHorizontal: 20, 
    overflow: 'visible',
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2, 
    shadowRadius: 20, 
    elevation: 10,
  },
  fabContainer: { 
    position: 'absolute',
    top: -28,
    left: '50%',
    marginLeft: -34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: { 
    width: 68, 
    height: 68, 
    borderRadius: 34, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 4, 
    borderColor: 'white',
    overflow: 'hidden', 
    shadowColor: COLORS.orange, 
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, 
    shadowRadius: 16, 
    elevation: 12,
  },
  fabBadge: { 
    position: 'absolute', 
    top: 0, 
    right: 0, 
    width: 22, 
    height: 22, 
    borderRadius: 11, 
    backgroundColor: COLORS.green, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 3, 
    borderColor: 'white',
  },
  fabBadgeText: { color: 'white', fontSize: 11, fontWeight: '900' },
  fabGlow: { 
    position: 'absolute', 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: COLORS.orange, 
    opacity: 0.2, 
    top: -6,
    zIndex: -1,
  },
  iconButton: { 
    padding: 12, 
    borderRadius: 16,
    minWidth: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonActive: { 
    backgroundColor: COLORS.orange, 
    shadowColor: COLORS.orange, 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, 
    shadowRadius: 8, 
    elevation: 4,
  },
  iconBadge: { 
    position: 'absolute', 
    top: 6, 
    right: 6, 
    width: 18, 
    height: 18, 
    borderRadius: 9, 
    backgroundColor: COLORS.red, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  iconBadgeText: { color: 'white', fontSize: 9, fontWeight: '900' },

  vendorHeader: { borderBottomLeftRadius: 40, borderBottomRightRadius: 40, paddingBottom: 32, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 25, elevation: 8, paddingTop: Platform.OS === 'android' ? 30 : 0, overflow: 'hidden' },
  vendorHeaderContent: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 28, paddingTop: 16 },
  vendorTitle: { fontSize: 36, fontWeight: '900', color: COLORS.dark, letterSpacing: -1 },
  vendorSubtitle: { fontSize: 15, color: COLORS.textGray, fontWeight: '600', marginTop: 4 },
  logoutBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' },
  statsRow: { flexDirection: 'row', paddingHorizontal: 24, gap: 16 },
  statCardDark: { borderRadius: 26, padding: 24, overflow: 'hidden', shadowColor: COLORS.dark, shadowOpacity: 0.3, shadowRadius: 15, elevation: 6 },
  statCardLight: { backgroundColor: 'white', borderRadius: 26, padding: 24, borderWidth: 1, borderColor: '#e2e8f0' },
  statGlow: { position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.orange, opacity: 0.3 },
  statLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  statLabelDark: { color: COLORS.textGray, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  statValueWhite: { fontSize: 28, fontWeight: '900', color: 'white' },
  statCurrency: { fontSize: 15, fontWeight: '700', color: COLORS.orange, marginLeft: 6 },
  statValueDark: { fontSize: 28, fontWeight: '900', color: COLORS.dark },
  statTrend: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  statTrendText: { color: COLORS.green, fontSize: 12, fontWeight: '700', marginLeft: 6 },
  greenBadge: { backgroundColor: '#d1fae5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginLeft: 10 },
  greenBadgeText: { color: COLORS.green, fontSize: 13, fontWeight: '900' },
  statSubtext: { color: COLORS.textGray, fontSize: 12, fontWeight: '600', marginTop: 6 },

  queueContainer: { alignItems: 'center', marginBottom: 40 },
  queueHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  queueTitle: { fontSize: 18, fontWeight: '800', color: COLORS.dark, marginLeft: 10 },
  dialWrapper: { width: 260, height: 260, justifyContent: 'center', alignItems: 'center' },
  dialGlow: { position: 'absolute', width: 260, height: 260, borderRadius: 130, overflow: 'hidden' },
  dialCircle: { width: 240, height: 240, borderRadius: 120, justifyContent: 'center', alignItems: 'center', borderWidth: 10, borderColor: '#e2e8f0', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 25, elevation: 12, overflow: 'hidden' },
  dialNumber: { fontSize: 72, fontWeight: '900', color: COLORS.dark },
  dialLabel: { fontSize: 13, fontWeight: '800', color: COLORS.textGray, letterSpacing: 2, marginTop: 4 },
  dialSubtext: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  dialTime: { fontSize: 12, color: COLORS.textGray, fontWeight: '600', marginLeft: 6 },
  minusBtn: { position: 'absolute', bottom: 32, left: 32, width: 52, height: 52, borderRadius: 26, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  plusBtn: { position: 'absolute', bottom: 32, right: 32, width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', shadowColor: COLORS.orange, shadowOpacity: 0.4, shadowRadius: 12, elevation: 6 },

  newBadge: { backgroundColor: COLORS.red, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12, flexDirection: 'row', alignItems: 'center' },
  newBadgePulse: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'white', marginRight: 6 },
  newBadgeText: { color: 'white', fontSize: 11, fontWeight: '800' },
  orderCard: { backgroundColor: 'white', borderRadius: 28, padding: 24, marginBottom: 18, overflow: 'hidden', borderWidth: 1, borderColor: '#e2e8f0', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 12, elevation: 3 },
  orderStrip: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 7, overflow: 'hidden' },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  orderId: { fontSize: 18, fontWeight: '800', color: COLORS.dark },
  orderTypeBadge: { backgroundColor: '#fef3c7', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8, marginLeft: 10 },
  pickupBadge: { backgroundColor: '#dbeafe' },
  orderTypeText: { fontSize: 11, fontWeight: '800', color: '#92400e' },
  orderTime: { fontSize: 13, color: COLORS.textGray, marginTop: 4, fontWeight: '600' },
  orderPrice: { fontSize: 24, fontWeight: '900', color: COLORS.orange },
  orderPriceCurrency: { fontSize: 13, fontWeight: '700', color: COLORS.textGray, textAlign: 'right' },
  orderItems: { backgroundColor: '#f8fafc', padding: 16, borderRadius: 16, marginBottom: 18 },
  orderItemText: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6, lineHeight: 20 },
  orderActions: { flexDirection: 'row', gap: 12 },
  declineBtn: { flex: 1, paddingVertical: 14, backgroundColor: '#f1f5f9', borderRadius: 16, alignItems: 'center' },
  acceptBtn: { flex: 1, paddingVertical: 14, borderRadius: 16, alignItems: 'center', overflow: 'hidden', shadowColor: COLORS.green, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  btnTextGray: { color: COLORS.textGray, fontWeight: '800', fontSize: 14 },
  btnTextWhite: { color: 'white', fontWeight: '800', fontSize: 14 },

  driverTop: { paddingHorizontal: 24, paddingTop: Platform.OS === 'android' ? 40 : 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  driverProfile: { flexDirection: 'row', alignItems: 'center' },
  driverAvatar: { width: 52, height: 52, borderRadius: 26, borderWidth: 3, borderColor: 'white', marginRight: 14 },
  driverName: { color: 'white', fontSize: 20, fontWeight: '800' },
  onlineBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.green, marginRight: 8 },
  onlineText: { color: COLORS.green, fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  driverLogout: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },

  floatingStats: { position: 'absolute', top: 120, right: 24 },
  floatCard: { width: 100, padding: 14, borderRadius: 22, overflow: 'hidden', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.7)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 15, elevation: 8 },
  floatValue: { fontSize: 24, fontWeight: '900', color: COLORS.orange, marginTop: 6 },
  floatLabel: { fontSize: 10, color: 'rgba(255,255,255,0.6)', fontWeight: '800', marginTop: 4, letterSpacing: 0.5 },

  driverSheet: { position: 'absolute', bottom: 0, left: 0, right: 0, borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 28, paddingBottom: 40, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 30, elevation: 20 },
  dragHandle: { width: 44, height: 6, backgroundColor: '#cbd5e1', borderRadius: 3, alignSelf: 'center', marginBottom: 28 },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  taskTitle: { fontSize: 22, fontWeight: '900', color: COLORS.dark },
  statusPulse: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.orange, marginRight: 8 },
  pickupText: { color: COLORS.orange, fontWeight: '800', fontSize: 12 },

  routeContainer: { flexDirection: 'row', marginBottom: 28, alignItems: 'center' },
  routeLine: { alignItems: 'center', marginRight: 18, marginTop: 8 },
  dotStart: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#cbd5e1', borderWidth: 3, borderColor: '#e2e8f0' },
  line: { width: 3, height: 60, marginVertical: 6, overflow: 'hidden', borderRadius: 2 },
  dotEnd: { width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.orange, borderWidth: 4, borderColor: '#ffedd5', justifyContent: 'center', alignItems: 'center' },
  dotEndInner: { width: 4, height: 4, borderRadius: 2, backgroundColor: 'white' },
  routeDetails: { flex: 1 },
  locationBlock: { opacity: 1 },
  locName: { fontSize: 16, fontWeight: '800', color: COLORS.dark, marginBottom: 4 },
  locAddress: { fontSize: 13, color: COLORS.textGray, fontWeight: '600', marginBottom: 4 },
  locDistance: { fontSize: 12, color: COLORS.orange, fontWeight: '700' },
  navBtn: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', shadowColor: COLORS.orange, shadowOpacity: 0.5, shadowRadius: 15, elevation: 8 },

  orderSummary: { backgroundColor: '#f8fafc', padding: 18, borderRadius: 20, marginBottom: 18 },
  orderSummaryTitle: { fontSize: 14, fontWeight: '800', color: COLORS.dark, marginBottom: 10 },
  orderSummaryText: { fontSize: 13, color: COLORS.textGray, fontWeight: '600', marginBottom: 6 },
  orderTotal: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTopWidth: 2, borderTopColor: '#e2e8f0' },
  orderTotalLabel: { fontSize: 14, fontWeight: '800', color: COLORS.dark },
  orderTotalValue: { fontSize: 18, fontWeight: '900', color: COLORS.orange },

  glassCardContainer: { borderRadius: 32, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  glassContent: { padding: 18 },

    // ... autres styles existants ...
  
    // Ajoutez ces nouveaux styles pour DriverScreen
    driverContainer: { 
      flex: 1, 
      backgroundColor: COLORS.darker 
    },
    
    driverTop: { 
      paddingHorizontal: 24, 
      paddingTop: Platform.OS === 'android' ? 40 : 16, 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'flex-start' 
    },
    
    driverProfile: { 
      flexDirection: 'row', 
      alignItems: 'center' 
    },
    
    driverInfo: {
      marginLeft: 14,
    },
    
    driverAvatar: { 
      width: 52, 
      height: 52, 
      borderRadius: 26, 
      borderWidth: 3, 
      borderColor: 'white' 
    },
    
    driverName: { 
      color: 'white', 
      fontSize: 20, 
      fontWeight: '800' 
    },
    
    onlineBadge: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      marginTop: 4 
    },
    
    onlineDot: { 
      width: 8, 
      height: 8, 
      borderRadius: 4, 
      backgroundColor: COLORS.green, 
      marginRight: 8 
    },
    
    onlineText: { 
      color: COLORS.green, 
      fontSize: 11, 
      fontWeight: '800', 
      letterSpacing: 0.5 
    },
    
    driverLogout: { 
      width: 44, 
      height: 44, 
      borderRadius: 22, 
      justifyContent: 'center', 
      alignItems: 'center', 
      overflow: 'hidden', 
      borderWidth: 1, 
      borderColor: 'rgba(255,255,255,0.15)' 
    },
  
    floatingStats: { 
      position: 'absolute', 
      top: 120, 
      right: 24 
    },
    
    floatCard: { 
      width: 100, 
      padding: 14, 
      borderRadius: 22, 
      overflow: 'hidden', 
      alignItems: 'center', 
      backgroundColor: 'rgba(0,0,0,0.7)', 
      borderWidth: 1, 
      borderColor: 'rgba(255,255,255,0.12)', 
      shadowColor: '#000', 
      shadowOpacity: 0.3, 
      shadowRadius: 15, 
      elevation: 8 
    },
    
    floatIcon: {
      marginBottom: 8,
    },
    
    floatValue: { 
      fontSize: 24, 
      fontWeight: '900', 
      color: COLORS.orange, 
      marginTop: 6 
    },
    
    floatLabel: { 
      fontSize: 10, 
      color: 'rgba(255,255,255,0.6)', 
      fontWeight: '800', 
      marginTop: 4, 
      letterSpacing: 0.5 
    },
  
    driverSheet: { 
      position: 'absolute', 
      bottom: 0, 
      left: 0, 
      right: 0, 
      borderTopLeftRadius: 40, 
      borderTopRightRadius: 40, 
      padding: 28, 
      paddingBottom: 40, 
      overflow: 'hidden', 
      shadowColor: '#000', 
      shadowOpacity: 0.3, 
      shadowRadius: 30, 
      elevation: 20 
    },
    
    dragHandle: { 
      width: 44, 
      height: 6, 
      backgroundColor: '#cbd5e1', 
      borderRadius: 3, 
      alignSelf: 'center', 
      marginBottom: 28 
    },
    
    taskHeader: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginBottom: 28 
    },
    
    taskTitle: { 
      fontSize: 22, 
      fontWeight: '900', 
      color: COLORS.dark 
    },
    
    pickupBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fef3c7',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
    },
    
    statusPulse: { 
      width: 6, 
      height: 6, 
      borderRadius: 3, 
      backgroundColor: COLORS.orange, 
      marginRight: 8 
    },
    
    pickupText: { 
      color: COLORS.orange, 
      fontWeight: '800', 
      fontSize: 12 
    },
  
    routeContainer: { 
      flexDirection: 'row', 
      marginBottom: 28, 
      alignItems: 'center' 
    },
    
    routeLine: { 
      alignItems: 'center', 
      marginRight: 18, 
      marginTop: 8 
    },
    
    dotStart: { 
      width: 14, 
      height: 14, 
      borderRadius: 7, 
      backgroundColor: '#cbd5e1', 
      borderWidth: 3, 
      borderColor: '#e2e8f0' 
    },
    
    line: { 
      width: 3, 
      height: 60, 
      marginVertical: 6, 
      overflow: 'hidden', 
      borderRadius: 2 
    },
    
    dotEnd: { 
      width: 14, 
      height: 14, 
      borderRadius: 7, 
      backgroundColor: COLORS.orange, 
      borderWidth: 4, 
      borderColor: '#ffedd5', 
      justifyContent: 'center', 
      alignItems: 'center' 
    },
    
    dotEndInner: { 
      width: 4, 
      height: 4, 
      borderRadius: 2, 
      backgroundColor: 'white' 
    },
    
    routeDetails: { 
      flex: 1 
    },
    
    locationBlock: { 
      opacity: 1 
    },
    
    locName: { 
      fontSize: 16, 
      fontWeight: '800', 
      color: COLORS.dark, 
      marginBottom: 4 
    },
    
    locAddress: { 
      fontSize: 13, 
      color: COLORS.textGray, 
      fontWeight: '600', 
      marginBottom: 4 
    },
    
    locDistance: { 
      fontSize: 12, 
      color: COLORS.orange, 
      fontWeight: '700' 
    },
    
    navBtn: { 
      width: 60, 
      height: 60, 
      borderRadius: 30, 
      justifyContent: 'center', 
      alignItems: 'center', 
      overflow: 'hidden', 
      shadowColor: COLORS.orange, 
      shadowOpacity: 0.5, 
      shadowRadius: 15, 
      elevation: 8 
    },
  
    orderSummary: { 
      backgroundColor: '#f8fafc', 
      padding: 18, 
      borderRadius: 20, 
      marginBottom: 18 
    },
    
    orderSummaryTitle: { 
      fontSize: 14, 
      fontWeight: '800', 
      color: COLORS.dark, 
      marginBottom: 10 
    },
    
    orderSummaryText: { 
      fontSize: 13, 
      color: COLORS.textGray, 
      fontWeight: '600', 
      marginBottom: 6 
    },
    
    orderTotal: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      marginTop: 12, 
      paddingTop: 12, 
      borderTopWidth: 2, 
      borderTopColor: '#e2e8f0' 
    },
    
    orderTotalLabel: { 
      fontSize: 14, 
      fontWeight: '800', 
      color: COLORS.dark 
    },
    
    orderTotalValue: { 
      fontSize: 18, 
      fontWeight: '900', 
      color: COLORS.orange 
    }
});
