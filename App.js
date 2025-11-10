import React, { useState } from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, Image, ToastAndroid, StyleSheet, ImageBackground
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

// Custom component for each question
const QuestionBlock = ({ questionIndex, imageUri, options, selectedValue, onValueChange }) => (
    <View style={styles.questionContainer}>
        <Image source={{ uri: imageUri }} style={styles.questionImage} />
        <Text style={styles.questionText}>What type of Skin is this?</Text>
        <Picker
            selectedValue={selectedValue}
            onValueChange={(value) => onValueChange(questionIndex, value)}
            style={styles.picker}
        >
            <Picker.Item label="-- Select an answer --" value="" />
            {options.map((opt) => (
                <Picker.Item key={opt} label={opt} value={opt} />
            ))}
        </Picker>
    </View>
);
//Hello

const MyApp = () => {
    const [answers, setAnswers] = useState(['', '', '']);
    const correctAnswers = ['Araxys', 'Glitchpop', 'ChronoVoid'];

    const handleAnswerChange = (index, value) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
    };

    const checkAnswers = () => {
        let score = 0;
        let unanswered = 0;

        for (let i = 0; i < correctAnswers.length; i++) {
            if (answers[i] === '') {
                unanswered++;
            } else if (answers[i] === correctAnswers[i]) {
                score++;
            }
        }

        if (unanswered > 0) {
            ToastAndroid.show(`Please answer all questions! (${unanswered} left)`, ToastAndroid.SHORT);
            return;
        }

        ToastAndroid.show(`You got ${score} / ${correctAnswers.length} correct!`, ToastAndroid.SHORT);
    };

    return (
        <ImageBackground
            source={{ uri: 'https://gifdb.com/images/high/neon-techno-background-07w3jgqrk7galdgr.gif' }}
            style={styles.background}
        >
            <ScrollView contentContainerStyle={styles.container}>
                <QuestionBlock
                    questionIndex={0}
                    imageUri="https://cdn.oneesports.gg/cdn-data/2023/01/Valorant_Araxys_Vandal-1024x576.webp"
                    options={['Araxys', 'EX.O', 'Onni']}
                    selectedValue={answers[0]}
                    onValueChange={handleAnswerChange}
                />
                <QuestionBlock
                    questionIndex={1}
                    imageUri="https://valorantstrike.com/wp-content/uploads/2021/02/Valorant-Glitchpop-Collection-Vandal-HD.jpg"
                    options={['Prime', 'Neptune', 'Glitchpop']}
                    selectedValue={answers[1]}
                    onValueChange={handleAnswerChange}
                />
                <QuestionBlock
                    questionIndex={2}
                    imageUri="https://valorantstrike.com/wp-content/uploads/Valorant-Chronovoid-Collection-Vandal-HD.jpg"
                    options={['ElderFlame', 'ChronoVoid', 'Sakura']}
                    selectedValue={answers[2]}
                    onValueChange={handleAnswerChange}
                />
                <TouchableOpacity style={styles.submitButton} onPress={checkAnswers}>
                    <Text style={styles.submitText}>Submit Answers</Text>
                </TouchableOpacity>
            </ScrollView>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: { flex: 1 },
    container: { padding: 10, paddingBottom: 30, alignItems: 'center' },
    questionContainer: {
        marginBottom: 30,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 15,
        padding: 10,
        width: '95%',
    },
    questionImage: { width: '100%', height: 250, borderRadius: 10 },
    questionText: { color: '#fff', fontSize: 18, marginVertical: 10, textAlign: 'center' },
    picker: { backgroundColor: '#fff', borderRadius: 10 },
    submitButton: { backgroundColor: '#1E90FF', padding: 15, borderRadius: 15, width: '95%', marginBottom: 20 },
    submitText: { color: '#fff', fontSize: 18, textAlign: 'center' },
});

export default MyApp;
