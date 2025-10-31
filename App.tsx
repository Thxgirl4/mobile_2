import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from './screens/Home';
import SchedulingClient from './screens/SchedulingClient';
import Services from './screens/Services';
import ConsultScheduling from './screens/ConsultScheduling';
import InitialPage from './screens/InitialPage';
import { useEffect } from 'react';
import { Database } from './database/Database';

const Drawer = createDrawerNavigator();

export default function App() {
  useEffect (() => {
    Database.initDb().then(
      () => console.log("BD iniciado ")
    ).catch(error => {
      console.error("Erro ao inicializar BD:", error);
    })
  }, []);

  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen 
          name='InitialPage' 
          component={InitialPage}
          options={{
            headerShown: false,
            drawerItemStyle: { display: 'none' }
          }}
        />
        <Drawer.Screen name='Home' component={Home}/>
        <Drawer.Screen name='Services' component={Services}/>
        <Drawer.Screen name='SchedulingClient' component={SchedulingClient}/>
        <Drawer.Screen name='ConsultScheduling' component={ConsultScheduling}/>
      </Drawer.Navigator>
    </NavigationContainer>
  )
}
