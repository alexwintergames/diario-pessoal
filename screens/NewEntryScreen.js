import React, {useState} from 'react';
import {View, TextInput, Button, Text, Alert} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../supabase';


export default function NewEntryScreen({ onDone, onCancel, user }){
const [title,setTitle]=useState('');
const [content,setContent]=useState('');
const [media,setMedia]=useState(null);
const [loading,setLoading]=useState(false);


async function pickMedia(){
const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.All, quality: 0.7 });
if (!res.cancelled) {
setMedia(res);
}
}


async function uploadFile(uri, fileName) {
// fetch blob
const response = await fetch(uri);
const blob = await response.blob();
const path = `${user.id}/${Date.now()}_${fileName}`;
const { data, error } = await supabase.storage.from('entries').upload(path, blob, { contentType: blob.type });
if (error) throw error;
return path;
}


async function save(){
setLoading(true);
try{
let media_path = null;
let media_type = null;
if (media){
const filename = media.uri.split('/').pop();
const path = await uploadFile(media.uri, filename);
media_path = path;
media_type = media.type || 'image';
}


const { data, error } = await supabase.from('entries').insert([{ title, content, media_path, media_type, user_id: user.id }]);
if (error) throw error;
setLoading(false);
onDone && onDone();
}catch(err){
setLoading(false);
Alert.alert('Erro', err.message || 'Falha ao salvar');
}
}


return (
<View style={{flex:1,padding:12}}>
<TextInput placeholder="Título" value={title} onChangeText={setTitle} style={{borderWidth:1,padding:8,marginBottom:8}} />
<TextInput placeholder="Conteúdo" value={content} onChangeText={setContent} multiline style={{borderWidth:1,padding:8,marginBottom:8,height:120}} />
<Button title={media ? 'Mídia selecionada' : 'Selecionar mídia'} onPress={pickMedia} />
<View style={{height:8}} />
<Button title={loading ? 'Salva