import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { supabase } from '../supabase';
import RegisterScreen from './RegisterScreen';


export default function LoginScreen(){
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
const [showRegister,setShowRegister]=useState(false);
const [loading,setLoading]=useState(false);
const [error,setError]=useState(null);


async function signIn(){
setLoading(true); setError(null);
const { error } = await supabase.auth.signInWithPassword({ email, password });
setLoading(false);
if (error) setError(error.message);
}


if (showRegister) return <RegisterScreen onBack={()=>setShowRegister(false)}/>;


return (
<View style={{padding:16,flex:1,justifyContent:'center'}}>
<TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address' style={{borderWidth:1,marginBottom:8,padding:8}}/>
<TextInput placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry style={{borderWidth:1,marginBottom:8,padding:8}}/>
{error ? <Text style={{color:'red'}}>{error}</Text> : null}
<Button title={loading? 'Entrando...' : 'Entrar'} onPress={signIn} />
<View style={{height:8}} />
<Button title="Criar conta" onPress={()=>setShowRegister(true)} />
</View>
);
}