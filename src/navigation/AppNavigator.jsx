import Category from "@/src/screens/Category";
import Create from "@/src/screens/Create";
import Home from "@/src/screens/Home";
import Insights from "@/src/screens/Insights";
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MyTabs() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Home" component={Home}  options={{
                tabBarIcon:({color,size,focused})=>(
                       <AntDesign name="home" size={24} color={"black"} />
                )
            }}/>
             <Tab.Screen name="Create" component={Create}  options={{
                tabBarIcon:({color,size,focused})=>(
                       <Ionicons name="create-outline" size={24} color="black" />
                )
             }}/>
            <Tab.Screen name="Insights" component={Insights} options={{
                tabBarIcon:({color,size,focused})=>(
                       <MaterialIcons name="insert-chart" size={24} color={"black"} />
                )
             }} />
           
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <Stack.Navigator  screenOptions={{ headerShown:false}}>
            <Stack.Screen name="BottomTabs" component={MyTabs} />
            <Stack.Screen name="Category" component={Category}  options={{presentation:"modal"}}/>
        </Stack.Navigator>
    );
}
