import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Text, colors } from '@workspace/design-system';
import type { TemplateOverview } from '../../domain/entities/TemplateOverview';
import { useTemplateOverview } from '../hooks/useTemplateOverview';

interface TemplateOverviewSectionProps {
  getTemplateOverview: () => Promise<TemplateOverview>;
}

export function TemplateOverviewSection({
  getTemplateOverview,
}: TemplateOverviewSectionProps) {
  const { isLoading, overview } = useTemplateOverview(getTemplateOverview);

  return (
    <View style={styles.card}>
      <Text style={styles.label} weight="semiBold">
        Example Feature Package
      </Text>
      <Text style={styles.title} weight="bold">
        {isLoading ? 'Loading module...' : overview?.moduleName}
      </Text>
      <Text lineHeight={22} style={styles.description} weight="regular">
        {isLoading ? 'Preparing module overview.' : overview?.description}
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="semiBold">
          Internal Layers
        </Text>
        {overview?.layers.map(layer => (
          <View key={layer} style={styles.row}>
            <View style={styles.dot} />
            <Text lineHeight={20} style={styles.rowText} weight="regular">
              {layer}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="semiBold">
          Package Notes
        </Text>
        {overview?.packageNotes.map(note => (
          <View key={note} style={styles.row}>
            <View style={styles.dotSoft} />
            <Text lineHeight={20} style={styles.rowText} weight="regular">
              {note}
            </Text>
          </View>
        ))}
      </View>

      <Button label="Module action example" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 16,
    padding: 20,
  },
  description: {
    color: colors.grey_3,
    fontSize: 15,
    lineHeight: 22,
  },
  dot: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    height: 8,
    width: 8,
  },
  dotSoft: {
    backgroundColor: colors.secondary,
    borderRadius: 999,
    height: 8,
    width: 8,
  },
  label: {
    color: colors.primary,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  rowText: {
    color: colors.grey_3,
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    color: colors.navy_1,
    fontSize: 16,
  },
  title: {
    color: colors.navy_1,
    fontSize: 26,
    lineHeight: 32,
  },
});
