import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { supabase } from '../supabase';


export default function RegisterScreen({ onBack }){
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
const [loading,setLoading]=useState(false);
const [msg,setMsg]=useState(null);


async function register(){
setLoading(true);
const { data, error } = await supabase.auth.signUp({ email, password });
setLoading(false);
if (error) setMsg(error.message);
else setMsg('Verifique seu e-mail para confirmar (se aplicável).');
}


return (
<View style={{padding:16,flex:1,justifyContent:'center'}}>
<TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address' style={{borderWidth:1,marginBottom:8,padding:8}}/>
<TextInput placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry style={{borderWidth:1,marginBottom:8,padding:8}}/>
{msg ? <Text>{msg}</Text> : null}
<Button title={loading? 'Cadastrando...' : 'Criar conta'} onPress={register} />
<View style={{height:8}} />
<Button title="Voltar" onPress={onBack} />
</View>
);
}