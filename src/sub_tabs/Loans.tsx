import React, { useState, useMemo } from "react";
import { View, Text, TouchableOpacity, FlatList, TextInput, Modal, ScrollView, Image, } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "context/ThemeContext";
import rai_logo from "assets/rai_logo.png";
import { RootStackParamList } from "routes/navigation";
import { NativeStackNavigationProp } from "node_modules/@react-navigation/native-stack/lib/typescript/src/types";

type LoansNavigationProp = NativeStackNavigationProp<RootStackParamList, "Loans">;

interface Loan {
  loanType: string | null;
  loanAmount: string;
  loanTerm: string;
  monthlyIncome: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
}

type LoanStatus = "Pending" | "Approved" | "Rejected";

export default function Loans() {
  const navigation = useNavigation<LoansNavigationProp>();
  const { colors, theme } = useTheme();

  const [loans, setLoans] = useState<Loan[]>([]);
  const [showLoanModal, setShowLoanModal] = useState(false);
  const [step, setStep] = useState(1);
  const [loanType, setLoanType] = useState<string | null>(null);
  const [loanAmount, setLoanAmount] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [selectedFilter, setSelectedFilter] = useState<"All" | LoanStatus>(
    "All",
  );
  const steps = [
    { id: 1, label: "Loan Type" },
    { id: 2, label: "Loan Details" },
  ];

  const calculateMonthlyPayment = (
    amountStr: string,
    monthsStr: string,
    rate = 0.1,
  ) => {
    const principal = parseFloat(amountStr);
    const months = parseInt(monthsStr, 10);
    if (isNaN(principal) || isNaN(months) || months === 0) return "₱0.00";

    const monthlyRate = rate / 12;
    const totalPayment = principal + principal * monthlyRate * months;
    const monthlyPayment = totalPayment / months;

    return `₱${monthlyPayment.toFixed(2)}`;
  };

  const resetForm = () => {
    setStep(1);
    setLoanType(null);
    setLoanAmount("");
    setLoanTerm("");
    setMonthlyIncome("");
    setSubmitted(false);
    setModalVisible(false);
  };

  const handleConfirmSubmit = () => {
    const newLoan: Loan = {
      loanType,
      loanAmount,
      loanTerm,
      monthlyIncome,
      submittedAt: new Date().toISOString(),
      status: "pending",
    };
    setLoans((prev) => [newLoan, ...prev]);
    setSubmitted(true);
    setModalVisible(false);
  };

  const renderStatusColor = (status: LoanStatus) => {
    switch (status) {
      case "Pending":
        return colors.warning;
      case "Approved":
        return colors.success;
      case "Rejected":
        return colors.error;
      default:
        return colors.text;
    }
  };

  const filteredLoans = useMemo(() => {
    if (selectedFilter === "All") return loans;
    return loans.filter(
      (loan) =>
        loan.status.charAt(0).toUpperCase() + loan.status.slice(1) ===
        selectedFilter,
    );
  }, [loans, selectedFilter]);

  return (
    <View
      className="flex-1 p-5 pt-12"
      style={{ backgroundColor: colors.background }}
    >
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Loans</Text>
        <View className="w-[30px]" />
      </View>

      <View className="flex-row justify-around mb-4 pt-5">
        {["All", "Pending", "Approved", "Rejected"].map((status) => (
          <TouchableOpacity
            activeOpacity={1}
            key={status}
            onPress={() => setSelectedFilter(status as typeof selectedFilter)}
            className={`px-3 py-2 rounded-2xl ${
              selectedFilter === status
                ? colors.button
                : `${colors.card} ${colors.border}`
            }`}
          >
            <Text className={`text-sm ${colors.text} font-semibold`}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredLoans}
        keyExtractor={(item, index) => item.submittedAt + index}
        renderItem={({ item }) => (
          <View className={`${colors.card} p-3 mb-3 rounded-xl`}>
            <Text className={`${colors.text} font-bold`}>
              Loan Type: {item.loanType}
            </Text>
            <Text className={`${colors.text}`}>Amount: ₱{item.loanAmount}</Text>
            <Text className={`${colors.text}`}>
              Term: {item.loanTerm} months
            </Text>
            <Text className={`${colors.text}`}>
              Monthly Income: ₱{item.monthlyIncome}
            </Text>
            <Text className={`${colors.text} text-xs mt-1`}>
              Submitted: {new Date(item.submittedAt).toLocaleString()}
            </Text>
            <Text
              className={`font-bold ${renderStatusColor((item.status.charAt(0).toUpperCase() + item.status.slice(1)) as LoanStatus)}`}
            >
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text className={`text-center mt-20 ${colors.text}`}>
            No loans submitted yet.
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <TouchableOpacity
        className={`absolute bottom-14 w-45 p-4 rounded-xl items-center shadow self-center ${colors.button}`}
        onPress={() => setShowLoanModal(true)}
      >
        <Text className={`font-semibold ${colors.text}`}>
          Apply for Loan
        </Text>
      </TouchableOpacity>

      <Modal visible={showLoanModal} animationType="slide" transparent={false}>
        <View
          className="flex-1 p-5 pt-12"
          style={{ backgroundColor: colors.background }}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <View className="relative mb-4 mt-5 h-10 flex-row items-center px-2">
              <TouchableOpacity
                onPress={() =>
                  step === 1
                    ? (setShowLoanModal(false), resetForm())
                    : setStep(step - 1)
                }
                className="justify-center w-10 h-10"
                activeOpacity={0.7}
              >
                <MaterialIcons
                  name="arrow-back"
                  size={30}
                  color={colors.icon}
                />
              </TouchableOpacity>
              <Text
                className={`${colors.text} text-xl font-bold flex-1 text-center`}
                style={{ pointerEvents: "none" }}
              >
                Loan Application
              </Text>
              <View className="w-10 h-10" />
            </View>

            <View className="flex-row justify-between mb-6 px-2">
              {steps.map(({ id, label }) => (
                <View key={id} className="items-center w-[45%]">
                  <View
                    className={`w-8 h-8 rounded-full justify-center items-center mb-1 ${
                      id === step
                        ? "bg-yellow-400"
                        : id < step
                          ? "bg-orange-400"
                          : "bg-blue-300"
                    }`}
                  >
                    <Text className={`font-bold ${colors.text}`}>{id}</Text>
                  </View>
                  <Text
                    className={`text-xs text-center ${
                      id === step
                        ? "text-yellow-400"
                        : id < step
                          ? "text-orange-400"
                          : colors.text
                    }`}
                  >
                    {label}
                  </Text>
                </View>
              ))}
            </View>

            {step === 1 && (
              <>
                <Text className={`${colors.text} text-lg mb-3`}>
                  Apply Loan
                </Text>
                <TouchableOpacity
                  activeOpacity={1}
                  className={`${colors.card} rounded-xl p-4 mb-4 ${
                    loanType === "new" ? "border-2 border-yellow-400" : ""
                  }`}
                  onPress={() => setLoanType("new")}
                >
                  <Text className={`${colors.text} font-bold`}>New Loan</Text>
                  <Text className={`${colors.text}`}>Regular New Loans</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={1}
                  className={`${colors.card} rounded-xl p-4 mb-6 ${
                    loanType === "bonus" ? "border-2 border-yellow-400" : ""
                  }`}
                  onPress={() => setLoanType("bonus")}
                >
                  <Text className={`${colors.text} font-bold`}>Bonus Loan</Text>
                  <Text className={`${colors.text}`}>
                    Bonuses like 13th to 14th pay, other bonuses
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={1}
                  className={`${colors.button} rounded-xl p-4`}
                  onPress={() => loanType && setStep(2)}
                  disabled={!loanType}
                >
                  <Text className={`${colors.text} font-bold text-center`}>
                    Continue to Loan Details
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {step === 2 && (
              <>
                <Text className={`${colors.text} text-lg font-bold mb-4`}>
                  Loan Details
                </Text>

                <Text className={`${colors.text} mb-1`}>Loan Amount (₱)</Text>
                <TextInput
                  style={{
                    backgroundColor: theme === "light" ? "#e2e8f0" : "#1e2939", 
                    borderRadius: 16,
                    padding: 12,
                    marginBottom: 16,
                    color: theme === "light" ? "#111827" : "#f9fafb", 
                  }}
                  placeholder="Enter loan amount"
                  placeholderTextColor={colors.placeholder} 
                  keyboardType="numeric"
                  value={loanAmount}
                  onChangeText={setLoanAmount}
                />

                <Text className={`${colors.text} mb-1`}>
                  Loan Term (Months)
                </Text>
                <TextInput
                  style={{
                    backgroundColor: theme === "light" ? "#e2e8f0" : "#1e2939", 
                    borderRadius: 16,
                    padding: 12,
                    marginBottom: 16,
                    color: theme === "light" ? "#111827" : "#f9fafb", 
                  }}
                  keyboardType="numeric"
                  value={loanTerm}
                  onChangeText={setLoanTerm}
                  placeholder="Enter loan term"
                  placeholderTextColor={colors.placeholder}
                />

                <View className={`${colors.card} rounded-xl p-3 mb-4`}>
                  <Text className={`${colors.text} text-lg font-bold`}>
                    Estimated Monthly Payment:
                  </Text>
                  <Text className={`${colors.text} text-lg font-bold`}>
                    {calculateMonthlyPayment(loanAmount, loanTerm)}
                  </Text>
                </View>

                <Text className={`${colors.text} mb-6`}>
                  Monthly Income (₱)
                </Text>
                <TextInput
                  style={{
                    backgroundColor: theme === "light" ? "#e2e8f0" : "#1e2939", 
                    borderRadius: 16,
                    padding: 12,
                    marginBottom: 16,
                    color: theme === "light" ? "#111827" : "#f9fafb", 
                  }}
                  value={monthlyIncome}
                  onChangeText={setMonthlyIncome}
                  placeholder="Enter monthly income"
                  placeholderTextColor={colors.placeholder}
                  keyboardType="numeric"
                />

                <View className="flex-row justify-between mt-5">
                  <TouchableOpacity
                    className={`${colors.button} rounded-xl p-3 w-[48%]`}
                    onPress={() => setStep(1)}
                  >
                    <Text
                      className={`${colors.text} text-center font-semibold`}
                    >
                      Back
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    className={`${colors.button} rounded-xl p-3 w-[48%]`}
                    onPress={() => {
                      if (!loanAmount || !loanTerm || !monthlyIncome) {
                        alert("Please fill in all loan details.");
                        return;
                      }
                      setModalVisible(true);
                    }}
                  >
                    <Text
                      className={`${colors.text} text-center font-semibold`}
                    >
                      Submit
                    </Text>
                  </TouchableOpacity>
                </View>

                <Modal
                  visible={modalVisible}
                  animationType="fade"
                  transparent={true}
                  onRequestClose={() => setModalVisible(false)}
                >
                  <View
                    className="flex-1 justify-center items-center p-4"
                    style={{ backgroundColor: colors.overlay }}
                  >
                    <View
                      className="w-full rounded-xl p-5"
                      style={{
                        backgroundColor:
                          theme === "light" ? "#f3f4f6" : "rgba(30,30,30,0.95)",
                        borderColor: colors.border,
                      }}
                    >
                      <Image
                        source={rai_logo}
                        className="w-[200px] h-[100px]"
                        resizeMode="contain"
                      />
                      <Text className={`text-lg font-bold mb-6 ${colors.text}`}>
                        Confirm Loan Application
                      </Text>

                      <Text className={`mb-2 ${colors.text}`}>
                        Loan Type: {loanType}
                      </Text>
                      <Text className={`mb-2 ${colors.text}`}>
                        Loan Amount: ₱{loanAmount}
                      </Text>
                      <Text className={`mb-2 ${colors.text}`}>
                        Loan Term: {loanTerm} months
                      </Text>
                      <Text className={`mb-2 ${colors.text}`}>
                        Monthly Income: ₱{monthlyIncome}
                      </Text>

                      <View className="flex-row justify-evenly mt-6 w-full">
                        <TouchableOpacity
                          className={`${colors.button} rounded-xl py-2 px-4`}
                          onPress={() => setModalVisible(false)}
                        >
                          <Text className={`${colors.text}`}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          className={`${colors.button} rounded-xl py-2 px-4`}
                          onPress={handleConfirmSubmit}
                        >
                          <Text className={`${colors.text}`}>Confirm</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </Modal>
              </>
            )}

            {submitted && (
              <Modal visible={submitted} transparent animationType="fade">
                <View
                  className="flex-1 justify-center items-center px-6"
                  style={{ backgroundColor: colors.overlay }}
                >
                  <View
                    className="rounded-xl p-6 w-full max-w-md items-center"
                    style={{
                      backgroundColor:
                        theme === "light" ? "#f3f4f6" : "rgba(30,30,30,0.95)",
                      borderColor: colors.border,
                    }}
                  >
                    <Image
                      source={rai_logo}
                      className="w-[200px] h-[100px] mb-6"
                      resizeMode="contain"
                    />

                    <Text className={`text-lg font-bold mb-6 ${colors.text}`}>
                      Loan Submitted!
                    </Text>

                    <TouchableOpacity
                      className={`${colors.button} rounded-xl py-3 px-6 w-full`}
                      onPress={() => {
                        setShowLoanModal(false);
                        resetForm();
                      }}
                    >
                      <Text
                        className={`${colors.text} text-center font-semibold`}
                      >
                        Close
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
