import { BottomSheetModalProviderProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetModalProvider/types';
import { BottomSheetProvider } from '@gorhom/bottom-sheet/lib/typescript/contexts';
import React from 'react';
import { Text } from 'react-native';

export const Sheet = () => {
    const bottomSheetRef = React.useRef<BottomSheetModalProviderProps>(null);
  return (
    <BottomSheetProvider ref={bottomSheetRef}>
      <Text>Sheet</Text>
    </BottomSheetProvider>
  )
}

