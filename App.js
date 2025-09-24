import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import { supabase } from './supabase';


export default function App() {
const [session, setSession] = useState(null);
const [initializing, setInitializing] = useState(true);


useEffect(() => {
const s = supabase.auth.getSession().then(({ data }) => {
setSession(data?.session ?? null);
setInitializing(false);
});


const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
setSession(session);
});


return () => listener?.subscription?.unsubscribe();
}, []);


if (initializing) return (<View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator/></View>);


if (!session) return <LoginScreen />;


return <HomeScreen session={session} />;
}