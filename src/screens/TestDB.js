import React, { useState } from 'react';
import { View, Text, Button } from 'react-native'
import { db } from '../../Data/FireBase'
import { collection, addDoc } from '@firebase/firestore'

export default function TestDb(){
  const [status, setStatus] = useState("Belum dites")

  const testConnection = async () => {
    try {
      await addDoc(collection(db, "test"), {
        message: "Koneksi berhasil",
        time: new Date(),
      });
      setStatus("Koneksi ke Firebasee berhasil")
    } catch (error) {
      setStatus("Gagal koneksi: " + error.message)
    }
  }

  return(
    <View>
      <Text>Test Koneksi Firestore</Text>
      <Button title="Test Koneksi Firebase" onPress={testConnection} />
      <Text>{status}</Text>
    </View>
  )
}