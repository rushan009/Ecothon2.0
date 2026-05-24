import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import AuthLandingScreen from '../screens/auth/AuthLandingScreen';
import AuthOnboardingScreen from '../screens/auth/AuthOnboardingScreen';
import AuthLoginScreen from '../screens/auth/AuthLoginScreen';
import AuthSignupScreen from '../screens/auth/AuthSignupScreen';
import RegistrationDetailsScreen from '../screens/auth/RegistrationDetailsScreen';
import RoleSelectionScreen from '../screens/auth/RoleSelectionScreen';
import AdminDashboardScreen from '../screens/AdminScreen';
import {
  CollectorActivePickupScreen,
  CollectorConfirmCollectionScreen,
  CollectorDashboardScreen,
  CollectorEarningsScreen,
  CollectorHistoryScreen,
  CollectorLoginScreen,
  CollectorMapScreen,
  CollectorProfileScreen,
} from '../screens/CollectorScreens';
import {
  PickupBookingScreen,
  PickupCompleteScreen,
  PickupHistoryScreen,
  RewardsScreen,
  ScrapPricesScreen,
  LiveTrackingScreen,
  UserHomeScreen,
  UserProfileScreen,
  WasteScannerScreen,
  userTabBar,
} from '../screens/UserScreens';
import { colors } from '../theme/tokens';

const RootStack = createNativeStackNavigator();
const UserStack = createNativeStackNavigator();
const UserTabs = createBottomTabNavigator();
const CollectorStack = createNativeStackNavigator();
const AdminStack = createNativeStackNavigator();

function UserTabNavigator() {
  return (
    <UserTabs.Navigator tabBar={userTabBar} screenOptions={{ headerShown: false }}>
      <UserTabs.Screen name="Home" component={UserHomeScreen} />
      <UserTabs.Screen name="Scan" component={WasteScannerScreen} />
      <UserTabs.Screen name="History" component={PickupHistoryScreen} />
      <UserTabs.Screen name="Rewards" component={RewardsScreen} />
      <UserTabs.Screen name="Profile" component={UserProfileScreen} />
    </UserTabs.Navigator>
  );
}

function UserFlow() {
  return (
    <UserStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <UserStack.Screen name="UserTabs" component={UserTabNavigator} />
      <UserStack.Screen name="WasteScanner" component={WasteScannerScreen} />
      <UserStack.Screen name="PickupBooking" component={PickupBookingScreen} />
      <UserStack.Screen name="LiveTracking" component={LiveTrackingScreen} />
      <UserStack.Screen name="PickupComplete" component={PickupCompleteScreen} />
      <UserStack.Screen name="ScrapPrices" component={ScrapPricesScreen} />
    </UserStack.Navigator>
  );
}

function CollectorFlow() {
  return (
    <CollectorStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <CollectorStack.Screen name="CollectorLogin" component={CollectorLoginScreen} />
      <CollectorStack.Screen name="CollectorDashboard" component={CollectorDashboardScreen} />
      <CollectorStack.Screen name="CollectorMap" component={CollectorMapScreen} />
      <CollectorStack.Screen name="CollectorActivePickup" component={CollectorActivePickupScreen} />
      <CollectorStack.Screen name="CollectorConfirmCollection" component={CollectorConfirmCollectionScreen} />
      <CollectorStack.Screen name="CollectorEarnings" component={CollectorEarningsScreen} />
      <CollectorStack.Screen name="CollectorProfile" component={CollectorProfileScreen} />
      <CollectorStack.Screen name="CollectorHistory" component={CollectorHistoryScreen} />
    </CollectorStack.Navigator>
  );
}

function AdminFlow() {
  return (
    <AdminStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <AdminStack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
    </AdminStack.Navigator>
  );
}

export default function AppNavigator({ initialRouteName = 'AuthLanding' }) {
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: colors.background,
        },
      }}
    >
      <View style={styles.root}>
        <RootStack.Navigator
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
          initialRouteName={initialRouteName}
        >
          <RootStack.Screen name="AuthLanding" component={AuthLandingScreen} />
          <RootStack.Screen name="AuthOnboarding" component={AuthOnboardingScreen} />
          <RootStack.Screen name="UserLogin" component={AuthLoginScreen} />
          <RootStack.Screen name="AuthSignup" component={AuthSignupScreen} />
          <RootStack.Screen name="AuthRegistrationDetails" component={RegistrationDetailsScreen} />
          <RootStack.Screen name="AuthRoleSelection" component={RoleSelectionScreen} />
          <RootStack.Screen name="UserApp" component={UserFlow} />
          <RootStack.Screen name="CollectorApp" component={CollectorFlow} />
          <RootStack.Screen name="AdminApp" component={AdminFlow} />
        </RootStack.Navigator>
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
