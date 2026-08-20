import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, Linking, Pressable, StyleSheet, View, ViewToken } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useAppTheme } from '@theme/ThemeProvider';
import { Banner } from '@/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

interface BannerCarouselProps {
  banners: Banner[];
}

export function BannerCarousel({ banners }: BannerCarouselProps) {
  const { colors, radius, spacing } = useAppTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0]?.index != null) setActiveIndex(viewableItems[0].index);
  }).current;

  if (banners.length === 0) return null;

  return (
    <View>
      <FlatList
        data={banners}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH}
        decelerationRate="fast"
        onViewableItemsChanged={handleViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        renderItem={({ item }) => (
          <Pressable
            disabled={!item.redirectUrl}
            onPress={() => item.redirectUrl && Linking.openURL(item.redirectUrl)}
            style={{ width: CARD_WIDTH }}
          >
            <FastImage
              source={{ uri: item.imageUrl }}
              style={[styles.image, { borderRadius: radius.lg }]}
              resizeMode={FastImage.resizeMode.cover}
            />
          </Pressable>
        )}
      />
      {banners.length > 1 ? (
        <View style={[styles.dotsRow, { marginTop: spacing.xs }]}>
          {banners.map((banner, index) => (
            <View
              key={banner.id}
              style={[
                styles.dot,
                {
                  backgroundColor: index === activeIndex ? colors.primary : colors.border,
                  width: index === activeIndex ? 16 : 6,
                },
              ]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: CARD_WIDTH,
    height: 140,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
});
