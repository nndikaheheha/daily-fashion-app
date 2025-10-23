import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { categoryList,imageSlider } from '../../Data/Data';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  return (
    <View style={styles.mainContainer}>
      {/* Image Slider */}
      <View style={styles.swiperContainer}>
         <Swiper
          style={{ height: 240 }}
          showsPagination={false}
          paginationStyle={{ bottom: 10 }}
          autoplay={true} // Enable auto-slide
          loop={true}     // Enable loop
        >
          {imageSlider.map((image, index) => (
            <View key={index}>
              <Image source={{ uri: image }} style={{ width, height: 240 }} />
            </View>
          ))}
        </Swiper>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.text}>Categories</Text>
      </View>

      {/* Category List */}
      <FlatList
        data={categoryList}
        key={3}
        numColumns={3}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity style={styles.button}>
              <Image source={{ uri: item.icon }} style={styles.icon} />
              <Text style={styles.itemName}>{item.name}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'white',
    flex: 1,
  },
  swiperContainer: {
    //flex: 3,
  },
  titleContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  flatListContainer: {
    padding: 8,
  },
  button: {
    flex: 1,
    margin: 8,
    borderWidth: 1,
    borderColor: '#7CAF58',
    borderRadius: 10,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  itemName: {
    color: 'black',
    textAlign :'center'
  },
});

export default HomeScreen;