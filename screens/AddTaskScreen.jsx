import { useRoute } from '@react-navigation/native';
import React, { useState } from 'react'
import { Pressable, Text, View, StyleSheet, TextInput } from 'react-native'

const AddTaskScreen = ({ navigation }) => {
    const {params} = useRoute();
    const {onAddTask} = params;

    const [title, setTitle] = useState('');
    const saveTask = () => {
        
        // TODOOOO pass data backward
        if (onAddTask){
            // passback the title to HomeScreen
            onAddTask(title);
        }

        navigation.goBack()
    }

    return (
        <View style={styles.container}>
            <Text>This is Add page</Text>
            <TextInput
                placeholder='Enter task title'
                value={title}
                onChangeText={setTitle}

            />
            <Pressable onPress={saveTask}>
                <Text>Save</Text>
            </Pressable>
            <Pressable onPress={() => navigation.goBack()}>
                <Text>Cancel / Go back</Text>
            </Pressable>
        </View>
    )
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, gap: 12 }
})

export default AddTaskScreen