import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View, StatusBar } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);
  const MAX = 20;

  function addperson() {
    if (count < MAX) {
      setCount(count + 1);
    }
  }

  function removeperson() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  const isFull = count >= MAX;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ระบบนับคน</Text>

      <View style={[styles.box, isFull && styles.boxFull]}>
        <Text style={styles.countText}>{count}</Text>
        <Text style={styles.status}>
          {isFull ? 'เต็มแล้ว' : `เหลืออีก ${MAX - count} ที่`}
        </Text>
      </View> 
      <View style={styles.row}>
        <Pressable style={[styles.btn, styles.btnOut]} onPress={removeperson}>
          <Text style={styles.btnText}>- ออก</Text>
        </Pressable>

        <Pressable style={[styles.btn, styles.btnIn]} onPress={addperson}>
          <Text style={styles.btnText}>+ เข้า</Text>
        </Pressable>
      </View>

      <Pressable onPress={reset} style={{ marginTop: 16 }}>
        <Text style={styles.reset}>รีเซ็ต</Text>
      </Pressable>

      <StatusBar style="auto" />
    </View> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  box: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  boxFull: {
    backgroundColor: '#DC2626'
  },
  countText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  status: {
    fontSize: 16,
    color: '#E2E8F0',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  btn: {
    width: 120,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnIn: {
    backgroundColor: '#16A34A',
  },
  btnOut: {
    backgroundColor: '#CA8A04',
  },
  btnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  reset: {
    fontSize: 16,
    color: '#94A3B8',
    textDecorationLine: 'underline',
  },
});