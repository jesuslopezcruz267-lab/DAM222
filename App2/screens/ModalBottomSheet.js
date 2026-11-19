import React, { useState, useRef } from 'react';
import { View, Text, Button, Modal, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function ModalBottomSheet() {
    const [visible, setVisible] = useState(false);
    const bottomSheetRef = useRef(null);

    const snapPoints = ['40%', '65%'];

    return (
        <GestureHandlerRootView style={styles.container}>
            <View style={styles.contenedor}>
                <Text style={styles.titulo}>Modal y Bottom Sheet</Text>
                <Text style={styles.descripcion}>Practica de modal</Text>

                <View style={styles.boton}>
                    <Button
                        title="Abrir Modal"
                        color="#1E90FF"
                        onPress={() => setVisible(true)}
                    />
                </View>

                <View style={styles.boton}>
                    <Button
                        title="Abrir Bottom Sheet"
                        color="#1E90FF"
                        onPress={() => bottomSheetRef.current?.expand()}
                    />
                </View>
            </View>

            <Modal
                visible={visible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.modalFondo}>
                    <View style={styles.modalContenido}>
                        <Text style={styles.modalTitulo}>Hola!</Text>
                        <Text style={styles.texto}>
                            Este mensaje esta dentro de un modal
                        </Text>
                        <Button
                            title="Cerrar"
                            color="#1E90FF"
                            onPress={() => setVisible(false)}
                        />
                    </View>
                </View>
            </Modal>

            {/* Bottom Sheet que se cierra deslizando */}
            <BottomSheet
                ref={bottomSheetRef}
                index={-1}
                snapPoints={snapPoints}
                enablePanDownToClose={true}
            >
                <BottomSheetView style={styles.contenido}>
                    <Text style={styles.titulo}>Bottom Sheet Modal</Text>
                    <Text style={styles.texto}>
                        Cubre parte de la pantalla y se cierra deslizando
                    </Text>
                </BottomSheetView>
            </BottomSheet>

            {/* Bottom Sheet fijo */}
            <BottomSheet
                index={0}
                snapPoints={['15%', '40%']}
                enablePanDownToClose={false}
                backgroundStyle={{ backgroundColor: '#fff' }}
                handleIndicatorStyle={{ backgroundColor: '#aaa' }}
            >
                <BottomSheetView style={styles.contenido}>
                    <Text style={styles.titulo}>Bottom Sheet fijo</Text>
                    <Text style={styles.texto}>
                        Este no se cierra al deslizar hacia abajo
                    </Text>
                </BottomSheetView>
            </BottomSheet>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EAF2F8',
    },
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    contenido: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 15,
        textAlign: 'center',
    },
    descripcion: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        marginBottom: 25,
    },
    boton: {
        width: '80%',
        marginVertical: 10,
    },
    modalFondo: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContenido: {
        width: '85%',
        backgroundColor: 'white',
        padding: 25,
        borderRadius: 15,
        alignItems: 'center',
        gap: 15,
    },
    modalTitulo: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#2C3E50',
    },
    texto: {
        fontSize: 16,
        textAlign: 'center',
        color: '#333',
        marginBottom: 10,
    },
});