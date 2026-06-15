import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../utils/theme';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import RecepcaoScreen from '../screens/RecepcaoScreen';
import TriagemScreen from '../screens/TriagemScreen';
import PainelMedicoScreen from '../screens/PainelMedicoScreen';
import SADTScreen from '../screens/SADTScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
        <ActivityIndicator color={colors.text.onPrimary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.text.onPrimary,
          headerTitleStyle: { fontWeight: '700' },
          headerBackTitle: 'Voltar',
        }}
      >
        {!user ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Recepcao"
              component={RecepcaoScreen}
              options={{
                title: 'Recepção',
                headerLargeTitle: true,
              }}
            />
            <Stack.Screen
              name="Triagem"
              component={TriagemScreen}
              options={{
                title: 'Triagem',
                headerLargeTitle: true,
              }}
            />
            <Stack.Screen
              name="PainelMedico"
              component={PainelMedicoScreen}
              options={{
                title: 'Painel Médico',
                headerLargeTitle: true,
              }}
            />
            <Stack.Screen
              name="SADT"
              component={SADTScreen}
              options={{
                title: 'SADT / Exames',
                headerLargeTitle: true,
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
