import React,{useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import Swiper from 'react-native-swiper';
import { categoryList,imageSlider } from '../../Data/Data';
import * as ImagePicker from 'expo-image-picker';
import { InputComponent } from '../components/inputComponent';
import DropDownPicker from 'react-native-dropdown-picker';

//import { db } from '../../config';
import { db} from '../../Data/FireBase'
import {
  addDoc,
  collection,
  //getDocs,
  //query,
  //orderBy,
  //limit,
} from '@firebase/firestore';


const AddProductScreen = () => {
  const [productData, setProductData] = useState({
  productName: '',
  imagePath: '',
  category: null,
  description: '',
  price: null,
  instagram: '',
  facebook: '',
  phoneNumber: '',
});
const [open, setOpen] = useState(false);
const [value, setValue] = useState(null);

const getLastId = async () => {
  try {
    const productsRef = collection(db, 'daily-fashion');
    const q = query(productsRef, orderBy('id', 'desc'), limit(1));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const lastProduct = querySnapshot.docs[0].data();
      return lastProduct.id;
    } else {
      return 0; // Jika tidak ada catatan, mulai dari ID 0
    }
  } catch (error) {
    console.error('Error getting last note ID:', error);
    return 0;
  }
};

const saveProduct = async () => {
  if (
    productData.productName === '' ||
    productData.imagePath === '' ||
    productData.description === '' ||
    productData.price === '' ||
    productData.category === null
  ) {
    alert('Please fill all your product informations!');
  } else if (
    productData.phoneNumber === '' &&
    productData.instagram === '' &&
    productData.facebook === ''
  ) {
    alert('Please add at least one contact!');
  } else {
    const lastId = await getLastId();
    const newId = lastId + 1;

    try {
      console.log(productData.category)
      await addDoc(collection(db, 'daily-fashion'), {
        id: newId,
        productName: productData.productName,
        imagePath: productData.imagePath,
        category: productData.category,
        description: productData.description,
        price: parseInt(productData.price),
        instagram: productData.instagram,
        facebook: productData.facebook,
        phoneNumber: productData.phoneNumber,
      });

      // ✅ Success alert
      Alert.alert(
        'Alert',
        'Successfully save your product!',
        [
          {
            text: 'OK',
            onPress: () => console.log('OK Pressed'),
          },
        ]
      );

      setProductData({
      productName: '',
      imagePath: '',
      category: null,
      description: '',
      price: '',
      instagram: '',
      facebook: '',
      phoneNumber: '',
    });
    setValue(null)
      
    } catch (e) {
      console.error(e);
    }
  }
};

const items = categoryList.map((item) => ({
  label: item.name,
  value: item.id,
}));


const addImage = async () => {
  let result = await ImagePicker.launchImageLibraryAsync({
    allowsEditing: true,
    quality: 0.7,
  });

  if (!result.canceled) {
    const imgUri = result.assets[0].uri;
    setProductData({
      ...productData,
      imagePath: imgUri,
    });
  } else {
    console.log("You didn't select any image.");
  }
};

const onInputChange = (type, value) => {
  setProductData({
    ...productData,
    [type]: value
  });
};

// 👉 Tambahan dari instruksi PDF
useEffect(() => {
  console.log(productData);
}, [productData]);
// 👈 Akhir tambahan useEffect

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.imageContainer}>
          <TouchableOpacity style={styles.imageButton} onPress={() => addImage()}>
            <Image
  style={{
    width: productData.imagePath !== '' ? 200 : 50,
    height: productData.imagePath !== '' ? 200 : 50,
  }}
  source={{
    uri:
      productData.imagePath !== ''
        ? productData.imagePath
        : 'https://cdn-icons-png.flaticon.com/512/570/570216.png',
  }}
/>
          </TouchableOpacity>

        </View>
        <View style={styles.horizontalContainer}>
  <InputComponent
    placeholder='Product Name'
    value={productData.productName}
    onChangeText={(text) =>
      onInputChange('productName', text)}
  />

  

</View>

<DropDownPicker
  open={open}
  value={value}
  items={items}
  setOpen={setOpen}
  setValue={setValue}
  placeholder="Select category"
  style={styles.dropdown}
  containerStyle={styles.dropdownContainer}
  onSelectItem={(item) => {
    setProductData({
      ...productData,
      category: item.value,
    });
  }}
/>

<View style={styles.horizontalContainer}>
  <InputComponent
    placeholder='Description'
    value={productData.description}
    onChangeText={(text) =>
      onInputChange('description', text)}
    isDescription={true}
  />
  <InputComponent
    placeholder="Price"
    value={productData.price}
    onChangeText={(text) =>
      onInputChange('price', text)}
    isIcon={true}
    name="dollar"
    type="font-awesome"
  />
</View>

{/* 👉 Tambahan dari instruksi di PDF */}
<Text style={styles.sellerText}>Seller Contact</Text>

<InputComponent
  placeholder='Whatsapp number (ex : +4498739230)'
  value={productData.phoneNumber}
  onChangeText={(text) => onInputChange('phoneNumber', text)}
  isIcon={true}
  name="whatsapp"
  type="font-awesome"
/>

<InputComponent
  placeholder='Instagram username (ex : timedooracademy)'
  value={productData.instagram}
  onChangeText={(text) => onInputChange('instagram', text)}
  isIcon={true}
  name="instagram"
  type="font-awesome"
/>

<InputComponent
  placeholder='Facebook username (ex : timedooracademy)'
  value={productData.facebook}
  onChangeText={(text) => onInputChange('facebook', text)}
  isIcon={true}
  name="facebook-square"
  type="font-awesome"
/>

<View style={styles.buttonContainer}>
  <TouchableOpacity style={styles.saveButton} onPress={()=>saveProduct()}>
    <Text style={styles.saveText}>SAVE</Text>
  </TouchableOpacity>
</View>
{/* 👈 Akhir tambahan dari instruksi PDF */}

      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'white',
    flex: 1,
  },
  scroll: {
  margin: 8,
  paddingBottom: 8,
},
imageContainer: {
  alignItems: 'center',
  marginVertical: 8,
},
imageButton: {
  width: 200,
  height: 200,
  borderWidth: 0.5,
  justifyContent: 'center',
  alignItems: 'center',
},
horizontalContainer: {
  flexDirection: 'row',
  alignItems: 'flex-end',
},

// 👉 Tambahan style dari instruksi PDF
sellerText: {
  fontSize: 18,
  fontWeight: 'bold',
  marginTop: 16,
  marginLeft: 8,
  marginBottom: 0,
  color: 'black'
},
buttonContainer: {
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 8
},
saveButton: {
  marginTop: 16,
  borderWidth: 1,
  borderRadius: 5,
  paddingVertical: 8,
  paddingHorizontal: 16,
  backgroundColor: 'mistyrose'
},
saveText: {
  color: 'black'
},
dropdown: {
  borderColor: '#ccc',
  backgroundColor: 'skyblue',
},
dropdownContainer: {
  borderColor: '#ccc',
  maxWidth: 150,
  marginLeft: 8,
},
// 👈 Akhir tambahan style
})

export default AddProductScreen;