import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 37.78825, // Ubicacion variable (ver API)
          longitude: -122.4324, // Ubicacion variable (ver API)
          latitudeDelta: 0.0922, // Ubicacion variable (ver API)
          longitudeDelta: 0.0421, // Ubicacion variable (ver API)
        }}
      >
        <Marker
          coordinate={{ latitude: 37.78825, longitude: -122.4324 }}
          title="Marker"
          description="This is a test marker"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // el gogo es churri, el lucas es un crack
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
