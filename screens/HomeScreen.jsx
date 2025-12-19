import React, { useState } from 'react'
import { Pressable, StyleSheet,View ,Text, FlatList } from 'react-native'

const HomeScreen = ({ navigation }) => {

    const [tasks, setTasks] = useState([
        {id:1, title:'Buy Milk', completed:false},
        {id:2, title:'Finish Homework', completed:false},
        {id:3, title:'Workout 20 min', completed:true}
    ]);

    return (
        <View style={styles.container}>
            <Pressable onPress={() =>
            // When the Text is pressed open AddTask
                navigation.navigate('AddTask', {
                    // Callback Function , 
                    // onAddTask that will receive newTask from the Sender
                    onAddTask : (newTask) => {
                        const item = {
                            id: tasks[tasks.length-1].id+1,
                            title:newTask,
                            completed:false
                        };
                        setTasks([...tasks, item])

                    }
                })}>
                <Text>Add Task</Text>
            </Pressable>
            <Pressable onPress={()=>navigation.navigate('AddTaskFormik')}>
                <View>
                    <Text>Add Task (Formik)</Text>
                    </View>
            </Pressable>
            <FlatList
            data={tasks}
            keyExtractor={(item)=> String(item.id)}
            renderItem={({item})=>(
                // Pass data as the second argument of navigate
                // pass item to second page
                <Pressable onPress={()=>navigation.navigate('TaskDetails', {
                    item:item,
                    onDeleteTask:(id) => {
                        const newTasks = tasks.filter(val => val.id !== id)
                        setTasks(newTasks);
                    },
                    onMarkedTask:(id) => {
                        const newTasks = tasks.map(val => val.id === id ? {...val,completed:true}: val)
                        setTasks(newTasks)

                    }
                })}>
                <Text>
                    {item.title} 
                </Text>
                 <Text>{ item.completed === true ? 'Done' : 'Not Done' }</Text>
                </Pressable>
            )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, gap: 12 }
})
export default HomeScreen

