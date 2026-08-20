import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { env } from '@config/env';

const unitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : env.admob.bannerUnitIdAndroid;

/** Renders nothing if no real banner unit ID is configured yet in a release build. */
export function AdBanner() {
  if (!unitId) return null;

  return (
    <View style={{ alignItems: 'center' }}>
      <BannerAd unitId={unitId} size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER} />
    </View>
  );
}
