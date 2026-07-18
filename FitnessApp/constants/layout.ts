import { Dimensions } from 'react-native';

export const DESIGN_WIDTH = 375;

const { width: screenWidth } = Dimensions.get('window');

export const scale = (size: number) => (screenWidth / DESIGN_WIDTH) * size;

export const horizontalPadding = scale(24);
