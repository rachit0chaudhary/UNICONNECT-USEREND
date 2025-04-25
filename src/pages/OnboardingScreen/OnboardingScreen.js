import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import styles from './OnboardingStyles';

const {width, height} = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Educate. Empower. Excel',
    description:
      'Empowering the leaders of tomorrow through innovation, excellence, and transformative education.',
    image: require('../../assets/images/graduation_illustration.png'),
  },
  {
    id: 2,
    title: 'Learn with Experts',
    description:
      'Gain knowledge from top educators and industry experts to stay ahead in your career.',
    image: require('../../assets/images/learning_illustration.png'),
  },
  {
    id: 3,
    title: 'Your Success Journey',
    description:
      'Take the next step in your education and career with our personalized learning paths.',
    image: require('../../assets/images/success_illustration.png'),
  },
];

const Dot = React.memo(({isActive}) => (
  <View style={[styles.dot, isActive && styles.activeDot]} />
));

const Button = ({text, onPress, style}) => (
  <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
    <Text style={styles.buttonText}>{text}</Text>
  </TouchableOpacity>
);

const OnboardingScreen = ({navigation}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;
  const intervalRef = useRef(null);

  // Auto-slide functionality
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % slides.length);
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, []);

  const handleNext = useCallback(() => {
    clearInterval(intervalRef.current);
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(prevIndex => prevIndex + 1);
    } else {
      navigation.navigate('Login');
    }
  }, [currentIndex, navigation]);

  const handlePrev = useCallback(() => {
    clearInterval(intervalRef.current);
    if (currentIndex > 0) {
      setCurrentIndex(prevIndex => prevIndex - 1);
    }
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
      {/* Status Bar for changing top bar color */}
      <StatusBar backgroundColor="#074872" barStyle="light-content" />
      <Animated.View style={[styles.slideContainer, {opacity}]}>
        <Image
          source={slides[currentIndex].image}
          style={styles.illustration}
        />
        <Text style={styles.title}>{slides[currentIndex].title}</Text>
        <Text style={styles.description}>
          {slides[currentIndex].description}
        </Text>
      </Animated.View>

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <Dot key={index} isActive={currentIndex === index} />
        ))}
      </View>

      <View style={styles.buttonContainer}>
        {currentIndex > 0 && (
          <Button
            text="← Prev"
            onPress={handlePrev}
            style={styles.prevButton}
          />
        )}
        <Button
          text={currentIndex < slides.length - 1 ? 'Next →' : 'Finish'}
          onPress={handleNext}
          style={styles.nextButton}
        />
      </View>
    </View>
  );
};

export default OnboardingScreen;
