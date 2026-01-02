import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

function Calculator() {
  const insets = useSafeAreaInsets();
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [remainder, setRemainder] = useState("");

  const onPress = (val) => {
    setExpression(expression + val);
    setRemainder("");
  };

  const calculate = () => {
    try {
      if (expression.includes("/")) {
        const [a, b] = expression.split("/").map(Number);

        if (b === 0) {
          setResult("Error");
          setRemainder("");
          return;
        }

        const quotient = (a / b).toFixed(2);
        const rem = a % b;

        setResult(quotient.toString());
        setRemainder(rem !== 0 ? `Remainder: ${rem}` : "");
      } else {
        // Normal calculation for + - *
        const res = eval(expression);
        setResult(res.toString());
        setRemainder("");
      }
    } catch {
      setResult("Error");
      setRemainder("");
    }
  };

  const clearAll = () => {
    setExpression("");
    setResult("");
    setRemainder("");
  };

  const backspace = () => {
    setExpression(expression.slice(0, -1));
  };

  const Button = ({ label, onPress, style, textStyle }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.buttonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.expression}>{expression || "0"}</Text>

        {!!result && <Text style={styles.result}>{result}</Text>}

        {!!remainder && <Text style={styles.remainder}>{remainder}</Text>}
      </View>

      {/* Buttons */}
      <View style={styles.buttons}>
        <View style={styles.row}>
          <Button
            label="AC"
            onPress={clearAll}
            textStyle={styles.operatorText}
          />
          <Button
            label="⌫"
            onPress={backspace}
            textStyle={styles.operatorText}
          />
          <Button
            label="+/-"
            onPress={() => {}}
            textStyle={styles.operatorText}
          />
          <Button
            label="÷"
            onPress={() => onPress("/")}
            style={styles.divideBtn}
            textStyle={styles.divideText}
          />
        </View>

        <View style={styles.row}>
          <Button label="7" onPress={() => onPress("7")} />
          <Button label="8" onPress={() => onPress("8")} />
          <Button label="9" onPress={() => onPress("9")} />
          <Button
            label="×"
            onPress={() => onPress("*")}
            style={styles.operatorBtn}
          />
        </View>

        <View style={styles.row}>
          <Button label="4" onPress={() => onPress("4")} />
          <Button label="5" onPress={() => onPress("5")} />
          <Button label="6" onPress={() => onPress("6")} />
          <Button
            label="−"
            onPress={() => onPress("-")}
            style={styles.operatorBtn}
          />
        </View>

        <View style={styles.row}>
          <Button label="1" onPress={() => onPress("1")} />
          <Button label="2" onPress={() => onPress("2")} />
          <Button label="3" onPress={() => onPress("3")} />
          <Button
            label="+"
            onPress={() => onPress("+")}
            style={styles.operatorBtn}
          />
        </View>

        <View style={styles.row}>
          <Button label="%" onPress={() => onPress("%")} />
          <Button label="0" onPress={() => onPress("0")} />
          <Button label="." onPress={() => onPress(".")} />
          <Button
            label="="
            onPress={calculate}
            style={styles.equalsBtn}
            textStyle={styles.equalsText}
          />
        </View>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Calculator />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  display: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 20,
  },
  remainder: {
    color: "#4da6ff",
    fontSize: 22,
    textAlign: "right",
    marginTop: 4,
  },

  expression: {
    color: "#fff",
    fontSize: 68,
    textAlign: "right",
  },
  result: {
    color: "#888",
    fontSize: 38,
    textAlign: "right",
    marginTop: 8,
  },
  buttons: {
    paddingBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 8,
  },
  button: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: "#1c1c1c",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 24,
  },
  operatorBtn: {
    backgroundColor: "#10243e",
  },
  operatorText: {
    color: "#4da6ff",
  },
  equalsBtn: {
    backgroundColor: "#4da6ff",
  },
  equalsText: {
    color: "#000",
    fontSize: 28,
  },
  divideBtn: {
    width: 80,
    height: 80,
    borderRadius: 45,
    backgroundColor: "#10243e",
  },

  divideText: {
    fontSize: 42,
    color: "#4da6ff",
  },
});
