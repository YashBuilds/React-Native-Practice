import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Profile = ({navigation, route}) => {
    const {id, name} = route.params
  return (
    <View>
      <Text>Profile</Text>
      
      <Text style={styles.text}>id: {id}, Name: {name}</Text>
      <Button title="Search" onPress={()=> navigation.navigate("Search")}></Button>
      
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({})