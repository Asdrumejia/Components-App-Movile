import ThemeCard from "@/presentation/shared/ThemedCard";
import ThemedText from "@/presentation/shared/ThemedText";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemeTextInput from "@/presentation/shared/ThemeTextInput";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

const TextInputsScreen = () => {

  const isIOS = Platform.OS === 'ios';


  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  return (
    <KeyboardAvoidingView
    behavior={isIOS ? 'height' : undefined}
    // behavior={isIOS ? 'padding' : undefined}
    >
    <ScrollView>
    <ThemedView margin>
      <ThemeCard className="mb-4">
        <ThemeTextInput
          className="mb-3"
          placeholder="Nombre completo"
          autoCapitalize={"words"}
          autoCorrect={false}
          onChangeText={(text) => setForm({ ...form, name: text })}
        />

        <ThemeTextInput
          className="mb-3"
          placeholder="Correo electrrónico"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={(text) => setForm({ ...form, email: text })}
        />

        <ThemeTextInput
          placeholder="Teléfono"
          autoCorrect={false}
          keyboardType="phone-pad"
          onChangeText={(text) => setForm({ ...form, name: text })}
        />
      </ThemeCard>


      <ThemeCard>
        <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
      </ThemeCard>
      <ThemeCard>
        <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
      </ThemeCard>{" "}
      <ThemeCard>
        <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
      </ThemeCard>{" "}
      <ThemeCard>
        <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
      </ThemeCard>{" "}
      <ThemeCard>
        <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
      </ThemeCard>
    </ThemedView>

    <ThemeCard
    // style={{marginBottom : isIOS ? 100 : 10}}
    >
      <ThemeTextInput
      placeholder="Teléfono"
      autoCorrect={false}
      keyboardType="phone-pad"
      onChangeText={(text) => setForm({ ...form, name: text })}
      />
    </ThemeCard>

     {isIOS && <View style={{marginBottom: 100}}/>}
    </ScrollView>
    </KeyboardAvoidingView>
  );
};


export default TextInputsScreen;
