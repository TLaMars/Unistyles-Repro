import Body from "@/components/Body/Body";
import { View } from "react-native";
import { ScopedTheme, UnistylesRuntime } from "react-native-unistyles";

const ScopedBody = () => {
  return (
    <Body size="lg" color="secondary" bold={false}>
      Scoped Body {UnistylesRuntime.themeName} should be #aa12ff
    </Body>
  );
};

const Index = () => {
  return (
    <View
      style={{
        padding: 32,
        backgroundColor: "black",
      }}
    >
      <Body size="md" color="secondary" bold={false}>
        Test Text {UnistylesRuntime.themeName} should be #1ff4ff
      </Body>
      <ScopedTheme name="other">
        <ScopedBody />
      </ScopedTheme>
    </View>
  );
};

export default Index;
