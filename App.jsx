
import Home from './src/screens/Home'
import Profile from './src/screens/Profile'
import Search from './src/screens/Search'
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Icon from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather'

const Tab = createBottomTabNavigator

function TabNavigator(){
  return(
    <Tab.Naviagator initialRouteName='Home' 
    screenOptions={{
      tabBarActiveTintColor: "red",
      tabBarLabelStyle:{
        fontSize: 12
      }         
    }} 
    
    >
      <Tab.Screen name="Home"
       component={Home}
       options={{
        tabBarIcon: () => {
          <Icon name="home" size={30} color="#900" />
        }
       }}
      />
      <Tab.Screen 
      name="Profile" 
      component={Profile}
      options={{
        tabBarIcon: ({color}) => {
          <Feather name="user" size={30} color={color} />
        }
       }}
      />
      <Tab.Screen name="Search" component={Search}/>
    </Tab.Naviagator>
  )
}

const App = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})












/// STACK NAVIGATOR


// import { StyleSheet, Text, View } from'react-native'
// import React from 'react'
// import Home from './src/screens/Home'
// import Profile from './src/screens/Profile'
// import Search from './src/screens/Search'

// import { createNativeStackNavigator,NavigationContainer } from '@react-navigation/native-stack'

// const Stack = createNativeStackNavigator();

// const StackNavigator = () => {
//   return(
//     <StackNavigator initialRouteName='Home' screenOptions={{
//       headerStyle:{
//         backgroundColor:"yellow"
//       }
//     }}>

//       <Stack.Screen name="Search" component={Search} options={{headerShown:false}}/>
//       <Stack.Screen name="Home" component={Home} options={{title: "Home Screen", headerStyle: {backgroundColor:"red"}}}/>
//       <Stack.Screen name="Profile" component={Profile}/>
      
//     </StackNavigator>
//   )
// }
// const App = () => {
//   return (
//     <NavigationContainer>
//       <StackNavigator />
//     </NavigationContainer>
//   )
// }

// export default App

// const styles = StyleSheet.create({})










//  To take input from user in react-native

// import { StyleSheet, Text, View } from 'react-native'
// import React, { useActionState, useState } from 'react'
// import { container } from 'googleapis/build/src/apis/container'

// const App = () => {
//   const[text, setText] = useState('')
//   const[submitedText, setSubmitedText] = useState('')
//   const handleSubmit = () => {
//     setSubmitedText(text);
//     setText('')
//   }
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Aur bhai, Swagat hain apka</Text>

//       <TextInput
//        placeholder="Enter a text here..."
//        style={styles.input}
//        value={text}
//        onChangeText= {setText}
//        multiline
//        numberOfLines={1}
//       ></TextInput>

//       <Button title='Submit'
//        onPress={handleSubmit}
//       ></Button>

//       {submitedText ? <Text>Result: {text}</Text> : null}
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container:{
//     flex:1,
//     textAlign:"center",
//     justifyContent: "center",
//     gap: 10
//   },
//   title:{
//     fontWeight:600
//   },
//   input:{
//     widht: '100%',
//     padding: 10,
//     borderWidth: 1,
//     borderRadius:5
//   }
// })










// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Image } from 'react-native/types_generated/index'
// import { FlatList } from 'react-native/types_generated/index';

// const dummy = [
//   {
//     id: 1,
//     name: "Aarav Mehta",
//     email: "aarav.mehta@example.com",
//     image: "https://source.unsplash.com/random/200x200/?face,man",
//   },
//   {
//     id: 2,
//     name: "Diya Sharma",
//     email: "diya.sharma@example.com",
//     image: "https://source.unsplash.com/random/200x200/?face,woman",
//   },
//   {
//     id: 3,
//     name: "Rohan Patel",
//     email: "rohan.patel@example.com",
//     image: "https://source.unsplash.com/random/200x200/?portrait,man",
//   },
//   {
//     id: 4,
//     name: "Kriti Nair",
//     email: "kriti.nair@example.com",
//     image: "https://source.unsplash.com/random/200x200/?portrait,woman",
//   },
//   {
//     id: 5,
//     name: "Yuvraj Singh",
//     email: "yuvraj.singh@example.com",
//     image: "https://source.unsplash.com/random/200x200/?person,man",
//   },
// ];


// const App = () => {
//   return (

//     <View style={styles.container}>
//     <FlatList 
//      data = {dummy}
//      renderItem={({ item }) => (
             
//       <View style={styles.card}>
//          <Image 
//          style={{width:40, height: 40, borderRadius:50}}
//          source={{uri:item.image}}/>
//          <Text>{item.name}</Text>
//          <Text>{item.email}</Text>
//       </View>
//      )}
//      keyExtractor={item=> item.id}
//      ItemSeperatorComponent={<View style={{ height:10 }}/>}
//      numColumns={2}
//      columnWrapperStyle={{gap:10}}
    
//     />

//    </View>


//   // ScrollView sara data ek sath render kr deta hai,for eg 22000 data ek sth memory m load ho jata hai toh iske effect padta hai apki efficiency, performance or memory.. while FlastList apka jitna visible hai utna hi item render hoga 22000 ek sth ni hoga performance achi , memory efficient
 
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container:{
//     width: "100%",
//     height: "100%",
//     backgroundColor: "#dadada",
//     paddingVertical: 10,
//     paddingHorizontal: 5
//   },
//   card:{
//     width:100,
//     height:100,
//     backgroundColor:"white",
//     borderRadius:10,
//     padding:5,
//     alignItems: "center",
//     justifyContent:"center"
//   }
// })











// flex - 1 + 2 + 1 = 4 means 1/4, 2/4, 1/4 part m devide hoga on screen

// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { ScrollView } from 'react-native/types_generated/index'

// const App = () => {
//   return (
//     <ScrollView
//     contentContainerStyle:{{gap:10}}
//     horizontal
//     style={styles.container}>
//       <View style={styles.box1}/>
//       <View style={styles.box2}/>
//       <View style={styles.box3}/>
//     </ScrollView>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container:{
//     flex:1,
//     backgroundColor:"black",
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     flexWrap: "wrap" // on wrap use alignContent to center
//   },
//   box1:{
//     flex:2,
//     backgroundColor: "red" // align-self override, alignItem of parent
//   },
//   box2:{
//     flex:1,
//     backgroundColor: "green"
//   },
//   box3:{
//     flex:1,
//     backgroundColor:"yellow"
//   },
// })



// Theme Based Developemnt


// import { StyleSheet, Text, useColorScheme, View } from 'react-native'
// import React from 'react'

// const App = () => {
//   const theme = useColorScheme();
//   const isDarkMode = theme === 'dark';

//   const backgroundColor= isDarkMode ? 'black' : 'white'
//   const textColor= isDarkMode ? 'white' : 'black'

//   return (
//     <View style={[styles.container, {backgroundColor:backgroundColor}]}>
//       <Text style={[styles.text, {color: textColor}]}>App</Text>
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container:{
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   text:{
//     fontSize:20,
//     fontWeight:"bold"
//   }
// })








// import { StyleSheet, Text, View, Image, TouchableOpacity, Alert, Pressable } from 'react-native';
// import React from 'react';
// import { Button } from 'react-native/types_generated/index';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const App = () => {

//   // const style = {
//   //   container:{
//   //     width:"100%",
//   //     height:"100%", 
//   //     backgroundColor:"black"
//   //   }
//   // }
//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.text}>Hello Bhiyon!!</Text>
//       <Image
//         style={{ width: 200, height: 300 }}
//         source={{
//           uri: 'https://plus.unsplash.com/premium_photo-1731167468076-7e4cdb16941d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=388',
//         }}
//       />


//       <Pressable style={styles.button}>
//         <Text style={styles.btnText}>Press Me</Text>
//       </Pressable>
//       {/* <Button title="Press Me"></Button>
//       <TouchableOpacity style={{padding:10, backgroundColor:"green"}} onPress={() => Alert.alert("Pressed!!")}>
//         <Text>Button</Text>
//       </TouchableOpacity> */}
//     </SafeAreaView>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//    container:{
//     width: "100%",
//     height:"100%",
//     backgroundColor:"#ffff",
//     padding:20,
//     gap:10
//    },
//    text:{
//     color:"white",
//     fontSize: 30,
//     fontWeight: "bold"
//    },
//    button:{
//     padding:10,
//     backgroundColor:'#666',
//     justifyContent: "center",
//     alignItems: "center",
//     marginTop:10,
//     borderRadius:50
//    },
//    btnText:{
//     color:"white",
//     fontWeight:"bold"
//    }
// });


// // basically js ka object use nahi karna hai for styling bcuz hr bar load hota hai jab page khulta hai while stylesheet only load once when the app is start, the combination is better bcuz whenever we need the changes we can make it by inline