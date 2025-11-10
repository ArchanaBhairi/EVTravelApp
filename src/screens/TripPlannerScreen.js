import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import { mockStations, vehicleTypes } from '../utils/mockData';
import { colors } from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';

const TripPlannerScreen = () => {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [tripResult, setTripResult] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showVehicleDropdown, setShowVehicleDropdown] = useState(false);

  const calculateTrip = () => {
    if (!fromLocation || !toLocation || !selectedVehicle) {
      Alert.alert(
        'Missing Information',
        'Please fill all fields to calculate your trip',
      );
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      const mockDistance = Math.floor(Math.random() * 400) + 100;
      const stopsNeeded = Math.floor(mockDistance / 200);

      const suggestedStations = mockStations
        .sort(() => 0.5 - Math.random())
        .slice(0, stopsNeeded);

      setTripResult({
        distance: mockDistance,
        stops: stopsNeeded,
        stations: suggestedStations,
      });

      setIsCalculating(false);
      setIsExpanded(true);
    }, 1000);
  };

  const toggleResults = () => {
    setIsExpanded(!isExpanded);
  };

  const resetForm = () => {
    setFromLocation('');
    setToLocation('');
    setSelectedVehicle('');
    setTripResult(null);
    setIsExpanded(false);
  };

  const selectVehicle = vehicle => {
    setSelectedVehicle(vehicle);
    setShowVehicleDropdown(false);
  };

  return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formCard}>
          <Text style={styles.title}>Plan Your EV Trip</Text>
          <Text style={styles.subtitle}>Enter your trip details below</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Starting Point</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Bangalore"
              value={fromLocation}
              onChangeText={setFromLocation}
              placeholderTextColor={colors.gray}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Destination</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Mumbai"
              value={toLocation}
              onChangeText={setToLocation}
              placeholderTextColor={colors.gray}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Select Your Vehicle</Text>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowVehicleDropdown(true)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.dropdownButtonText,
                  !selectedVehicle && styles.placeholderText,
                ]}
              >
                {selectedVehicle || 'Select vehicle type'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[
              styles.calculateButton,
              isCalculating && styles.buttonDisabled,
            ]}
            onPress={calculateTrip}
            disabled={isCalculating}
            activeOpacity={0.8}
          >
            <Text style={styles.calculateButtonText}>
              {isCalculating ? 'Calculating...' : 'Calculate Trip'}
            </Text>
          </TouchableOpacity>
        </View>

        {tripResult && (
          <View style={styles.resultsContainer}>
            <TouchableOpacity
              style={styles.dropdownHeader}
              onPress={toggleResults}
              activeOpacity={0.8}
            >
              <View style={styles.headerLeft}>
                <Text style={styles.dropdownTitle}>Trip Summary</Text>
                <Text style={styles.dropdownSubtitle}>
                  {tripResult.distance} km {tripResult.stops} stops
                </Text>
              </View>
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.expandedContent}>
                <View style={styles.statsRow}>
                  <View style={styles.statBox}>
                    <Text style={styles.statValue}>{tripResult.distance}</Text>
                    <Text style={styles.statLabel}>Total KM</Text>
                  </View>

                  <View style={styles.statDivider} />

                  <View style={styles.statBox}>
                    <Text style={styles.statValue}>{tripResult.stops}</Text>
                    <Text style={styles.statLabel}>Charging Stops</Text>
                  </View>
                </View>

                <View style={styles.routeBox}>
                  <Text style={styles.routeText}>
                    {fromLocation} → {toLocation}
                  </Text>
                  <Text style={styles.vehicleText2}>
                    Vehicle: {selectedVehicle}
                  </Text>
                </View>

                <View style={styles.stationsSection}>
                  <Text style={styles.sectionTitle}>
                    Charging Stations ({tripResult.stations.length})
                  </Text>

                  {tripResult.stations.map((station, index) => (
                    <View key={station.id} style={styles.stationItem}>
                      <View style={styles.stopBadge}>
                        <Text style={styles.stopBadgeText}>{index + 1}</Text>
                      </View>
                      <View style={styles.stationDetails}>
                        <Text style={styles.stationName}>{station.name}</Text>
                        <Text style={styles.stationAddress}>
                          {station.address}, {station.city}
                        </Text>
                      </View>
                      <View style={styles.distanceBox}>
                        <Text style={styles.distanceValue}>
                          {station.distance}
                        </Text>
                        <Text style={styles.distanceUnit}>km</Text>
                      </View>
                    </View>
                  ))}
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.newTripButton}
                    onPress={resetForm}
                  >
                    <Text style={styles.newTripButtonText}>Plan New Trip</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        <Modal
          visible={showVehicleDropdown}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowVehicleDropdown(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowVehicleDropdown(false)}
          >
            <View style={styles.dropdownModal}>
              <View style={styles.dropdownHeader2}>
                <Text style={styles.dropdownTitle2}>Select Vehicle Type</Text>
                <TouchableOpacity onPress={() => setShowVehicleDropdown(false)}>
                  <Text style={styles.closeButton}>✕</Text>
                </TouchableOpacity>
              </View>

              {vehicleTypes.map(vehicle => (
                <TouchableOpacity
                  key={vehicle}
                  style={[
                    styles.dropdownOption,
                    selectedVehicle === vehicle &&
                      styles.dropdownOptionSelected,
                    {
                      borderBottomWidth:
                        vehicle === vehicleTypes[vehicleTypes.length - 1]
                          ? 0
                          : 1,
                    },
                  ]}
                  onPress={() => selectVehicle(vehicle)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.dropdownOptionText,
                      selectedVehicle === vehicle &&
                        styles.dropdownOptionTextSelected,
                    ]}
                  >
                    {vehicle}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </ScrollView>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  contentContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 5,
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 25,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.text,
  },
  input: {
    height: 50,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: colors.text,
  },
  dropdownButton: {
    height: 50,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownButtonText: {
    fontSize: 16,
    color: colors.text,
  },
  placeholderText: {
    color: '#999',
  },
  dropdownArrow: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  vehicleContainer: {
    gap: 10,
  },
  vehicleButton: {
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vehicleButtonSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: colors.primary,
  },
  vehicleText: {
    fontSize: 16,
    color: colors.text,
  },
  vehicleTextSelected: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  checkmark: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
  },
  calculateButton: {
    backgroundColor: colors.primary,
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: '#B0BEC5',
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#E8F5E9',
  },
  headerLeft: {
    flex: 1,
  },
  dropdownTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  dropdownSubtitle: {
    fontSize: 14,
    color: '#558B2F',
  },
  dropdownIcon: {
    fontSize: 20,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  expandedContent: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 20,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  routeBox: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  routeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  vehicleText2: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  stationsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  stationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  stopBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stopBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stationDetails: {
    flex: 1,
  },
  stationName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 3,
  },
  stationAddress: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  distanceBox: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  distanceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  distanceUnit: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  collapseButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  collapseButtonText: {
    fontSize: 15,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  newTripButton: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  newTripButtonText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dropdownModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    width: '100%',
    maxWidth: 400,
    maxHeight: '70%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  dropdownHeader2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dropdownTitle2: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  closeButton: {
    fontSize: 24,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  dropdownOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownOptionSelected: {
    backgroundColor: '#E3F2FD',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: colors.text,
  },
  dropdownOptionTextSelected: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  checkIcon: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
  },
});

export default TripPlannerScreen;
