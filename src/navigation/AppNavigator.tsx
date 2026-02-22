import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductsListScreen from '@/screens/ProductsListScreen';
import ProductDetailScreen from '@/screens/ProductDetailScreen';
import AddProductScreen from '@/screens/AddProductScreen';
import EditProductScreen from '@/screens/EditProductScreen';
import DeleteProductModal from '@/screens/DeleteProductModal';
import type { RootStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator(): React.JSX.Element {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="ProductsList"
                screenOptions={{
                    headerTitle: 'BANCO',
                    headerTitleAlign: 'center',
                    headerTitleStyle: {
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: '#0F265C',
                    },
                }}
            >
                <Stack.Screen
                    name="ProductsList"
                    component={ProductsListScreen}
                    options={{ title: 'BANCO' }}
                />
                <Stack.Screen
                    name="ProductDetail"
                    component={ProductDetailScreen}
                    options={{ title: 'BANCO' }}
                />
                <Stack.Screen
                    name="AddProduct"
                    component={AddProductScreen}
                    options={{ title: 'BANCO' }}
                />
                <Stack.Screen
                    name="EditProduct"
                    component={EditProductScreen}
                    options={{ title: 'BANCO' }}
                />
                <Stack.Screen
                    name="DeleteProduct"
                    component={DeleteProductModal}
                    options={{ presentation: 'modal', title: 'BANCO' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigator;
