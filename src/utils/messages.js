// Popup messages that work on the phone AND in the browser.
// React Native's Alert does nothing in a browser, so there we use window.alert.

import { Alert, Platform } from 'react-native';

// Show a message with an OK button
export function showMessage(title, text) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${text}`);
  } else {
    Alert.alert(title, text);
  }
}

// Ask before deleting. onDelete runs only if the user agrees.
export function confirmDelete(text, onDelete) {
  if (Platform.OS === 'web') {
    if (window.confirm(text)) onDelete();
  } else {
    Alert.alert('Delete?', text, [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  }
}
