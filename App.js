import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

import Cadastro from "./paginas/cadastro";
import Login from "./paginas/login";
import Cep from "./paginas/cep";

const Stack = createNativeStackNavigator();

export default function App() {
  return (

    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="cadastro" component={Cadastro} />
        <Stack.Screen name="Cep" component={Cep} />
      </Stack.Navigator>
    </NavigationContainer>

  );

}