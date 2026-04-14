import React from 'react';

import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useExpenses } from '../context/ExpenseContext';

const screenWidth = Dimensions.get('window').width;
const chartSize = Math.min(screenWidth - 32, 290);
const innerSize = chartSize * 0.38;

const chartConfig = {
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
};

const Insights = () => {
  
  const { expenses, loading } = useExpenses();

  const totalsByCategory = expenses.reduce((acc, expense) => {
    const category = expense?.category || 'Miscellaneous';
    const amount = Number(expense?.amount) || 0;
    if (!acc[category]) {
      acc[category] = {
        name: category,
        amount: 0,
        color: expense?.color || '#9CA3AF',
      };
    }
    acc[category].amount += amount;
    return acc;
  }, {});

  const summary = Object.values(totalsByCategory)
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const totalAmount = summary.reduce((sum, item) => sum + item.amount, 0);

  const pieData =
    summary.length > 0
      ? summary.map((item) => ({
          name: item.name,
          amount: item.amount,
          color: item.color,
          legendFontColor: '#111827',
          legendFontSize: 12,
        }))
      : [
          {
            name: 'No data',
            amount: 1,
            color: '#D1D5DB',
            legendFontColor: '#111827',
            legendFontSize: 12,
          },
        ];

  return (
   
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Spending Summary</Text>
      

      <View style={styles.chartWrap}>
        <PieChart
          data={pieData}
          width={chartSize}
          height={chartSize}
          chartConfig={chartConfig}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft="0"
          hasLegend={false}
          absolute
        />
        <View style={[styles.innerCircle, { width: innerSize, height: innerSize, borderRadius: innerSize / 2 }]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{totalAmount.toFixed(0)}</Text>
        </View>
      </View>

      {loading ? <Text style={styles.statusText}>Loading...</Text> : null}

      {summary.map((item) => {
        const percent = totalAmount > 0 ? Math.round((item.amount / totalAmount) * 100) : 0;
        return (
          <View key={item.name} style={styles.row}>
            <View style={styles.left}>
              <View style={[styles.dot, { backgroundColor: item.color }]} />
              <Text style={styles.categoryText}>{item.name}</Text>
            </View>

            <View style={styles.right}>
              <Text style={styles.amountText}>₹{item.amount.toFixed(2)}</Text>
              <Text style={styles.percentText}>{percent}%</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

export default Insights;

const styles = StyleSheet.create({
 
  screen: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 28,
  },
  chartWrap: {
    alignSelf: 'center',
    width: chartSize,
    height: chartSize,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  innerCircle: {
    position: 'absolute',
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 18,
    color: '#111827',
    fontWeight: '700',
  },
  statusText: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 8,
  },
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  categoryText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  amountText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
  percentText: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 2,
  },
  title: {
    fontSize: 30,
    color: '#1F2937',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    marginBottom: 6,
  },
});