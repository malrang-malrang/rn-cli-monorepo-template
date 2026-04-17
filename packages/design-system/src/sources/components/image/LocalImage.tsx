import React from 'react';
import { Image, ImageProps as NativeImageProps } from 'react-native';

import { IMAGES, ImageKeys } from '../../../resources/images';

export interface LocalImageProps extends Omit<NativeImageProps, 'source'> {
  name: ImageKeys;
}

export function LocalImage({ name, ...props }: LocalImageProps) {
  return <Image {...props} source={IMAGES[name]} />;
}
