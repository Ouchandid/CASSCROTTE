import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import {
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
    Plus,
    Search,
    ShoppingBag,
    Star,
    User,
    Utensils,
    Zap
} from 'lucide-react-native';
import { useState } from 'react';
import {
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
    View
} from 'react-native';

/**
 * CASSCROTTE PREMIUM MOBILE APP
 * Adapted for Expo Router (app/index.tsx)
 */

const { width, height } = Dimensions.get('window');

// --- THEME ---
const COLORS = {
  dark: '#020617',     // Slate 950
  darker: '#0f172a',   // Slate 900
  orange: '#f97316',   // Orange 500
  red: '#dc2626',      // Red 600
  white: '#FFFFFF',
  textGray: '#94a3b8', // Slate 400
  glassBorder: 'rgba(255,255,255,0.15)',
  glassBg: 'rgba(255,255,255,0.1)',
};

// --- MOCK DATA ---
const IMAGES = {
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60",
  tacos: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=500&q=60",
  pizza: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=60",
  sushi: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=60",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
  map_dark: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
};

const CATEGORIES = [
  { id: 1, name: 'Tacos', icon: '🌮' },
  { id: 2, name: 'Burgers', icon: '🍔' },
  { id: 3, name: 'Pizza', icon: '🍕' },
  { id: 4, name: 'Sushi', icon: '🍣' },
  { id: 5, name: 'Drinks', icon: '🥤' },
];

const POPULAR_ITEMS = [
  { id: 1, name: 'Double Cheese XL', vendor: 'Snack Amine', price: '45 MAD', rating: 4.8, image: IMAGES.burger, time: '15-20 min' },
  { id: 2, name: 'Tacos Supreme', vendor: 'Magic Tacos', price: '35 MAD', rating: 4.5, image: IMAGES.tacos, time: '20-30 min' },
  { id: 3, name: 'Pizza Royale', vendor: 'Luigi’s', price: '60 MAD', rating: 4.9, image: IMAGES.pizza, time: '25-40 min' },
];

// --- UTILITY COMPONENTS ---

const GlassCard = ({ children, style, onPress }) => {
  return (
    <TouchableOpacity activeOpacity={onPress ? 0.8 : 1} onPress={onPress} style={[styles.glassCardContainer, style]}>
      <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
      <View style={styles.glassContent}>{children}</View>
    </TouchableOpacity>
  );
};

const PrimaryButton = ({ title, icon: Icon, onPress, style }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={[styles.primaryButton, style]}>
    <LinearGradient
      colors={[COLORS.orange, COLORS.red]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={StyleSheet.absoluteFill}
    />
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {Icon && <Icon size={20} color="white" style={{ marginRight: 8 }} />}
      <Text style={styles.primaryButtonText}>{title}</Text>
    </View>
  </TouchableOpacity>
);

const IconButton = ({ icon: Icon, onPress, active, style }) => (
  <TouchableOpacity 
    onPress={onPress} 
    style={[
      styles.iconButton, 
      active && styles.iconButtonActive,
      style
    ]}
  >
    <Icon size={24} color={active ? COLORS.white : COLORS.textGray} />
  </TouchableOpacity>
);

// --- SCREENS ---

const LoginScreen = ({ onLogin }) => {
  return (
    <View style={styles.loginContainer}>
      <StatusBar barStyle="light-content" />
      
      {/* Background & Overlays */}
      <Image source={{ uri: IMAGES.burger }} style={styles.backgroundImage} blurRadius={0} />
      <LinearGradient
        colors={[COLORS.dark, 'transparent', COLORS.dark]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(2, 6, 23, 0.7)' }]} />

      {/* Decorative Orbs */}
      <View style={[styles.orb, { top: -100, right: -100, backgroundColor: COLORS.orange }]} />
      <View style={[styles.orb, { bottom: -100, left: -100, backgroundColor: COLORS.red }]} />

      {/* Content */}
      <SafeAreaView style={{ flex: 1, justifyContent: 'flex-end', padding: 24 }}>
        <View style={{ marginBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <LinearGradient
              colors={[COLORS.orange, COLORS.red]}
              style={styles.logoIcon}
            >
              <Flame size={24} color="white" fill="white" />
            </LinearGradient>
            <Text style={styles.logoText}>Casscrotte</Text>
          </View>
          <Text style={styles.logoSubtitle}>
            Craving something <Text style={{ color: COLORS.orange, fontWeight: 'bold' }}>extraordinary</Text>?
          </Text>
        </View>

        {/* Login Card */}
        <View style={styles.loginCard}>
          <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
          
          <View style={styles.roleSwitcher}>
            {['Client', 'Vendor', 'Driver'].map((role) => (
              <TouchableOpacity key={role} onPress={() => onLogin(role.toLowerCase())} style={styles.roleBtn}>
                <Text style={styles.roleBtnText}>{role}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputContainer}>
            <TextInput 
              placeholder="Email Address" 
              placeholderTextColor="rgba(255,255,255,0.4)" 
              style={styles.input} 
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

          <PrimaryButton title="Login to Experience" onPress={() => onLogin('client')} style={{ marginTop: 20 }} />
        </View>
        
        <Text style={styles.disclaimer}>By continuing, you agree to our Terms of Service.</Text>
      </SafeAreaView>
    </View>
  );
};

const ClientHomeScreen = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <SafeAreaView style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.deliverLabel}>DELIVERING TO</Text>
            <TouchableOpacity style={styles.locationSelector}>
              <MapPin size={16} color={COLORS.orange} />
              <Text style={styles.locationText}>Casablanca, Maarif</Text>
              <ChevronRight size={16} color={COLORS.textGray} />
            </TouchableOpacity>
          </View>
          <View>
            <Image source={{ uri: IMAGES.avatar }} style={styles.avatar} />
            <View style={styles.statusDot} />
          </View>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color={COLORS.textGray} />
          <TextInput placeholder="What are you craving?" style={styles.searchInput} placeholderTextColor="#94a3b8" />
          <View style={styles.verticalDivider} />
          <Utensils size={18} color={COLORS.textGray} />
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
          {CATEGORIES.map((cat, i) => (
            <TouchableOpacity key={cat.id} style={styles.categoryItem}>
              <View style={[styles.categoryIcon, i === 0 && styles.categoryIconActive]}>
                <Text style={{ fontSize: 24 }}>{cat.icon}</Text>
              </View>
              <Text style={[styles.categoryText, i === 0 && styles.categoryTextActive]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Now <Text>🔥</Text></Text>
            <Text style={styles.seeAll}>See All</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24 }}>
            {POPULAR_ITEMS.map((item) => (
              <TouchableOpacity key={item.id} activeOpacity={0.9} style={styles.featuredCard}>
                <Image source={{ uri: item.image }} style={styles.featuredImage} />
                <LinearGradient 
                  colors={['transparent', 'rgba(0,0,0,0.8)']} 
                  style={StyleSheet.absoluteFill} 
                />
                
                <View style={styles.priceTag}>
                  <BlurView intensity={80} style={StyleSheet.absoluteFill} />
                  <Text style={styles.priceText}>{item.price}</Text>
                </View>

                <View style={styles.featuredContent}>
                  <View style={styles.ratingContainer}>
                    <Star size={12} color={COLORS.orange} fill={COLORS.orange} />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                  <Text style={styles.featuredTitle}>{item.name}</Text>
                  <Text style={styles.featuredVendor}>{item.vendor}</Text>
                  
                  <View style={styles.metaRow}>
                    <BlurView intensity={20} style={styles.metaBadge}>
                       <Clock size={10} color="white" style={{ marginRight: 4 }} />
                       <Text style={styles.metaText}>{item.time}</Text>
                    </BlurView>
                    <BlurView intensity={20} style={[styles.metaBadge, { marginLeft: 8 }]}>
                       <Bike size={10} color="white" style={{ marginRight: 4 }} />
                       <Text style={styles.metaText}>Free</Text>
                    </BlurView>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Nearby */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 24, marginBottom: 16 }]}>Nearby Favorites</Text>
          <View style={{ paddingHorizontal: 24 }}>
            {[1, 2, 3].map((_, i) => (
              <TouchableOpacity key={i} activeOpacity={0.8} style={styles.nearbyCard}>
                <Image source={{ uri: IMAGES.sushi }} style={styles.nearbyImage} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.nearbyTitle}>Sushi Master</Text>
                  <Text style={styles.nearbySubtitle}>Japanese • Asian • Healthy</Text>
                  <View style={styles.nearbyMeta}>
                    <View style={styles.ratingBadge}>
                      <Text style={styles.ratingBadgeText}>4.9 ★</Text>
                    </View>
                    <View style={styles.distanceBadge}>
                      <Text style={styles.distanceText}>2.4 km</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Bottom Nav */}
      <View style={styles.bottomNavContainer}>
        <BlurView intensity={90} tint="light" style={styles.bottomNav}>
          <IconButton icon={Flame} active={activeTab === 'Home'} onPress={() => setActiveTab('Home')} />
          <IconButton icon={MapIcon} active={activeTab === 'Map'} onPress={() => setActiveTab('Map')} />
          
          <View style={styles.fabContainer}>
            <TouchableOpacity style={styles.fab}>
              <ShoppingBag size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </View>

          <IconButton icon={Heart} active={activeTab === 'Saved'} onPress={() => setActiveTab('Saved')} />
          <IconButton icon={User} active={activeTab === 'Profile'} onPress={onLogout} />
        </BlurView>
      </View>
    </View>
  );
};

const VendorDashboardScreen = ({ onLogout }) => {
  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" />
      
      {/* Curved Header */}
      <View style={styles.vendorHeader}>
        <SafeAreaView>
          <View style={styles.vendorHeaderContent}>
            <View>
              <Text style={styles.vendorTitle}>Dashboard</Text>
              <Text style={styles.vendorSubtitle}>Chez Amine • Casablanca</Text>
            </View>
            <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
              <LogOut size={20} color={COLORS.textGray} />
            </TouchableOpacity>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsRow}>
            <View style={styles.statCardDark}>
              <View style={styles.statGlow} />
              <Text style={styles.statLabel}>REVENUE</Text>
              <Text style={styles.statValueWhite}>2.4k <Text style={{ color: COLORS.orange, fontSize: 14 }}>MAD</Text></Text>
            </View>
            <View style={styles.statCardLight}>
              <Text style={styles.statLabelDark}>ORDERS</Text>
              <Text style={styles.statValueDark}>18 <Text style={{ color: 'green', fontSize: 14 }}>↑</Text></Text>
            </View>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {/* Queue Dial */}
        <View style={styles.queueContainer}>
          <Text style={styles.queueHeader}><Zap size={20} color={COLORS.orange} /> Live Queue</Text>
          
          <View style={styles.dialWrapper}>
            <View style={styles.dialGlow} />
            <View style={styles.dialCircle}>
              <Text style={styles.dialNumber}>12</Text>
              <Text style={styles.dialLabel}>WAITING</Text>

              <TouchableOpacity style={styles.minusBtn}>
                <Minus size={20} color={COLORS.textGray} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.plusBtn}>
                <Plus size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Orders */}
        <View style={{ marginTop: 20 }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Incoming</Text>
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>3 New</Text>
            </View>
          </View>

          {[1, 2].map((_, i) => (
            <View key={i} style={styles.orderCard}>
              <View style={styles.orderStrip} />
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderId}>Order #20{i + 4}</Text>
                  <Text style={styles.orderTime}>2 mins ago • Delivery</Text>
                </View>
                <Text style={styles.orderPrice}>120 <Text style={{ fontSize: 12 }}>MAD</Text></Text>
              </View>
              <View style={styles.orderItems}>
                <Text style={styles.orderItemText}>2x Tacos Viande Hachée (XL)</Text>
                <Text style={styles.orderItemText}>1x Coca Cola Zero</Text>
              </View>
              <View style={styles.orderActions}>
                 <TouchableOpacity style={styles.declineBtn}><Text style={styles.btnTextGray}>Decline</Text></TouchableOpacity>
                 <TouchableOpacity style={styles.acceptBtn}><Text style={styles.btnTextWhite}>Accept Order</Text></TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const DriverScreen = ({ onLogout }) => {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.darker }}>
      <StatusBar barStyle="light-content" />
      
      {/* Map Background */}
      <Image source={{ uri: IMAGES.map_dark }} style={[StyleSheet.absoluteFill, { opacity: 0.6 }]} />
      
      {/* Top Overlay */}
      <SafeAreaView style={styles.driverTop}>
        <View style={styles.driverProfile}>
          <Image source={{ uri: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80" }} style={styles.driverAvatar} />
          <View>
            <Text style={styles.driverName}>Ahmed B.</Text>
            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>ONLINE</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.driverLogout}>
           <LogOut size={18} color="white" />
        </TouchableOpacity>
      </SafeAreaView>

      {/* Floating Stats */}
      <View style={styles.floatingStats}>
        <View style={styles.floatCard}>
          <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
          <Text style={styles.floatValue}>12</Text>
          <Text style={styles.floatLabel}>TRIPS</Text>
        </View>
        <View style={[styles.floatCard, { marginTop: 12 }]}>
          <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
          <Text style={[styles.floatValue, { color: 'white' }]}>145</Text>
          <Text style={styles.floatLabel}>MAD</Text>
        </View>
      </View>

      {/* Bottom Sheet */}
      <View style={styles.driverSheet}>
        <View style={styles.dragHandle} />
        
        <View style={styles.taskHeader}>
          <Text style={styles.taskTitle}>Current Task</Text>
          <View style={styles.pickupBadge}>
            <Text style={styles.pickupText}>Picking Up</Text>
          </View>
        </View>

        {/* Route Visual */}
        <View style={styles.routeContainer}>
          <View style={styles.routeLine}>
             <View style={styles.dotStart} />
             <View style={styles.line} />
             <View style={styles.dotEnd} />
          </View>
          <View style={{ flex: 1, justifyContent: 'space-between', height: 80 }}>
            <View style={{ opacity: 0.5 }}>
              <Text style={styles.locName}>Snack Amine</Text>
              <Text style={styles.locAddress}>Rue des FAR, Maarif</Text>
            </View>
            <View>
              <Text style={styles.locName}>Client: Sarah M.</Text>
              <Text style={styles.locAddress}>Resid. Al Yassmine, Apt 4</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.navBtn}>
             <Navigation size={24} color="white" fill="white" />
          </TouchableOpacity>
        </View>

        <PrimaryButton title="Mark as Picked Up" onPress={() => {}} />
      </View>
    </View>
  );
};

// --- MAIN NAVIGATOR ---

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

// --- STYLES ---

const styles = StyleSheet.create({
  // Shared
  screenContainer: { flex: 1, backgroundColor: '#f8fafc' },
  primaryButton: {
    height: 56,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  primaryButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  
  // Login
  loginContainer: { flex: 1, backgroundColor: COLORS.darker },
  backgroundImage: { ...StyleSheet.absoluteFillObject, opacity: 0.6 },
  orb: { position: 'absolute', width: 250, height: 250, borderRadius: 125, opacity: 0.4 },
  logoIcon: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  logoText: { fontSize: 40, fontWeight: '900', color: 'white' },
  logoSubtitle: { fontSize: 18, color: '#cbd5e1', width: '80%' },
  loginCard: {
    marginTop: 32,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.3)'
  },
  roleSwitcher: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 4, marginBottom: 20 },
  roleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  roleBtnText: { color: 'white', fontWeight: '600', fontSize: 13 },
  inputContainer: { marginBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)' },
  input: { height: 50, color: 'white', fontSize: 16 },
  disclaimer: { textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginTop: 24, fontSize: 12 },

  // Client Home
  header: { backgroundColor: '#f8fafc', paddingTop: Platform.OS === 'android' ? 30 : 0 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12 },
  deliverLabel: { fontSize: 10, fontWeight: 'bold', color: '#94a3b8', letterSpacing: 1 },
  locationSelector: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: { fontSize: 16, fontWeight: 'bold', color: '#1e293b', marginHorizontal: 6 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'white' },
  statusDot: { position: 'absolute', right: 0, top: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.red, borderWidth: 2, borderColor: 'white' },
  
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', marginHorizontal: 24, marginTop: 16, padding: 16, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  searchInput: { flex: 1, marginHorizontal: 12, fontSize: 15, color: COLORS.darker },
  verticalDivider: { width: 1, height: 24, backgroundColor: '#e2e8f0', marginRight: 12 },
  
  categoriesScroll: { paddingHorizontal: 24, paddingVertical: 24 },
  categoryItem: { alignItems: 'center', marginRight: 16 },
  categoryIcon: { width: 70, height: 70, borderRadius: 20, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
  categoryIconActive: { backgroundColor: COLORS.orange, shadowColor: COLORS.orange, shadowOpacity: 0.3 },
  categoryText: { fontSize: 12, fontWeight: '600', color: '#64748b' },
  categoryTextActive: { color: COLORS.orange },

  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 16, alignItems: 'center' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  seeAll: { fontSize: 14, fontWeight: 'bold', color: COLORS.orange },

  featuredCard: { width: 280, height: 340, borderRadius: 32, marginRight: 20, overflow: 'hidden', backgroundColor: 'white' },
  featuredImage: { width: '100%', height: '100%' },
  priceTag: { position: 'absolute', top: 16, right: 16, overflow: 'hidden', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: 'rgba(255,255,255,0.9)' },
  priceText: { fontWeight: '900', fontSize: 14, color: COLORS.darker },
  featuredContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  ratingText: { color: COLORS.orange, fontWeight: 'bold', marginLeft: 4, fontSize: 12 },
  featuredTitle: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 4 },
  featuredVendor: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 },
  metaRow: { flexDirection: 'row' },
  metaBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, overflow: 'hidden' },
  metaText: { color: 'white', fontSize: 10, fontWeight: '600' },

  nearbyCard: { flexDirection: 'row', padding: 12, backgroundColor: 'white', borderRadius: 24, marginBottom: 12, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8 },
  nearbyImage: { width: 80, height: 80, borderRadius: 16, marginRight: 16 },
  nearbyTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.darker },
  nearbySubtitle: { fontSize: 12, color: '#64748b', marginVertical: 4 },
  nearbyMeta: { flexDirection: 'row', gap: 8 },
  ratingBadge: { backgroundColor: '#fff7ed', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  ratingBadgeText: { color: COLORS.orange, fontSize: 10, fontWeight: 'bold' },
  distanceBadge: { backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  distanceText: { color: '#64748b', fontSize: 10, fontWeight: '600' },

  bottomNavContainer: { position: 'absolute', bottom: 30, left: 20, right: 20 },
  bottomNav: { height: 70, borderRadius: 35, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.85)' },
  fabContainer: { position: 'relative', top: -20 },
  fab: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.darker, justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: '#f8fafc', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  badge: { position: 'absolute', top: 0, right: 0, width: 20, height: 20, borderRadius: 10, backgroundColor: COLORS.orange, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'white' },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  iconButton: { padding: 12, borderRadius: 16 },
  iconButtonActive: { backgroundColor: COLORS.orange },

  // Vendor
  vendorHeader: { backgroundColor: 'white', borderBottomLeftRadius: 40, borderBottomRightRadius: 40, paddingBottom: 30, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 20, elevation: 5, paddingTop: Platform.OS === 'android' ? 30 : 0 },
  vendorHeaderContent: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 24, paddingTop: 12 },
  vendorTitle: { fontSize: 32, fontWeight: '900', color: COLORS.darker },
  vendorSubtitle: { fontSize: 14, color: '#64748b', fontWeight: '500' },
  logoutBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' },
  statsRow: { flexDirection: 'row', paddingHorizontal: 24, gap: 16 },
  statCardDark: { flex: 1, backgroundColor: COLORS.darker, borderRadius: 24, padding: 20, overflow: 'hidden' },
  statCardLight: { flex: 1, backgroundColor: 'white', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: '#f1f5f9' },
  statGlow: { position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.orange, opacity: 0.4 },
  statLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  statLabelDark: { color: '#94a3b8', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  statValueWhite: { fontSize: 24, fontWeight: '900', color: 'white', marginTop: 4 },
  statValueDark: { fontSize: 24, fontWeight: '900', color: COLORS.darker, marginTop: 4 },
  
  queueContainer: { alignItems: 'center', marginBottom: 32 },
  queueHeader: { fontSize: 16, fontWeight: 'bold', color: COLORS.darker, marginBottom: 24 },
  dialWrapper: { width: 240, height: 240, justifyContent: 'center', alignItems: 'center' },
  dialGlow: { position: 'absolute', width: 240, height: 240, borderRadius: 120, backgroundColor: COLORS.orange, opacity: 0.1 },
  dialCircle: { width: 220, height: 220, borderRadius: 110, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 8, borderColor: '#f1f5f9', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20, elevation: 10 },
  dialNumber: { fontSize: 64, fontWeight: '900', color: COLORS.darker },
  dialLabel: { fontSize: 12, fontWeight: 'bold', color: '#94a3b8', letterSpacing: 2 },
  minusBtn: { position: 'absolute', bottom: 30, left: 30, width: 48, height: 48, borderRadius: 24, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' },
  plusBtn: { position: 'absolute', bottom: 30, right: 30, width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.orange, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.orange, shadowOpacity: 0.4, shadowRadius: 10 },

  newBadge: { backgroundColor: COLORS.red, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  newBadgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  orderCard: { backgroundColor: 'white', borderRadius: 24, padding: 20, marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#f1f5f9' },
  orderStrip: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, backgroundColor: COLORS.orange },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  orderId: { fontSize: 16, fontWeight: 'bold', color: COLORS.darker },
  orderTime: { fontSize: 12, color: '#94a3b8' },
  orderPrice: { fontSize: 20, fontWeight: '900', color: COLORS.orange },
  orderItems: { backgroundColor: '#f8fafc', padding: 12, borderRadius: 12, marginBottom: 16 },
  orderItemText: { fontSize: 14, fontWeight: '500', color: '#334155', marginBottom: 4 },
  orderActions: { flexDirection: 'row', gap: 12 },
  declineBtn: { flex: 1, paddingVertical: 12, backgroundColor: '#f1f5f9', borderRadius: 12, alignItems: 'center' },
  acceptBtn: { flex: 1, paddingVertical: 12, backgroundColor: COLORS.darker, borderRadius: 12, alignItems: 'center' },
  btnTextGray: { color: '#94a3b8', fontWeight: 'bold' },
  btnTextWhite: { color: 'white', fontWeight: 'bold' },

  // Driver
  driverTop: { paddingHorizontal: 24, paddingTop: Platform.OS === 'android' ? 40 : 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  driverProfile: { flexDirection: 'row', alignItems: 'center' },
  driverAvatar: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: 'white', marginRight: 12 },
  driverName: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  onlineBadge: { flexDirection: 'row', alignItems: 'center' },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4ade80', marginRight: 6 },
  onlineText: { color: '#4ade80', fontSize: 10, fontWeight: 'bold' },
  driverLogout: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  
  floatingStats: { position: 'absolute', top: 100, right: 24 },
  floatCard: { width: 90, padding: 12, borderRadius: 20, overflow: 'hidden', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  floatValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.orange },
  floatLabel: { fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: 'bold' },
  
  driverSheet: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 24, paddingBottom: 40 },
  dragHandle: { width: 40, height: 6, backgroundColor: '#e2e8f0', borderRadius: 3, alignSelf: 'center', marginBottom: 24 },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  taskTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.darker },
  pickupBadge: { backgroundColor: '#fff7ed', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  pickupText: { color: COLORS.orange, fontWeight: 'bold', fontSize: 12 },
  
  routeContainer: { flexDirection: 'row', marginBottom: 24 },
  routeLine: { alignItems: 'center', marginRight: 16, marginTop: 6 },
  dotStart: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#cbd5e1' },
  line: { width: 2, height: 40, backgroundColor: '#e2e8f0', marginVertical: 4 },
  dotEnd: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.orange, borderWidth: 3, borderColor: '#ffedd5' },
  locName: { fontSize: 16, fontWeight: 'bold', color: COLORS.darker },
  locAddress: { fontSize: 12, color: '#64748b' },
  navBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.orange, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginLeft: 'auto', shadowColor: COLORS.orange, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 },

  // Utility
  glassCardContainer: { borderRadius: 32, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  glassContent: { padding: 16 },
});