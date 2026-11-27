import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
    return (
        <Tabs>

            {/* PESTAÑA INICIO */}
            <Tabs.Screen
                name="index"
                options={{
                    title: "Inicio",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            size={size}
                            color={color}
                        />
                    )
                }}
            />

            {/* PESTAÑA FORMULARIO */}
            <Tabs.Screen
                name="alta"
                options={{
                    title: "Formulario",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-add-outline"
                            size={15}
                            color={"red"}
                        />
                    )
                }}
            />

            {/* PESTAÑA LISTADO */}
            <Tabs.Screen
                name="consulta"
                options={{
                    title: "Listado",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="list-outline"
                            size={15}
                            color={"pink"}
                        />
                    )
                }}
            />

        </Tabs>
    );
}