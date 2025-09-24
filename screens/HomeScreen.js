import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TouchableOpacity, View } from 'react-native';
import EntryCard from '../components/EntryCard';
import { supabase } from '../supabase';
import NewEntryScreen from './NewEntryScreen';
import ViewEntryScreen from './ViewEntryScreen';


export default function HomeScreen({ session }){
const user = session.user;
const [entries,setEntries]=useState([]);
const [loading,setLoading]=useState(true);
const [showNew,setShowNew]=useState(false);
const [selected,setSelected]=useState(null);


async function fetchEntries(){
setLoading(true);
const { data, error } = await supabase
.from('entries')
.select('*')
.eq('user_id', user.id)
.order('created_at', { ascending: false });
setLoading(false);
if (error) console.log(error);
else setEntries(data || []);
}


useEffect(()=>{ fetchEntries(); },[]);


async function signOut(){ await supabase.auth.signOut(); }


if (showNew) return <NewEntryScreen onDone={()=>{ setShowNew(false); fetchEntries(); }} onCancel={()=>setShowNew(false)} user={user} />;
if (selected) return <ViewEntryScreen entry={selected} onBack={() => { setSelected(null); fetchEntries(); }} />;


return (
<View style={{flex:1,padding:12}}>
<View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:8}}>
<Text>Olá — {user.email}</Text>
<Button title="Logout" onPress={signOut} />
</View>


<Button title="Nova entrada" onPress={()=>setShowNew(true)} />


{loading ? <Text>Carregando...</Text> : (
<FlatList data={entries} keyExtractor={item=>item.id} renderItem={({item})=>(
<TouchableOpacity onPress={()=>setSelected(item)}>
<EntryCard entry={item} />
</TouchableOpacity>
)} />
)}
</View>
);
}